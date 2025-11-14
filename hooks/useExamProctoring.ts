"use client";

import { useState, useRef, useCallback, useEffect } from "react";

interface ProctoringEvent {
  id: string;
  timestamp: number;
  type: 'object' | 'face_absent' | 'face_turned' | 'lip_movement' | 'audio' | 'tab_switch';
  message: string;
  thumbnailBase64?: string;
}

interface ExamState {
  isActive: boolean;
  warningCount: number;
  events: ProctoringEvent[];
  isAutoSubmitted: boolean;
  autoSubmitReason: string;
}

interface UseExamProctoringOptions {
  onAutoSubmit: (reason: string) => void;
  maxWarnings?: number;
}

export function useExamProctoring(options: UseExamProctoringOptions) {
  const { onAutoSubmit, maxWarnings = 3 } = options;
  
  const [examState, setExamState] = useState<ExamState>({
    isActive: false,
    warningCount: 0,
    events: [],
    isAutoSubmitted: false,
    autoSubmitReason: '',
  });

  const [showWarningPopup, setShowWarningPopup] = useState<string | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const isFullscreenRef = useRef(false);

  // Start exam with permissions
  const startExam = useCallback(async (): Promise<boolean> => {
    try {
      console.log("🎯 Starting exam - requesting permissions...");
      
      // Request camera and microphone permissions
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      
      mediaStreamRef.current = stream;
      console.log("✅ Permissions granted");

      // Enter fullscreen
      try {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        } else if ((document.documentElement as any).webkitRequestFullscreen) {
          await (document.documentElement as any).webkitRequestFullscreen();
        }
        isFullscreenRef.current = true;
        console.log("✅ Fullscreen activated");
      } catch (error) {
        console.warn("⚠️ Fullscreen failed:", error);
      }

      // Start monitoring
      startMonitoring();

      setExamState(prev => ({
        ...prev,
        isActive: true,
        warningCount: 0,
        events: [],
        isAutoSubmitted: false,
        autoSubmitReason: '',
      }));

      console.log("🚀 Exam started successfully");
      return true;

    } catch (error) {
      console.error("❌ Failed to start exam:", error);
      alert("Camera and microphone permissions are required for the exam. Please allow access and try again.");
      return false;
    }
  }, []);

  // Stop exam and cleanup
  const stopExam = useCallback(() => {
    console.log("🛑 Stopping exam and cleaning up...");

    // Stop all media tracks
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => {
        track.stop();
        console.log(`🔇 Stopped ${track.kind} track`);
      });
      mediaStreamRef.current = null;
    }

    // Exit fullscreen
    if (document.exitFullscreen && isFullscreenRef.current) {
      document.exitFullscreen().catch(() => {});
      isFullscreenRef.current = false;
    }

    // Stop monitoring
    stopMonitoring();

    setExamState(prev => ({
      ...prev,
      isActive: false,
    }));

    console.log("✅ Exam stopped and cleaned up");
  }, []);

  // Add warning event
  const addWarning = useCallback((type: ProctoringEvent['type'], message: string, thumbnailBase64?: string) => {
    if (!examState.isActive) return;

    const event: ProctoringEvent = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      type,
      message,
      thumbnailBase64,
    };

    setExamState(prev => {
      const newWarningCount = prev.warningCount + 1;
      const newEvents = [...prev.events, event];

      // Show warning popup
      setShowWarningPopup(message);
      setTimeout(() => setShowWarningPopup(null), 3000);

      // Check for auto-submit
      if (newWarningCount >= maxWarnings) {
        const reason = `Exceeded maximum warnings (${maxWarnings})`;
        setTimeout(() => {
          onAutoSubmit(reason);
        }, 1000);

        return {
          ...prev,
          warningCount: newWarningCount,
          events: newEvents,
          isAutoSubmitted: true,
          autoSubmitReason: reason,
        };
      }

      return {
        ...prev,
        warningCount: newWarningCount,
        events: newEvents,
      };
    });

    console.log(`⚠️ Warning ${examState.warningCount + 1}/${maxWarnings}: ${message}`);
  }, [examState.isActive, examState.warningCount, maxWarnings, onAutoSubmit]);

  // Start monitoring
  const startMonitoring = useCallback(() => {
    // Monitor fullscreen changes
    const handleFullscreenChange = () => {
      const isCurrentlyFullscreen = !!(
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).msFullscreenElement
      );

      if (!isCurrentlyFullscreen && isFullscreenRef.current) {
        addWarning('tab_switch', 'You exited fullscreen mode. This is not allowed during the exam.');
      }
    };

    // Monitor tab switching
    const handleVisibilityChange = () => {
      if (document.hidden) {
        addWarning('tab_switch', 'You switched tabs or minimized the window. This is not allowed during the exam.');
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [addWarning]);

  // Stop monitoring
  const stopMonitoring = useCallback(() => {
    // Remove event listeners (handled in startMonitoring cleanup)
  }, []);

  // Detection callbacks
  const onObjectDetected = useCallback((objectType: string, thumbnailBase64?: string) => {
    addWarning('object', `Prohibited object detected: ${objectType}. Please remove it from your desk.`, thumbnailBase64);
  }, [addWarning]);

  const onFaceAbsent = useCallback((thumbnailBase64?: string) => {
    addWarning('face_absent', 'Your face is not visible. Please ensure your face is clearly visible to the camera.', thumbnailBase64);
  }, [addWarning]);

  const onFaceTurned = useCallback((thumbnailBase64?: string) => {
    addWarning('face_turned', 'You turned your head away from the screen. Please look at the screen during the exam.', thumbnailBase64);
  }, [addWarning]);

  const onLipMovement = useCallback((thumbnailBase64?: string) => {
    addWarning('lip_movement', 'Lip movement detected. Please remain silent during the exam.', thumbnailBase64);
  }, [addWarning]);

  const onAudioDetected = useCallback((level: number) => {
    addWarning('audio', `Audio detected (level: ${level.toFixed(2)}). Please maintain silence during the exam.`);
  }, [addWarning]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopExam();
    };
  }, [stopExam]);

  return {
    examState,
    showWarningPopup,
    startExam,
    stopExam,
    onObjectDetected,
    onFaceAbsent,
    onFaceTurned,
    onLipMovement,
    onAudioDetected,
  };
}
