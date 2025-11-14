"use client";

import React, { useRef, useEffect, useState } from "react";
import Webcam from "react-webcam";

interface CleanObjectDetectionProps {
  onObjectDetected?: (objectType: string, thumbnailBase64?: string) => void;
  onFaceAbsent?: (thumbnailBase64?: string) => void;
  onFaceTurned?: (thumbnailBase64?: string) => void;
  onLipMovement?: (thumbnailBase64?: string) => void;
  onAudioDetected?: (level: number) => void;
  isActive?: boolean;
}

const CleanObjectDetection: React.FC<CleanObjectDetectionProps> = ({
  onObjectDetected,
  onFaceAbsent,
  onFaceTurned,
  onLipMovement,
  onAudioDetected,
  isActive = false,
}) => {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const detectionIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [objectNet, setObjectNet] = useState<any>(null);
  const [faceNet, setFaceNet] = useState<any>(null);

  // Load AI models
  useEffect(() => {
    if (!isActive) return;

    const loadModels = async () => {
      try {
        console.log("🤖 Loading AI models...");
        
        // Load TensorFlow and models
        const tf = await import("@tensorflow/tfjs");
        const cocossd = await import("@tensorflow-models/coco-ssd");
        const faceDetection = await import("@tensorflow-models/face-detection");
        
        const objectModel = await cocossd.load();
        const faceModel = await faceDetection.createDetector(
          faceDetection.SupportedModels.MediaPipeFaceDetector,
          { runtime: 'tfjs' }
        );
        
        setObjectNet(objectModel);
        setFaceNet(faceModel);
        setModelsLoaded(true);
        
        console.log("✅ AI models loaded successfully");
      } catch (error) {
        console.error("❌ Failed to load AI models:", error);
      }
    };

    loadModels();
  }, [isActive]);

  // Initialize audio monitoring
  useEffect(() => {
    if (!isActive || !onAudioDetected) return;

    const initAudio = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioContextRef.current = new AudioContext();
        const source = audioContextRef.current.createMediaStreamSource(stream);
        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 256;
        source.connect(analyserRef.current);
        
        console.log("🎤 Audio monitoring initialized");
        startAudioMonitoring();
      } catch (error) {
        console.error("❌ Failed to initialize audio:", error);
      }
    };

    initAudio();

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
      if (audioIntervalRef.current) {
        clearInterval(audioIntervalRef.current);
      }
    };
  }, [isActive, onAudioDetected]);

  // Start detection when models are loaded
  useEffect(() => {
    if (!isActive || !modelsLoaded || !objectNet || !faceNet) return;

    console.log("🔍 Starting detection monitoring...");
    startDetection();

    return () => {
      if (detectionIntervalRef.current) {
        clearInterval(detectionIntervalRef.current);
      }
    };
  }, [isActive, modelsLoaded, objectNet, faceNet]);

  // Audio monitoring
  const startAudioMonitoring = () => {
    if (!analyserRef.current || !onAudioDetected) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    let consecutiveHighSamples = 0;
    let lastDetectionTime = 0;

    const checkAudio = () => {
      if (!analyserRef.current) return;

      analyserRef.current.getByteFrequencyData(dataArray);
      const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
      const normalizedLevel = average / 255;

      // More strict audio detection - only for sustained speech
      if (normalizedLevel > 0.15) { // Higher threshold
        consecutiveHighSamples++;
        
        // Require sustained audio for 1 second before triggering
        if (consecutiveHighSamples >= 30) { // ~1 second at 30fps
          const now = Date.now();
          if (now - lastDetectionTime > 5000) { // 5 second debounce
            onAudioDetected(normalizedLevel);
            lastDetectionTime = now;
            consecutiveHighSamples = 0;
          }
        }
      } else {
        consecutiveHighSamples = 0;
      }
    };

    audioIntervalRef.current = setInterval(checkAudio, 33); // ~30fps
  };

  // Visual detection
  const startDetection = () => {
    let faceAbsentCount = 0;

    const detect = async () => {
      if (!webcamRef.current?.video || !canvasRef.current || !objectNet || !faceNet) return;

      const video = webcamRef.current.video;
      if (video.readyState !== 4) return;

      try {
        // Object detection
        const objects = await objectNet.detect(video);
        const prohibitedObjects = ['cell phone', 'book', 'laptop', 'tablet'];
        const detectedProhibited = objects.find((item: any) => 
          prohibitedObjects.some(prohibited => item.class.toLowerCase().includes(prohibited))
        );

        if (detectedProhibited && onObjectDetected) {
          const thumbnail = captureFrame();
          onObjectDetected(detectedProhibited.class, thumbnail);
        }

        // Face detection
        const faces = await faceNet.estimateFaces(video);
        
        if (faces.length === 0) {
          faceAbsentCount++;
          if (faceAbsentCount >= 90 && onFaceAbsent) { // 3 seconds at 30fps
            const thumbnail = captureFrame();
            onFaceAbsent(thumbnail);
            faceAbsentCount = 0;
          }
        } else {
          faceAbsentCount = 0;
          
          // Check face orientation
          const face = faces[0];
          if (face.box && onFaceTurned) {
            const centerX = face.box.xMin + face.box.width / 2;
            const videoCenterX = video.videoWidth / 2;
            const offset = Math.abs(centerX - videoCenterX);
            const threshold = video.videoWidth * 0.35; // 35% offset threshold
            
            if (offset > threshold) {
              const thumbnail = captureFrame();
              onFaceTurned(thumbnail);
            }
          }
        }

      } catch (error) {
        console.error("Detection error:", error);
      }
    };

    detectionIntervalRef.current = setInterval(detect, 1000); // 1 second intervals
  };

  // Capture frame as thumbnail
  const captureFrame = (): string | undefined => {
    if (!webcamRef.current?.video || !canvasRef.current) return undefined;

    const video = webcamRef.current.video;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return undefined;

    canvas.width = 160;
    canvas.height = 120;
    ctx.drawImage(video, 0, 0, 160, 120);
    
    return canvas.toDataURL('image/jpeg', 0.5);
  };

  if (!isActive) return null;

  return (
    <div style={{ position: "absolute", top: 0, left: 0, visibility: "hidden" }}>
      <Webcam
        ref={webcamRef}
        muted={true}
        style={{ width: "320px", height: "240px" }}
      />
      <canvas
        ref={canvasRef}
        style={{ width: "160px", height: "120px" }}
      />
      
      {/* Status indicator */}
      <div style={{
        position: "fixed",
        top: "10px",
        right: "10px",
        background: modelsLoaded ? "#10b981" : "#f59e0b",
        color: "white",
        padding: "5px 10px",
        borderRadius: "15px",
        fontSize: "12px",
        zIndex: 1000,
        visibility: "visible",
      }}>
        🎥 {modelsLoaded ? "Monitoring Active" : "Loading..."}
      </div>
    </div>
  );
};

export default CleanObjectDetection;
