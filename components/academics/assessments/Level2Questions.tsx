"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CustomPopup from "./CustomPopup";
import { formatTime, formatDuration, getGrade, clearLocalStorageData } from "./utilities";
import ObjectDetection from "./ObjectDetection";
import ProctorPanel from "./ProctorPanel";
import ExamPermissionModal from "./ExamPermissionModal";
import { useProctoring } from "@/hooks/useProctoring";
import { downloadProctorLogs, resetWarningsForLevel } from "@/utils/proctoring";
import "./assessments.css";

interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswers: string[];
}

interface Level2QuestionsProps {
  assessment_questions: Question[];
  subjectId: string;
  chapterId: string;
  topicId: string;
  topicName: string;
}

function QuizQuestion({ question, selectedAnswers, onAnswerChange, showAlert }: any) {
  return (
    <div className="Questions">
      <h2>{question.text}</h2>
      <hr className="question-divider" />
      <ul style={{ listStyle: "none" }}>
        {showAlert && <div className="alert">You can select only 2 options.</div>}
        {question.options.map((option: string, index: number) => (
          <li key={index} className={selectedAnswers.includes(option) ? "selected-list-item" : ""}>
            <label>
              <input
                type="checkbox"
                className="purple-checkbox"
                value={option}
                checked={selectedAnswers.includes(option)}
                onChange={(e) => onAnswerChange(question.id, option, e.target.checked)}
              />
              {option}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Level2Questions({ 
  assessment_questions, 
  subjectId, 
  chapterId, 
  topicId,
  topicName 
}: Level2QuestionsProps) {
  const QUESTIONS = assessment_questions;
  const [showCustomPopup, setShowCustomPopup] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [alertQuestionId, setAlertQuestionId] = useState<string | null>(null);
  const [showAutoSubmitModal, setShowAutoSubmitModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(true);
  const [examStarted, setExamStarted] = useState(false);
  const router = useRouter();

  // Initialize proctoring with fresh warnings for Level 2
  const proctor = useProctoring({
    onAutoSubmit: () => {
      setShowAutoSubmitModal(true);
      handleAutoSubmit();
    },
    enableFullscreen: true,
    enableAntiExit: true,
  });

  // Reset warnings for Level 2 on component mount
  useEffect(() => {
    proctor.resetForLevel(2);
  }, []);

  // Handle permission modal
  const handlePermissionsGranted = () => {
    // Clear any previous Level 2 exam data for fresh start
    localStorage.removeItem("level2_answers");
    localStorage.removeItem("level2_correctlyAnswered");
    localStorage.removeItem("level2_completed");
    localStorage.removeItem("level2_submitCount");
    localStorage.removeItem("level2_elapsedTime");
    localStorage.removeItem("level2_isSubmitted");
    localStorage.removeItem("level2_auto_submitted");
    localStorage.removeItem("level2_auto_submit_reason");
    localStorage.removeItem("level2_grade");
    localStorage.removeItem("level2_status");
    localStorage.removeItem("level2_attempts");
    localStorage.removeItem("level2_time");
    
    setShowPermissionModal(false);
    setExamStarted(true);
    console.log("Level 2 permissions granted, exam started with fresh state");
  };

  const handlePermissionsDenied = () => {
    console.log("Level 2 permissions denied, staying on modal");
  };

  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  const [correctlyAnswered, setCorrectlyAnswered] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);

  const handleAnswerChange = (questionId: string, option: string, isChecked: boolean) => {
    const updatedAnswers = { ...answers };
    if (!updatedAnswers[questionId]) updatedAnswers[questionId] = [];

    if (isChecked) {
      if (updatedAnswers[questionId].length < 2) {
        updatedAnswers[questionId].push(option);
      } else {
        setAlertQuestionId(questionId);
        setTimeout(() => setAlertQuestionId(null), 2000);
      }
    } else {
      updatedAnswers[questionId] = updatedAnswers[questionId].filter(
        (ans) => ans !== option
      );
    }
    setAnswers(updatedAnswers);
  };

  const handleSubmit = async () => {
    let newScore = 0;
    let newCorrectlyAnswered = [...correctlyAnswered];

    QUESTIONS.forEach((question) => {
      if (
        JSON.stringify(question.correctAnswers.sort()) ===
        JSON.stringify(answers[question.id]?.sort())
      ) {
        newScore++;
        if (!newCorrectlyAnswered.includes(question.id)) {
          newCorrectlyAnswered.push(question.id);
        }
      }
    });

    if (newScore === QUESTIONS.length) {
      setShowCertificate(true);
      setCompleted(true);
      // Mark Level 2 as completed for this topic
      localStorage.setItem(`${topicId}_level2_completed`, "true");
      // Store Level 2 results
      localStorage.setItem("level2_grade", getGrade(submitCount + 1));
      localStorage.setItem("level2_attempts", (submitCount + 1).toString());
      localStorage.setItem("level2_time", elapsedTime.toString());
      clearLocalStorageData();
    }

    setCorrectlyAnswered(newCorrectlyAnswered);
    setSubmitCount((prevCount: number) => prevCount + 1);
  };

  const goBack = () => {
    setShowCustomPopup(true);
  };

  const handleConfirmPopup = () => {
    clearLocalStorageData();
    localStorage.removeItem("level2_answers");
    localStorage.removeItem("level2_correctlyAnswered");
    localStorage.removeItem("level2_completed");
    localStorage.removeItem("level2_submitCount");
    localStorage.removeItem("level2_elapsedTime");
    router.push(`/user-panel/academics/${subjectId}/${chapterId}/${topicId}/syllabus`);
  };

  const handleCancelPopup = () => {
    setShowCustomPopup(false);
  };

  const handleAutoSubmit = () => {
    // Auto-submit due to proctoring violations
    localStorage.setItem("level2_isSubmitted", "true");
    localStorage.setItem("level2_auto_submitted", "true");
    localStorage.setItem("level2_auto_submit_reason", proctor.proctorState.autoSubmitReason || "Unknown");
    localStorage.setItem("level2_grade", "F");
    localStorage.setItem("level2_status", "FAILED");
    // Stop proctoring when exam is auto-submitted
    proctor.clearState();
    clearLocalStorageData();
  };

  const handleExportLogs = () => {
    const examInfo = {
      topicId,
      topicName,
      level: "Level 2",
      date: new Date().toLocaleDateString(),
      duration: elapsedTime,
    };
    downloadProctorLogs(proctor.proctorState, examInfo);
  };

  useEffect(() => {
    window.localStorage.setItem("level2_answers", JSON.stringify(answers));
    window.localStorage.setItem("level2_submitCount", JSON.stringify(submitCount));
    window.localStorage.setItem("level2_elapsedTime", JSON.stringify(elapsedTime));
    window.localStorage.setItem("level2_correctlyAnswered", JSON.stringify(correctlyAnswered));
    window.localStorage.setItem("level2_completed", JSON.stringify(completed));
  }, [answers, submitCount, elapsedTime, correctlyAnswered, completed]);

  useEffect(() => {
    if (!completed) {
      const timerInterval = setInterval(() => {
        setElapsedTime((prevTime: number) => {
          const newTime = prevTime + 1;
          window.localStorage.setItem("level2_elapsedTime", JSON.stringify(newTime));
          return newTime;
        });
      }, 1000);

      return () => {
        clearInterval(timerInterval);
      };
    }
  }, [completed]);

  const allQuestionsAnswered = Object.keys(answers).length === QUESTIONS.length;

  // Show permission modal first
  if (showPermissionModal) {
    return (
      <ExamPermissionModal
        onPermissionsGranted={handlePermissionsGranted}
        onPermissionsDenied={handlePermissionsDenied}
      />
    );
  }

  return (
    <div>
      {examStarted && (
        <>
          <ObjectDetection 
            onObjectDetected={proctor.onObjectDetected}
            onFaceAbsent={proctor.onFaceAbsent}
            onFaceTurned={proctor.onFaceTurned}
            onLipMovement={proctor.onLipMovement}
            onAudioDetected={proctor.onAudioDetected}
            isExamActive={!showCertificate && !showAutoSubmitModal}
          />
          <ProctorPanel 
            proctorState={proctor.proctorState} 
            onExport={handleExportLogs}
          />
        </>
      )}
      <div className="StickyHeader">
        <div className="VisdomWavesLogo">
          <img src="/images/logo.png" alt="Visdom Waves Logo" />
        </div>
        {!showCertificate && (
          <div className="Assessment_Header">
            <div className="GoBackButton" onClick={goBack}>
              <i className="bi bi-arrow-left-circle" style={{ fontSize: "1.5rem" }}></i>
              Go Back
            </div>
            <div className="Assessment_Titles">
              <div className="AssessmentTitle">{topicName}</div>
              <div className="LevelTitle">Level 2</div>
            </div>
            <div className="Timer">
              <div className="TimerIcon">
                <i className="bi bi-clock" style={{ fontSize: "1.5rem" }}></i>
              </div>
              <div className="TimerText">
                <div className="TimerValue">{formatTime(elapsedTime)}</div>
                <div className="TimeElapsed">Time Elapsed</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="AssessmentScreen">
        {!showCertificate && (
          <div className="QuestionsContainer">
            {QUESTIONS.map(
              (question) =>
                !correctlyAnswered.includes(question.id) && (
                  <QuizQuestion
                    key={question.id}
                    question={question}
                    selectedAnswers={answers[question.id] || []}
                    onAnswerChange={handleAnswerChange}
                    showAlert={alertQuestionId === question.id}
                  />
                )
            )}
            <div className="ButtonArea">
              <button
                onClick={handleSubmit}
                disabled={!allQuestionsAnswered}
                className="SubmitButton"
              >
                Submit
              </button>
            </div>
          </div>
        )}

        {showCertificate && (
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-green-600 mb-4">Level 2 Complete!</h2>
            <p className="text-lg mb-4">Great progress! Ready for Level 3?</p>
            <p className="text-gray-600 mb-2">Level 2 Grade: {getGrade(submitCount)}</p>
            <p className="text-gray-600 mb-2">Time taken: {formatDuration(elapsedTime)}</p>
            <p className="text-gray-600 mb-6">Attempts: {submitCount}</p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => {
                  // Reset warnings for Level 3 and redirect
                  router.push(`/user-panel/academics/${subjectId}/${chapterId}/${topicId}/assessment/level3`);
                }}
                className="SubmitButton bg-green-600"
              >
                Continue to Level 3
              </button>
              <button 
                onClick={() => {
                  proctor.clearState();
                  handleConfirmPopup();
                }}
                className="SubmitButton bg-gray-600"
              >
                Exit Exam
              </button>
            </div>
          </div>
        )}
      </div>

      {showCustomPopup && (
        <CustomPopup
          message="Are you sure you want to leave the assessment session?"
          confirmText="Yes, leave"
          cancelText="No, stay"
          onConfirm={handleConfirmPopup}
          onCancel={handleCancelPopup}
        />
      )}

      {showAutoSubmitModal && (
        <div className="proctor-autosubmit-modal">
          <div className="proctor-autosubmit-content">
            <h2 style={{ color: "#dc2626" }}>❌ LEVEL 2 FAILED</h2>
            <div style={{ fontSize: "48px", margin: "20px 0" }}>
              ⭐⭐⭐⭐⭐
              <div style={{ position: "absolute", fontSize: "48px", color: "#ccc", marginTop: "-48px" }}>
                ☆☆☆☆☆
              </div>
            </div>
            <div style={{ 
              background: "#fee2e2", 
              border: "2px solid #dc2626", 
              borderRadius: "8px", 
              padding: "20px", 
              margin: "20px 0",
              color: "#991b1b"
            }}>
              <h3 style={{ margin: "0 0 10px 0", color: "#dc2626" }}>GRADE: F (0/5 Stars)</h3>
              <p style={{ margin: "0", fontWeight: "bold" }}>
                Your Level 2 exam has been automatically submitted due to excessive exit attempts.
              </p>
            </div>
            <p><strong>Reason:</strong> {proctor.proctorState.autoSubmitReason}</p>
            <div className="proctor-log-summary">
              <h3>Violation Summary:</h3>
              <ul>
                <li>Exit Attempts: {proctor.proctorState.exitAttempts}/3</li>
                <li>Display Warnings: {proctor.proctorState.displayWarnings}</li>
                <li>Total Events: {proctor.proctorState.logs.length}</li>
              </ul>
            </div>
            <button 
              className="SubmitButton"
              style={{ background: "#dc2626" }}
              onClick={() => {
                proctor.clearState();
                handleConfirmPopup();
              }}
            >
              Return to Topic
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Level2Questions;
