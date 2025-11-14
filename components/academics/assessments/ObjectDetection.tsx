"use client";

import React, { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { drawRect, canvasToThumbnail } from "./utilities";
import { config } from "@/data/config";

interface ObjectDetectionProps {
  onObjectDetected?: (objectName: string, thumbnailBase64?: string) => void;
  onFaceAbsent?: (thumbnailBase64?: string) => void;
  onFaceTurned?: (thumbnailBase64?: string) => void;
  onLipMovement?: (thumbnailBase64?: string) => void;
  onAudioDetected?: (level: number) => void;
  isExamActive?: boolean; // New prop to control monitoring
}

function ObjectDetection({
  onObjectDetected,
  onFaceAbsent,
  onFaceTurned,
  onLipMovement,
  onAudioDetected,
  isExamActive = true,
}: ObjectDetectionProps = {}) {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Audio monitoring refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioSamplesRef = useRef<number[]>([]);
  const lastAudioDetectionRef = useRef<number>(0);
  const calibrationSamplesRef = useRef<number[]>([]);
  const isCalibrationCompleteRef = useRef<boolean>(false);
  const baselineNoiseRef = useRef<number>(0);
  const [cheatCount, setCheatCount] = useState(0);
  const [toastCount, setToastCount] = useState(0);
  const [faceAbsentTimer, setFaceAbsentTimer] = useState(0);
  const faceAbsentCountRef = useRef(0);
  const detectionIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const showToast = (message: string) => {
    toast.error(message, {
      position: 'top-right',
      autoClose: 3000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
    });
  };

  // Initialize audio monitoring
  const initAudioMonitoring = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream; // Store stream reference for cleanup
      audioContextRef.current = new AudioContext();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      source.connect(analyserRef.current);
      
      monitorAudio();
    } catch (error) {
      console.error("Failed to initialize audio monitoring:", error);
    }
  };

  // Stop audio monitoring
  const stopAudioMonitoring = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    analyserRef.current = null;
  };

  // Monitor audio levels with improved speech detection
  const monitorAudio = () => {
    if (!analyserRef.current) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    const timeDataArray = new Uint8Array(analyserRef.current.fftSize);
    
    const checkAudio = () => {
      if (!analyserRef.current || !isExamActive) return;
      
      // Get frequency and time domain data
      analyserRef.current.getByteFrequencyData(dataArray);
      analyserRef.current.getByteTimeDomainData(timeDataArray);
      
      // Calculate RMS for volume
      let rms = 0;
      for (let i = 0; i < timeDataArray.length; i++) {
        const sample = (timeDataArray[i] - 128) / 128;
        rms += sample * sample;
      }
      rms = Math.sqrt(rms / timeDataArray.length);
      
      // Calculate spectral centroid (frequency distribution) to detect speech
      let weightedSum = 0;
      let magnitudeSum = 0;
      for (let i = 0; i < dataArray.length; i++) {
        const magnitude = dataArray[i];
        const frequency = i * (audioContextRef.current!.sampleRate / 2) / dataArray.length;
        weightedSum += frequency * magnitude;
        magnitudeSum += magnitude;
      }
      const spectralCentroid = magnitudeSum > 0 ? weightedSum / magnitudeSum : 0;
      
      // Speech typically has spectral centroid between 500-2000 Hz
      const isSpeechLike = spectralCentroid > 500 && spectralCentroid < 3000;
      
      // Store recent samples for pattern analysis
      audioSamplesRef.current.push(rms);
      if (audioSamplesRef.current.length > 30) { // Keep last 30 samples (~1 second)
        audioSamplesRef.current.shift();
      }
      
      // Calculate variance to detect sustained speech vs brief system sounds
      const variance = calculateVariance(audioSamplesRef.current);
      const average = audioSamplesRef.current.reduce((a, b) => a + b, 0) / audioSamplesRef.current.length;
      
      // Calibration phase: collect baseline noise for first 5 seconds
      if (!isCalibrationCompleteRef.current) {
        calibrationSamplesRef.current.push(rms);
        if (calibrationSamplesRef.current.length >= 150) { // ~5 seconds at 30fps
          baselineNoiseRef.current = Math.max(
            ...calibrationSamplesRef.current.slice(0, 100) // Use first 100 samples for baseline
          ) * 1.5; // 50% above max baseline
          isCalibrationCompleteRef.current = true;
          console.log(`Audio calibration complete. Baseline noise: ${baselineNoiseRef.current.toFixed(4)}`);
        }
        return; // Skip detection during calibration
      }

      // Adaptive threshold based on baseline
      const adaptiveThreshold = Math.max(
        config.proctoring.AUDIO_RMS_THRESHOLD,
        baselineNoiseRef.current
      );

      // Detect speech: high RMS + speech-like frequency + sustained pattern + debouncing
      const now = Date.now();
      const timeSinceLastDetection = now - lastAudioDetectionRef.current;
      
      if (
        rms > adaptiveThreshold && 
        isSpeechLike && 
        variance > 0.002 && // Increased variance threshold for more sustained patterns
        average > adaptiveThreshold * 0.8 && // Consistent level above adaptive threshold
        timeSinceLastDetection > 3000 && // Increased debounce: minimum 3 seconds between detections
        rms > baselineNoiseRef.current * 2 && // Must be significantly above baseline
        onAudioDetected
      ) {
        lastAudioDetectionRef.current = now;
        onAudioDetected(rms);
        console.log(`Speech detected - RMS: ${rms.toFixed(3)}, Baseline: ${baselineNoiseRef.current.toFixed(3)}, Centroid: ${spectralCentroid.toFixed(0)}Hz, Variance: ${variance.toFixed(4)}`);
      }
      
      requestAnimationFrame(checkAudio);
    };
    
    checkAudio();
  };

  // Calculate variance for pattern detection
  const calculateVariance = (samples: number[]): number => {
    if (samples.length < 2) return 0;
    const mean = samples.reduce((a, b) => a + b, 0) / samples.length;
    const variance = samples.reduce((sum, sample) => sum + Math.pow(sample - mean, 2), 0) / samples.length;
    return variance;
  };

  // Get thumbnail from canvas
  const getThumbnail = (): string | undefined => {
    if (!canvasRef.current) return undefined;
    return canvasToThumbnail(canvasRef.current);
  };

  const runCoco = async () => {
    try {
      // Dynamically import TensorFlow and COCO-SSD only on client side
      const tf = await import("@tensorflow/tfjs");
      const cocossd = await import("@tensorflow-models/coco-ssd");
      const faceDetection = await import("@tensorflow-models/face-detection");
      
      const objectNet = await cocossd.load();
      const faceNet = await faceDetection.createDetector(
        faceDetection.SupportedModels.MediaPipeFaceDetector,
        { runtime: 'tfjs' }
      );
      console.log("Detection models loaded.");
      
      // Run at configured FPS
      const interval = 1000 / config.proctoring.PROCTOR_FPS;
      detectionIntervalRef.current = setInterval(() => {
        if (isExamActive) {
          detect(objectNet, faceNet);
        }
      }, interval);
    } catch (error) {
      console.error("Error loading detection models:", error);
    }
  };

  const detect = async (objectNet: any, faceNet: any) => {
    if (
      typeof webcamRef.current !== "undefined" &&
      webcamRef.current !== null &&
      webcamRef.current.video &&
      webcamRef.current.video.readyState === 4
    ) {
      const video = webcamRef.current.video;
      const videoWidth = webcamRef.current.video.videoWidth;
      const videoHeight = webcamRef.current.video.videoHeight;

      webcamRef.current.video.width = videoWidth;
      webcamRef.current.video.height = videoHeight;

      if (canvasRef.current) {
        canvasRef.current.width = videoWidth;
        canvasRef.current.height = videoHeight;

        // Object detection
        const objects = await objectNet.detect(video);
        const ctx = canvasRef.current.getContext("2d");
        if (ctx) {
          drawRect(objects, ctx);
        }

        // Check for prohibited objects
        const prohibitedObjects = ['cell phone', 'book', 'laptop', 'tablet'];
        const detectedProhibited = objects.find((item: any) => 
          prohibitedObjects.includes(item.class.toLowerCase())
        );

        if (detectedProhibited && onObjectDetected) {
          const thumbnail = getThumbnail();
          onObjectDetected(detectedProhibited.class, thumbnail);
          showToast(`Prohibited object detected: ${detectedProhibited.class}`);
        }

        // Face detection
        const faces = await faceNet.estimateFaces(video);
        
        if (faces.length === 0) {
          // Face absent
          faceAbsentCountRef.current += 1;
          if (faceAbsentCountRef.current >= config.proctoring.FACE_ABSENT_SECONDS && onFaceAbsent) {
            const thumbnail = getThumbnail();
            onFaceAbsent(thumbnail);
            faceAbsentCountRef.current = 0;
          }
        } else {
          faceAbsentCountRef.current = 0;
          
          // Check face orientation (simplified)
          const face = faces[0];
          if (face.box) {
            const centerX = face.box.xMin + face.box.width / 2;
            const videoCenterX = videoWidth / 2;
            const offset = Math.abs(centerX - videoCenterX);
            const threshold = videoWidth * 0.3; // 30% offset threshold
            
            if (offset > threshold && onFaceTurned) {
              const thumbnail = getThumbnail();
              onFaceTurned(thumbnail);
            }
          }
        }
      }
    }
  };

  useEffect(() => {
    if (isExamActive) {
      runCoco();
      initAudioMonitoring();
    } else {
      // Stop monitoring when exam is not active
      if (detectionIntervalRef.current) {
        clearInterval(detectionIntervalRef.current);
        detectionIntervalRef.current = null;
      }
      stopAudioMonitoring();
    }
    
    return () => {
      if (detectionIntervalRef.current) {
        clearInterval(detectionIntervalRef.current);
      }
      stopAudioMonitoring();
    };
  }, [isExamActive]);

  return (
    <div className="container">
      <Webcam
        ref={webcamRef}
        muted={true}
        style={{
          position: "absolute",
          marginLeft: "auto",
          marginRight: "auto",
          left: 0,
          right: 0,
          textAlign: "center",
          zIndex: 9,
          visibility: "hidden"
        }}
      />

      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          marginLeft: "auto",
          marginRight: "auto",
          left: 0,
          right: 0,
          textAlign: "center",
          zIndex: 8,
          width: "100vw",
          height: "100vh",
          visibility: "hidden"
        }}
      />
      <ToastContainer toastStyle={{ backgroundColor: "crimson", color: "white" }} />
    </div>
  );
}

export default ObjectDetection;
