"use client";

import React from "react";

interface ExamWarningPopupProps {
  message: string;
  warningCount: number;
  maxWarnings: number;
}

const ExamWarningPopup: React.FC<ExamWarningPopupProps> = ({
  message,
  warningCount,
  maxWarnings,
}) => {
  const remainingWarnings = maxWarnings - warningCount;
  const isLastWarning = remainingWarnings === 0;
  const isCritical = remainingWarnings <= 1;

  return (
    <div style={{
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      background: isLastWarning ? "#dc2626" : isCritical ? "#ea580c" : "#f59e0b",
      color: "white",
      padding: "30px 40px",
      borderRadius: "12px",
      boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
      zIndex: 999999,
      textAlign: "center",
      maxWidth: "500px",
      border: `3px solid ${isLastWarning ? "#fca5a5" : isCritical ? "#fed7aa" : "#fde68a"}`,
      animation: "warningPulse 0.5s ease-in-out",
    }}>
      <div style={{ fontSize: "48px", marginBottom: "15px" }}>
        {isLastWarning ? "🚨" : isCritical ? "⚠️" : "⚠️"}
      </div>
      
      <h2 style={{ 
        margin: "0 0 15px 0", 
        fontSize: isLastWarning ? "24px" : "20px",
        fontWeight: "bold"
      }}>
        {isLastWarning ? "FINAL WARNING!" : `WARNING ${warningCount}/${maxWarnings}`}
      </h2>
      
      <p style={{ 
        margin: "0 0 20px 0", 
        fontSize: "16px", 
        lineHeight: "1.4" 
      }}>
        {message}
      </p>
      
      <div style={{
        background: "rgba(0,0,0,0.2)",
        padding: "15px",
        borderRadius: "8px",
        fontSize: "14px",
        fontWeight: "bold",
      }}>
        {isLastWarning ? (
          "EXAM WILL BE TERMINATED IMMEDIATELY!"
        ) : (
          `${remainingWarnings} warning${remainingWarnings === 1 ? '' : 's'} remaining before exam termination`
        )}
      </div>

      <style jsx>{`
        @keyframes warningPulse {
          0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
          50% { transform: translate(-50%, -50%) scale(1.05); }
          100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ExamWarningPopup;
