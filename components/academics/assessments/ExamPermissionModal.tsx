"use client";

import React, { useState } from "react";

interface ExamPermissionModalProps {
  onPermissionsGranted: () => void;
  onPermissionsDenied: () => void;
}

const ExamPermissionModal: React.FC<ExamPermissionModalProps> = ({
  onPermissionsGranted,
  onPermissionsDenied,
}) => {
  const [isRequesting, setIsRequesting] = useState(false);

  const requestPermissions = async () => {
    setIsRequesting(true);
    
    try {
      // Request camera and microphone permissions
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      // Stop the stream immediately after getting permission
      stream.getTracks().forEach(track => track.stop());
      
      // Enter fullscreen
      try {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        } else if ((document.documentElement as any).webkitRequestFullscreen) {
          await (document.documentElement as any).webkitRequestFullscreen();
        }
      } catch (error) {
        console.warn("Fullscreen failed:", error);
      }

      onPermissionsGranted();
    } catch (error) {
      console.error("Permission denied:", error);
      alert("Camera and microphone access is required for the exam. Please allow access and try again.");
      onPermissionsDenied();
    } finally {
      setIsRequesting(false);
    }
  };

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "rgba(0, 0, 0, 0.9)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 999999,
      color: "white",
      fontFamily: "Arial, sans-serif",
    }}>
      <div style={{
        background: "#1f2937",
        padding: "40px",
        borderRadius: "12px",
        maxWidth: "500px",
        textAlign: "center",
        border: "2px solid #3b82f6",
      }}>
        <div style={{ fontSize: "48px", marginBottom: "20px" }}>🎥📢</div>
        <h2 style={{ marginBottom: "20px", color: "#3b82f6" }}>
          Exam Permissions Required
        </h2>
        
        <div style={{
          background: "#374151",
          padding: "20px",
          borderRadius: "8px",
          marginBottom: "30px",
          textAlign: "left",
        }}>
          <h3 style={{ margin: "0 0 15px 0", color: "#f3f4f6" }}>
            This exam requires access to:
          </h3>
          <ul style={{ margin: 0, paddingLeft: "20px", lineHeight: "1.8" }}>
            <li>📹 <strong>Camera</strong> - For face detection and monitoring</li>
            <li>🎤 <strong>Microphone</strong> - For audio monitoring</li>
            <li>🖥️ <strong>Fullscreen Mode</strong> - For secure exam environment</li>
          </ul>
        </div>

        <div style={{
          background: "#fef3c7",
          color: "#92400e",
          padding: "15px",
          borderRadius: "6px",
          marginBottom: "30px",
          fontSize: "14px",
        }}>
          <strong>⚠️ Important:</strong> These permissions are required for exam security. 
          Your privacy is protected - no recordings are made, only monitoring for violations.
        </div>

        <button
          onClick={requestPermissions}
          disabled={isRequesting}
          style={{
            background: isRequesting ? "#6b7280" : "#16a34a",
            color: "white",
            border: "none",
            padding: "15px 30px",
            fontSize: "18px",
            borderRadius: "8px",
            cursor: isRequesting ? "not-allowed" : "pointer",
            fontWeight: "bold",
            width: "100%",
          }}
        >
          {isRequesting ? "Requesting Permissions..." : "Grant Permissions & Start Exam"}
        </button>

        <p style={{
          marginTop: "20px",
          fontSize: "12px",
          color: "#9ca3af",
        }}>
          By clicking above, you agree to the exam monitoring requirements
        </p>
      </div>
    </div>
  );
};

export default ExamPermissionModal;
