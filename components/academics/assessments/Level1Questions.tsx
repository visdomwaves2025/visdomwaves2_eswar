"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CustomPopup from "./CustomPopup";
import MultipleChoiceQuestion from "./MultipleChoiceQuestion";
import { formatTime, formatDuration, getGrade, clearLocalStorageData } from "./utilities";
import ObjectDetection from "./ObjectDetection";
import ProctorPanel from "./ProctorPanel";
import ExamPermissionModal from "./ExamPermissionModal";
import { useProctoring } from "@/hooks/useProctoring";
import { downloadProctorLogs } from "@/utils/proctoring";
import "./assessments.css";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

interface Level1QuestionsProps {
  assessment_questions: Question[];
  subjectId: string;
  chapterId: string;
  topicId: string;
  topicName: string;
}

function Level1Questions({ 
  assessment_questions, 
  subjectId, 
  chapterId, 
  topicId,
  topicName 
}: Level1QuestionsProps) {
  const currentDate = new Date();
  const formattedDate = `${String(currentDate.getDate()).padStart(2, '0')}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${currentDate.getFullYear()}`;

  const [questions, setQuestions] = useState(assessment_questions);

  const [answers, setAnswers] = useState<Record<string, string>>({});

  const [showWrongAnswers, setShowWrongAnswers] = useState<Question[] | false>(false);
  const [showCongratulations, setShowCongratulations] = useState(false);
  const [isAllAnswered, setIsAllAnswered] = useState(false);
  const [submitClickCount, setSubmitClickCount] = useState(0);

  const [timer, setTimer] = useState({ elapsedTime: 0, isRunning: false, startTime: 0 });

  const [showCustomPopup, setShowCustomPopup] = useState(false);
  const [showAutoSubmitModal, setShowAutoSubmitModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(true);
  const [examStarted, setExamStarted] = useState(false);
  const router = useRouter();

  // Initialize proctoring
  const proctor = useProctoring({
    onAutoSubmit: () => {
      setShowAutoSubmitModal(true);
      handleAutoSubmit();
    },
    enableFullscreen: true,
    enableAntiExit: true,
  });

  // Handle permission modal
  const handlePermissionsGranted = () => {
    // Clear any previous exam data for fresh start
    localStorage.removeItem("level1_questions");
    localStorage.removeItem("level1_answers");
    localStorage.removeItem("level1_timer");
    localStorage.removeItem("level1_isSubmitted");
    localStorage.removeItem("level1_totalTime");
    localStorage.removeItem("level1_auto_submitted");
    localStorage.removeItem("level1_auto_submit_reason");
    localStorage.removeItem("level1_grade");
    localStorage.removeItem("level1_stars");
    localStorage.removeItem("level1_status");
    localStorage.removeItem("level1_attempts");
    localStorage.removeItem("level1_time");
    
    setShowPermissionModal(false);
    setExamStarted(true);
    console.log("Permissions granted, exam started with fresh state");
  };

  const handlePermissionsDenied = () => {
    // Stay on permission modal, user needs to grant permissions
    console.log("Permissions denied, staying on modal");
  };

  useEffect(() => {
    const isAllAnswered = questions.every(
      (question: Question) => answers[question.id] !== undefined
    );
    setIsAllAnswered(isAllAnswered);

    if (isAllAnswered && !showCongratulations) {
      const isSubmitted = localStorage.getItem("level1_isSubmitted");
      if (isSubmitted === "true") {
        setShowCongratulations(true);
        stopTimer();
      }
    }

    window.localStorage.setItem("level1_timer", JSON.stringify(timer));
  }, [answers, questions, timer, showCongratulations]);

  useEffect(() => {
    if (timer.isRunning) {
      const timerInterval = setInterval(() => {
        setTimer((prevTimer: any) => ({
          ...prevTimer,
          elapsedTime: prevTimer.elapsedTime + 1,
        }));
      }, 1000);

      return () => {
        clearInterval(timerInterval);
      };
    }
  }, [timer.isRunning]);

  const startTimer = () => {
    setTimer({
      ...timer,
      startTime: Date.now(),
      isRunning: true,
    });
  };

  const stopTimer = () => {
    setTimer({
      ...timer,
      isRunning: false,
    });
    window.localStorage.setItem("level1_totalTime", timer.elapsedTime.toString());
  };

  useEffect(() => {
    if (!timer.isRunning) {
      startTimer();
    }
  }, []);

  const handleOptionChange = (questionId: string, option: string) => {
    setAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionId]: option,
    }));
  };

  const goBack = () => {
    setShowCustomPopup(true);
  };

  const handleConfirmPopup = () => {
    // Stop all proctoring when leaving exam
    proctor.clearState();
    
    clearLocalStorageData();
    localStorage.removeItem("level1_questions");
    localStorage.removeItem("level1_answers");
    localStorage.removeItem("level1_timer");
    localStorage.removeItem("level1_isSubmitted");
    localStorage.removeItem("level1_totalTime");
    router.push(`/user-panel/academics/${subjectId}/${chapterId}/${topicId}/syllabus`);
  };

  const handleCancelPopup = () => {
    setShowCustomPopup(false);
  };

  const handleAutoSubmit = () => {
    // Auto-submit due to proctoring violations
    stopTimer();
    localStorage.setItem("level1_isSubmitted", "true");
    localStorage.setItem("level1_auto_submitted", "true");
    localStorage.setItem("level1_auto_submit_reason", proctor.proctorState.autoSubmitReason || "Unknown");
    localStorage.setItem("level1_grade", "F");
    localStorage.setItem("level1_stars", "0");
    localStorage.setItem("level1_status", "FAILED");
    // Stop proctoring when exam is auto-submitted
    proctor.clearState();
    // Don't mark as completed if auto-submitted
    clearLocalStorageData();
  };

  const handleExportLogs = () => {
    const examInfo = {
      topicId,
      topicName,
      level: "Level 1",
      date: formattedDate,
      duration: timer.elapsedTime,
    };
    downloadProctorLogs(proctor.proctorState, examInfo);
  };

  const handleSubmit = async () => {
    const wrong = questions.filter(
      (question: Question) => answers[question.id] !== question.correctAnswer
    );

    if (wrong.length === 0) {
      setShowCongratulations(true);
      stopTimer();
      localStorage.setItem("level1_isSubmitted", "true");
      // Mark Level 1 as completed for this topic
      localStorage.setItem(`${topicId}_level1_completed`, "true");
      // Store Level 1 results
      localStorage.setItem("level1_grade", getGrade(submitClickCount));
      localStorage.setItem("level1_attempts", submitClickCount.toString());
      localStorage.setItem("level1_time", timer.elapsedTime.toString());
      // Don't stop proctoring yet - continue to Level 2
      clearLocalStorageData();
    } else {
      setShowWrongAnswers(wrong);
      window.localStorage.setItem("level1_questions", JSON.stringify(wrong));
      window.localStorage.setItem("level1_answers", JSON.stringify(answers));
    }

    setSubmitClickCount(submitClickCount + 1);
  };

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
            isExamActive={!showCongratulations && !showAutoSubmitModal}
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
        {!showCongratulations && (
          <div className="Assessment_Header">
            <div className="GoBackButton" onClick={goBack}>
              <i className="bi bi-arrow-left-circle" style={{ fontSize: "1.5rem" }}></i>
              Go Back
            </div>
            <div className="Assessment_Titles">
              <div className="AssessmentTitle">{topicName}</div>
              <div className="LevelTitle">Level 1</div>
            </div>
            <div className="Timer">
              <div className="TimerIcon">
                <i className="bi bi-clock" style={{ fontSize: "1.5rem" }}></i>
              </div>
              <div className="TimerText">
                <div className="TimerValue">
                  {formatTime(timer.elapsedTime)}
                </div>
                <div className="TimeElapsed">Time Elapsed</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="AssessmentScreen">
        {showCongratulations ? (
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-green-600 mb-4">Level 1 Complete!</h2>
            <p className="text-lg mb-4">Excellent work! Ready for Level 2?</p>
            <p className="text-gray-600 mb-2">Level 1 Grade: {getGrade(submitClickCount)}</p>
            <p className="text-gray-600 mb-2">Time taken: {formatDuration(timer.elapsedTime)}</p>
            <p className="text-gray-600 mb-6">Attempts: {submitClickCount}</p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => {
                  // Reset warnings for Level 2 and redirect
                  router.push(`/user-panel/academics/${subjectId}/${chapterId}/${topicId}/assessment/level2`);
                }}
                className="SubmitButton bg-green-600"
              >
                Continue to Level 2
              </button>
              <button 
                onClick={handleConfirmPopup}
                className="SubmitButton bg-gray-600"
              >
                Exit Exam
              </button>
            </div>
          </div>
        ) : showWrongAnswers ? (
          <div className="QuestionsContainer">
            <div className="mb-4 text-center text-orange-600">
              <p>Please review and correct your answers</p>
            </div>
            <ul>
              {showWrongAnswers.map((question: Question) => (
                <MultipleChoiceQuestion
                  key={question.id}
                  question={question.question}
                  options={question.options}
                  selectedOption={answers[question.id]}
                  onOptionChange={(option) =>
                    handleOptionChange(question.id, option)
                  }
                />
              ))}
            </ul>
            <div className="ButtonArea">
              <button className="SubmitButton" onClick={handleSubmit}>
                Submit
              </button>
            </div>
          </div>
        ) : (
          <div className="QuestionsContainer">
            <ul>
              {questions.map((question: Question) => (
                <MultipleChoiceQuestion
                  key={question.id}
                  question={question.question}
                  options={question.options}
                  selectedOption={answers[question.id]}
                  onOptionChange={(option) =>
                    handleOptionChange(question.id, option)
                  }
                />
              ))}
            </ul>
            <div className="ButtonArea">
              <button
                className="SubmitButton"
                onClick={handleSubmit}
                disabled={!isAllAnswered}
              >
                Submit
              </button>
            </div>
          </div>
        )}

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
              <h2 style={{ color: "#dc2626" }}>❌ EXAM FAILED</h2>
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
                  Your exam has been automatically submitted due to excessive proctoring violations.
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
              <div style={{ 
                background: "#fef3c7", 
                border: "1px solid #f59e0b", 
                borderRadius: "6px", 
                padding: "15px", 
                margin: "15px 0",
                fontSize: "14px"
              }}>
                <strong>⚠️ Important:</strong> This failed attempt has been recorded. Please review the exam guidelines and ensure you follow all proctoring requirements in future attempts.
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
    </div>
  );
}

export default Level1Questions;
