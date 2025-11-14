"use client";

import React, { useEffect, useState } from "react";
import { ProctorState } from "@/utils/proctoring";
import { config } from "@/data/config";
import "./proctor-panel.css";

interface ProctorPanelProps {
  proctorState: ProctorState;
  onExport?: () => void;
}

const ProctorPanel: React.FC<ProctorPanelProps> = ({ proctorState, onExport }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showWarning, setShowWarning] = useState<string | null>(null);

  const { counters, exitAttempts, displayWarnings } = proctorState;
  const { EXIT_ATTEMPT_LIMIT } = config.proctoring;

  // Show warning overlay when new events occur
  useEffect(() => {
    if (proctorState.logs.length > 0) {
      const latestLog = proctorState.logs[proctorState.logs.length - 1];
      const timeSinceLog = Date.now() - latestLog.timestamp;
      
      if (timeSinceLog < 3000) { // Show if within last 3 seconds
        setShowWarning(latestLog.details);
        setTimeout(() => setShowWarning(null), 3000);
      }
    }
  }, [proctorState.logs]);

  const getStatusColor = (current: number, limit: number) => {
    const ratio = current / limit;
    if (ratio >= 1) return "#dc2626"; // red - DANGER
    if (ratio >= 0.8) return "#ea580c"; // red-orange - CRITICAL
    if (ratio >= 0.6) return "#f59e0b"; // orange - WARNING
    return "#10b981"; // green - SAFE
  };

  const getStatusText = (current: number, limit: number) => {
    const remaining = limit - current;
    if (remaining <= 0) return "LIMIT EXCEEDED";
    if (remaining === 1) return `${remaining} LEFT - CRITICAL!`;
    if (remaining <= 2) return `${remaining} LEFT - WARNING!`;
    return `${remaining} remaining`;
  };

  return (
    <>
      {/* Warning Overlay */}
      {showWarning && (
        <div className="proctor-warning-overlay">
          <div className="proctor-warning-box">
            <div className="proctor-warning-icon">⚠️</div>
            <p className="proctor-warning-text">{showWarning}</p>
          </div>
        </div>
      )}

      {/* Proctor Panel */}
      <div className={`proctor-panel ${isExpanded ? 'expanded' : ''}`}>
        <div className="proctor-panel-header" onClick={() => setIsExpanded(!isExpanded)}>
          <span className="proctor-panel-title">
            <i className="bi bi-shield-check"></i> Proctoring
          </span>
          <span className="proctor-panel-toggle">
            <i className={`bi bi-chevron-${isExpanded ? 'down' : 'up'}`}></i>
          </span>
        </div>

        {isExpanded && (
          <div className="proctor-panel-content">
            {/* Main Counters */}
            <div className="proctor-main-counters">
              <div className="proctor-counter-item" style={{ 
                background: exitAttempts >= EXIT_ATTEMPT_LIMIT * 0.8 ? "#fef2f2" : "#f9fafb",
                border: exitAttempts >= EXIT_ATTEMPT_LIMIT * 0.8 ? "2px solid #fca5a5" : "1px solid #e5e7eb"
              }}>
                <span className="proctor-counter-label">Exit Attempts</span>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                  <span 
                    className="proctor-counter-value"
                    style={{ color: getStatusColor(exitAttempts, EXIT_ATTEMPT_LIMIT) }}
                  >
                    {exitAttempts} / {EXIT_ATTEMPT_LIMIT}
                  </span>
                  <span style={{ fontSize: "10px", color: getStatusColor(exitAttempts, EXIT_ATTEMPT_LIMIT) }}>
                    {getStatusText(exitAttempts, EXIT_ATTEMPT_LIMIT)}
                  </span>
                </div>
              </div>
              <div className="proctor-counter-item" style={{ 
                background: "#f9fafb",
                border: "1px solid #e5e7eb"
              }}>
                <span className="proctor-counter-label">Display Warnings</span>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                  <span 
                    className="proctor-counter-value"
                    style={{ color: "#10b981" }}
                  >
                    {displayWarnings}
                  </span>
                  <span style={{ fontSize: "10px", color: "#10b981" }}>
                    Info Only
                  </span>
                </div>
              </div>
            </div>

            {/* Detection Counters */}
            <div className="proctor-detection-counters">
              <h4>Detection Events</h4>
              <div className="proctor-detection-grid">
                <div className="proctor-detection-item">
                  <i className="bi bi-phone"></i>
                  <span>Objects: {counters.object}</span>
                </div>
                <div className="proctor-detection-item">
                  <i className="bi bi-person-x"></i>
                  <span>Face Absent: {counters.face_absent}</span>
                </div>
                <div className="proctor-detection-item">
                  <i className="bi bi-arrow-left-right"></i>
                  <span>Head Turn: {counters.face_turned}</span>
                </div>
                <div className="proctor-detection-item">
                  <i className="bi bi-chat-dots"></i>
                  <span>Lip Movement: {counters.lip}</span>
                </div>
                <div className="proctor-detection-item">
                  <i className="bi bi-volume-up"></i>
                  <span>Audio: {counters.audio}</span>
                </div>
                <div className="proctor-detection-item">
                  <i className="bi bi-box-arrow-right"></i>
                  <span>Exit: {counters.exit}</span>
                </div>
              </div>
            </div>

            {/* Export Button */}
            {onExport && (
              <button className="proctor-export-btn" onClick={onExport}>
                <i className="bi bi-download"></i> Export Logs
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default ProctorPanel;
