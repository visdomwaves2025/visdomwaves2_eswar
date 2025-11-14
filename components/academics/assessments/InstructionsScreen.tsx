"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import "./assessments.css";

const instructions = [
  "MCQ's based test with no negative marking.",
  "The exam will enter fullscreen mode. Do not attempt to exit fullscreen or switch tabs.",
  "Your camera and microphone will be monitored throughout the exam for security purposes.",
  "Remove all prohibited objects (phones, tablets, etc.) from your desk before starting.",
  "Ensure your face is clearly visible to the camera at all times.",
  "Do not turn your head away from the screen for extended periods.",
  "Remain silent during the exam. Talking or excessive noise will be flagged.",
  "Do not press keyboard shortcuts or try to copy questions.",
  "Excessive violations will result in automatic submission of your exam.",
  "Exit attempts are limited. The exam will auto-submit after 3 exit attempts.",
  "Before you click on the start test button, please ensure:\n    A. Good internet connectivity\n    B. A quiet, well-lit room\n    C. Camera and microphone permissions granted\n    D. No other applications running"
];

interface InstructionsScreenProps {
  level: string;
  subjectId: string;
  chapterId: string;
  topicId: string;
  topicName: string;
  onStart: () => void;
}

const InstructionsScreen: React.FC<InstructionsScreenProps> = ({
  level,
  subjectId,
  chapterId,
  topicId,
  topicName,
  onStart
}) => {
  const [isSpeakOut, setIsSpeakOut] = useState(false);
  const router = useRouter();

  const speakout = () => {
    const synth = window.speechSynthesis;
    if (!isSpeakOut) {
      const utterance = new SpeechSynthesisUtterance();
      utterance.text = instructions.join(' ');
      synth.speak(utterance);
    } else {
      synth.cancel();
    }
    setIsSpeakOut(!isSpeakOut);
  };

  useEffect(() => {
    localStorage.removeItem("elapsedTime");
    localStorage.removeItem("submitCount");
    localStorage.removeItem("completed");
    localStorage.removeItem("answers");
    localStorage.removeItem("correctlyAnswered");
    localStorage.removeItem("totalSubmissions");
  }, []);

  const handleGoBack = () => {
    router.push(`/user-panel/academics/${subjectId}/${chapterId}/${topicId}/syllabus`);
  };

  return (
    <>
      <div className="StickyHeader">
        <div className="VisdomWavesLogo">
          <img src="/images/logo.png" alt="Visdom Waves Logo" />
        </div>
        <div className="Assessment_Header" style={{ display: "flex", justifyContent: "space-between" }}>
          <div className="GoBackButton">
            <div className="GoBackButton__Div" onClick={handleGoBack}>
              <div>
                <i className="bi bi-arrow-left-circle" style={{ fontSize: "1.5rem" }}></i>{" "}
                Go Back
              </div>
            </div>
          </div>
          <div className="Assessment_Titles">
            <div className="AssessmentTitle">{topicName}</div>
            <div className="LevelTitle">{level}</div>
          </div>
          <div className="Timer" style={{ visibility: "hidden" }}>
            <div className="TimerIcon">
              <i className="bi bi-clock" style={{ fontSize: "1.5rem" }}></i>
            </div>
            <div className="TimerText">
              <div className="TimerValue"></div>
              <div className="TimeElapsed">Time Elapsed</div>
            </div>
          </div>
        </div>
      </div>
      <div className="Instructions__AssessmentScreen">
        <div className="Instructions__Container">
          <div className="Instructions__Container__InstructionsBox">
            <div className="Instructions__Container__InstructionsBox__InstructionsTitle">
              <div style={{ visibility: "hidden" }}>lorem</div>
              <h3>Assessment Instructions</h3>
              <div 
                className="Instructions__Container__InstructionsBox__InstructionsTitle__icon"
                onClick={speakout}
              >
                {isSpeakOut ? (
                  <img src="/images/speaker-on.gif" alt="Speaker On" />
                ) : (
                  <img src="/images/speaker-off.png" alt="Speaker Off" />
                )}
              </div>
            </div>

            <div 
              className="Instructions__Container__InstructionsBox__InstructionPoints"
              style={{ whiteSpace: 'pre-line', tabSize: "4" }}
            >
              <ol>
                {instructions.map((ele, index) => (
                  <li key={index}>{ele}</li>
                ))}
              </ol>
            </div>
            <div className="Instructions__Container__StartButton">
              <button className="Instructions__Container__StartButton_btn" onClick={onStart}>
                Start
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InstructionsScreen;
