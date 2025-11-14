"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  ProctorState,
  initProctorState,
  addProctorEvent,
  playTTSWarning,
  getWarningMessage,
  requestFullscreen,
  exitFullscreen,
  isFullscreen,
  clearProctorState,
  resetWarningsForLevel,
} from "@/utils/proctoring";
import { FullscreenEnforcer } from "@/utils/fullscreenEnforcer";
import { config } from "@/data/config";

interface UseProctorlingOptions {
  onAutoSubmit?: () => void;
  enableFullscreen?: boolean;
  enableAntiExit?: boolean;
}

export function useProctoring(options: UseProctorlingOptions = {}) {
  const { onAutoSubmit, enableFullscreen = false, enableAntiExit = true } = options;
  
  const [proctorState, setProctorState] = useState<ProctorState>(initProctorState());
  const lastEventTimeRef = useRef<{ [key: string]: number }>({});
  const visibilityCheckIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const fullscreenEnforcerRef = useRef<FullscreenEnforcer | null>(null);

  // Add proctor event with debouncing
  const addEvent = useCallback((
    type: ProctorState['logs'][0]['type'],
    severity: ProctorState['logs'][0]['severity'],
    details: string,
    thumbnailBase64?: string
  ) => {
    const now = Date.now();
    const lastTime = lastEventTimeRef.current[type] || 0;
    
    // Debounce: only add event if 2 seconds have passed since last event of same type
    if (now - lastTime < 2000) {
      return;
    }
    
    lastEventTimeRef.current[type] = now;
    
    const newState = addProctorEvent(proctorState, type, severity, details, thumbnailBase64);
    setProctorState(newState);
    
    // Play TTS warning
    const message = getWarningMessage(type, severity);
    playTTSWarning(message);
    
    // Check for auto-submit
    if (newState.isAutoSubmitted && onAutoSubmit) {
      setTimeout(() => {
        onAutoSubmit();
      }, 3000); // Delay to show warning message
    }
  }, [proctorState, onAutoSubmit]);

  // Initialize permissions and fullscreen when needed
  const startExamMode = useCallback(async () => {
    try {
      // Step 1: Request camera and microphone permissions
      console.log("Requesting camera and microphone permissions...");
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      });
      
      // Stop the stream immediately after getting permission
      stream.getTracks().forEach(track => track.stop());
      console.log("Permissions granted successfully");

      // Step 2: Enter fullscreen if enabled
      if (enableFullscreen) {
        console.log("Entering fullscreen mode...");
        try {
          if (document.documentElement.requestFullscreen) {
            await document.documentElement.requestFullscreen();
          } else if ((document.documentElement as any).webkitRequestFullscreen) {
            await (document.documentElement as any).webkitRequestFullscreen();
          }
          console.log("Fullscreen mode activated");
        } catch (error) {
          console.warn("Fullscreen failed, continuing anyway:", error);
        }
      }

      // Step 3: Start monitoring
      if (enableFullscreen || enableAntiExit) {
        console.log("Starting proctoring monitoring...");
        // Start basic monitoring without aggressive enforcement
        startBasicMonitoring();
      }

      return true;
    } catch (error) {
      console.error("Failed to start exam mode:", error);
      alert("Camera and microphone permissions are required for the exam. Please allow access and try again.");
      return false;
    }
  }, [enableFullscreen, enableAntiExit]);

  // Basic monitoring without aggressive enforcement
  const startBasicMonitoring = useCallback(() => {
    // Monitor visibility changes
    const handleVisibilityChange = () => {
      if (document.hidden) {
        addEvent('exit', 'severe', 'Tab switched or window minimized');
      }
    };

    // Monitor fullscreen changes
    const handleFullscreenChange = () => {
      const isFullscreen = !!(document.fullscreenElement || 
        (document as any).webkitFullscreenElement || 
        (document as any).msFullscreenElement);
        
      if (!isFullscreen && enableFullscreen) {
        addEvent('exit', 'severe', 'Exited fullscreen mode');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [addEvent, enableFullscreen]);

  // Fullscreen change detection
  useEffect(() => {
    if (!enableFullscreen && !enableAntiExit) return;

    const handleFullscreenChange = () => {
      const isCurrentlyFullscreen = !!(document.fullscreenElement || 
        (document as any).webkitFullscreenElement || 
        (document as any).msFullscreenElement);
        
      if (!isCurrentlyFullscreen && enableFullscreen) {
        addEvent(
          'exit',
          'severe',
          'Fullscreen mode exited. This is a severe violation.'
        );
        // Try to re-enter fullscreen after a short delay
        setTimeout(async () => {
          try {
            if (document.documentElement.requestFullscreen) {
              await document.documentElement.requestFullscreen();
            } else if ((document.documentElement as any).webkitRequestFullscreen) {
              await (document.documentElement as any).webkitRequestFullscreen();
            }
          } catch (error) {
            console.warn("Failed to re-enter fullscreen:", error);
          }
        }, 100);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [enableFullscreen, enableAntiExit, addEvent]);

  // Visibility change detection (tab switching)
  useEffect(() => {
    if (!enableAntiExit) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        addEvent(
          'exit',
          'severe',
          'Tab switched or window minimized. This is not allowed.'
        );
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [enableAntiExit, addEvent]);

  // Window blur detection
  useEffect(() => {
    if (!enableAntiExit) return;

    const handleBlur = () => {
      addEvent(
        'exit',
        'severe',
        'Window lost focus. Please keep the exam window active.'
      );
    };

    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('blur', handleBlur);
    };
  }, [enableAntiExit, addEvent]);

  // Keyboard shortcuts detection
  useEffect(() => {
    if (!enableAntiExit) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const suspiciousKeys = [
        { key: 'F11' },
        { key: 'F12' },
        { key: 'Escape', altKey: false },
        { key: 'w', ctrlKey: true },
        { key: 'W', ctrlKey: true },
        { key: 't', ctrlKey: true },
        { key: 'T', ctrlKey: true },
        { key: 'i', ctrlKey: true, shiftKey: true },
        { key: 'I', ctrlKey: true, shiftKey: true },
        { key: 'j', ctrlKey: true, shiftKey: true },
        { key: 'J', ctrlKey: true, shiftKey: true },
        { key: 'c', ctrlKey: true },
        { key: 'C', ctrlKey: true },
        { key: 'PrintScreen' },
      ];

      const isSuspicious = suspiciousKeys.some(combo => {
        return e.key === combo.key &&
          (combo.ctrlKey === undefined || e.ctrlKey === combo.ctrlKey) &&
          (combo.shiftKey === undefined || e.shiftKey === combo.shiftKey) &&
          (combo.altKey === undefined || e.altKey === combo.altKey);
      });

      if (isSuspicious) {
        e.preventDefault();
        addEvent(
          'exit',
          'warning',
          `Suspicious keyboard shortcut detected: ${e.key}`
        );
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [enableAntiExit, addEvent]);

  // Context menu (right-click) prevention
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      addEvent(
        'exit',
        'warning',
        'Right-click detected. Context menu is disabled during exam.'
      );
    };

    document.addEventListener('contextmenu', handleContextMenu);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [addEvent]);

  // Object detection event (to be called from ObjectDetection component)
  const onObjectDetected = useCallback((objectName: string, thumbnailBase64?: string) => {
    addEvent(
      'object',
      'severe',
      `Prohibited object detected: ${objectName}. Please remove it from your desk.`,
      thumbnailBase64
    );
  }, [addEvent]);

  // Face absent event
  const onFaceAbsent = useCallback((thumbnailBase64?: string) => {
    addEvent(
      'face_absent',
      'warning',
      'Face not detected. Please ensure your face is visible to the camera.',
      thumbnailBase64
    );
  }, [addEvent]);

  // Face turned event
  const onFaceTurned = useCallback((thumbnailBase64?: string) => {
    addEvent(
      'face_turned',
      'warning',
      'Face turned away from screen. Please look at the screen.',
      thumbnailBase64
    );
  }, [addEvent]);

  // Lip movement event
  const onLipMovement = useCallback((thumbnailBase64?: string) => {
    addEvent(
      'lip',
      'warning',
      'Lip movement detected. Please remain silent.',
      thumbnailBase64
    );
  }, [addEvent]);

  // Audio detection event
  const onAudioDetected = useCallback((level: number) => {
    addEvent(
      'audio',
      'warning',
      `Audio detected (level: ${level.toFixed(2)}). Please ensure silence.`
    );
  }, [addEvent]);

  // Clear proctor state and stop monitoring
  const clearState = useCallback(() => {
    clearProctorState();
    setProctorState(initProctorState());
    
    // Stop fullscreen enforcer if active
    if (fullscreenEnforcerRef.current) {
      fullscreenEnforcerRef.current.stop();
      fullscreenEnforcerRef.current = null;
    }
    
    // Clear intervals
    if (visibilityCheckIntervalRef.current) {
      clearInterval(visibilityCheckIntervalRef.current);
      visibilityCheckIntervalRef.current = null;
    }
  }, []);

  // Reset warnings for new level
  const resetForLevel = useCallback((level: number) => {
    const newState = resetWarningsForLevel(level);
    setProctorState(newState);
  }, []);

  return {
    proctorState,
    addEvent,
    onObjectDetected,
    onFaceAbsent,
    onFaceTurned,
    onLipMovement,
    onAudioDetected,
    clearState,
    resetForLevel,
    startExamMode, // New function to start exam with permissions
  };
}
