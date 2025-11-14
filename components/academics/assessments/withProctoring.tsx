"use client";

import React, { useState, ComponentType } from "react";
import ObjectDetection from "./ObjectDetection";
import ProctorPanel from "./ProctorPanel";
import { useProctoring } from "@/hooks/useProctoring";
import { downloadProctorLogs } from "@/utils/proctoring";

interface WithProctoringProps {
  topicId: string;
  topicName: string;
  level: string;
  onAutoSubmit: () => void;
}

export function withProctoring<P extends object>(
  WrappedComponent: ComponentType<P & { proctorCallbacks: any }>
) {
  return function ProctoredComponent(props: P & WithProctoringProps) {
    const { topicId, topicName, level, onAutoSubmit, ...restProps } = props;
    const [showAutoSubmitModal, setShowAutoSubmitModal] = useState(false);

    // Initialize proctoring
    const proctor = useProctoring({
      onAutoSubmit: () => {
        setShowAutoSubmitModal(true);
        onAutoSubmit();
      },
      enableFullscreen: true,
      enableAntiExit: true,
    });

    const handleExportLogs = () => {
      const examInfo = {
        topicId,
        topicName,
        level,
        date: new Date().toISOString(),
      };
      downloadProctorLogs(proctor.proctorState, examInfo);
    };

    const proctorCallbacks = {
      onObjectDetected: proctor.onObjectDetected,
      onFaceAbsent: proctor.onFaceAbsent,
      onFaceTurned: proctor.onFaceTurned,
      onLipMovement: proctor.onLipMovement,
      onAudioDetected: proctor.onAudioDetected,
      proctorState: proctor.proctorState,
      clearState: proctor.clearState,
    };

    return (
      <>
        <ObjectDetection
          onObjectDetected={proctor.onObjectDetected}
          onFaceAbsent={proctor.onFaceAbsent}
          onFaceTurned={proctor.onFaceTurned}
          onLipMovement={proctor.onLipMovement}
          onAudioDetected={proctor.onAudioDetected}
        />
        <ProctorPanel 
          proctorState={proctor.proctorState} 
          onExport={handleExportLogs}
        />
        
        <WrappedComponent {...(restProps as P)} proctorCallbacks={proctorCallbacks} />

        {showAutoSubmitModal && (
          <div className="proctor-autosubmit-modal">
            <div className="proctor-autosubmit-content">
              <h2>Exam Auto-Submitted</h2>
              <p>
                Your exam has been automatically submitted due to proctoring violations.
              </p>
              <p><strong>Reason:</strong> {proctor.proctorState.autoSubmitReason}</p>
              <div className="proctor-log-summary">
                <h3>Violation Summary:</h3>
                <ul>
                  <li>Exit Attempts: {proctor.proctorState.exitAttempts}</li>
                  <li>Display Warnings: {proctor.proctorState.displayWarnings}</li>
                  <li>Total Events: {proctor.proctorState.logs.length}</li>
                </ul>
              </div>
              <button 
                className="SubmitButton"
                onClick={() => {
                  proctor.clearState();
                  setShowAutoSubmitModal(false);
                }}
              >
                Acknowledge
              </button>
            </div>
          </div>
        )}
      </>
    );
  };
}
