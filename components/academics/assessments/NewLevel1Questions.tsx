"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CustomPopup from "./CustomPopup";
import MultipleChoiceQuestion from "./MultipleChoiceQuestion";
import ExamPermissionModal from "./ExamPermissionModal";
import ExamWarningPopup from "./ExamWarningPopup";
import CleanObjectDetection from "./CleanObjectDetection";
import { useExamProctoring } from "@/hooks/useExamProctoring";
import { formatTime, formatDuration, getGrade, clearLocalStorageData } from "./utilities";
import "./assessments.css";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

interface NewLevel1QuestionsProps {
  assessment_questions: Question[];
  subjectId: string;
  chapterId: string;
  topicId: string;
  topicName: string;
}

function NewLevel1Questions({ 
  assessment_questions, 
  subjectId, 
  chapterId, 
  topicId,
  topicName 
}: NewLevel1QuestionsProps) {
  const currentDate = new Date();
  const formattedDate = `${String(currentDate.getDate()).padStart(2, '0')}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${currentDate.getFullYear()}`;

  // Exam states
  const [showPermissionModal, setShowPermissionModal] = useState(true);
  const [examStarted, setExamStarted] = useState(false);
  const [showAutoSubmitModal, setShowAutoSubmitModal] = useState(false);
  const [autoSubmitReason, setAutoSubmitReason] = useState("");

  // Question states
  const [questions, setQuestions] = useState(() => {
    const storedQuestions = window.localStorage.getItem("level1_questions");
    return storedQuestions ? JSON.parse(storedQuestions) : assessment_questions;
  });

  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    const storedAnswers = window.localStorage.getItem("level1_answers");
    return storedAnswers ? JSON.parse(storedAnswers) : {};
  });

  const [showWrongAnswers, setShowWrongAnswers] = useState<Question[] | false>(false);
  const [showCongratulations, setShowCongratulations] = useState(false);
  const [isAllAnswered, setIsAllAnswered] = useState(false);
  const [submitClickCount, setSubmitClickCount] = useState(0);
  const [showCustomPopup, setShowCustomPopup] = useState(false);

  // Timer state
  const [timer, setTimer] = useState(() => {
    const storedTimer = window.localStorage.getItem("level1_timer");
    if (storedTimer) {
      return JSON.parse(storedTimer);
    }
    return {
      startTime: Date.now(),
      elapsedTime: 0,
      isRunning: false, // Don't start until exam begins
    };
  });

  const router = useRouter();

  // Initialize proctoring
  const proctoring = useExamProctoring({
    onAutoSubmit: (reason: string) => {
      console.log("🚨 Auto-submit triggered:", reason);
      handleAutoSubmit(reason);
    },
    maxWarnings: 3,
  });

  // Handle permission modal
  const handlePermissionsGranted = async () => {
    const success = await proctoring.startExam();
    if (success) {
      setShowPermissionModal(false);
      setExamStarted(true);
      
      // Start timer
      setTimer((prev: any) => ({
        ...prev,
        startTime: Date.now(),
        isRunning: true,
      }));
      
      console.log("✅ Exam started successfully");
    }
  };

  const handlePermissionsDenied = () => {
    console.log("❌ Permissions denied");
  };

  // Handle auto-submit
  const handleAutoSubmit = (reason: string) => {
    console.log("🛑 Auto-submitting exam:", reason);
    
    // Stop timer
    setTimer((prev: any) => ({ ...prev, isRunning: false }));
    
    // Stop proctoring
    proctoring.stopExam();
    
    // Save auto-submit data
    localStorage.setItem("level1_isSubmitted", "true");
    localStorage.setItem("level1_auto_submitted", "true");
    localStorage.setItem("level1_auto_submit_reason", reason);
    localStorage.setItem("level1_grade", "F");
    localStorage.setItem("level1_stars", "0");
    localStorage.setItem("level1_status", "FAILED");
    
    setAutoSubmitReason(reason);
    setShowAutoSubmitModal(true);
  };

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (timer.isRunning) {
      interval = setInterval(() => {
        setTimer((prev: any) => {
          const newElapsedTime = Math.floor((Date.now() - prev.startTime) / 1000);
          const updatedTimer = { ...prev, elapsedTime: newElapsedTime };
          localStorage.setItem("level1_timer", JSON.stringify(updatedTimer));
          return updatedTimer;
        });
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer.isRunning]);

  // Check if all questions answered
  useEffect(() => {
    const isAllAnswered = questions.every(
      (question: Question) => answers[question.id] !== undefined
    );
    setIsAllAnswered(isAllAnswered);

    if (isAllAnswered && !showCongratulations) {
      const isSubmitted = localStorage.getItem("level1_isSubmitted");
      if (isSubmitted === "true") {
        setShowCongratulations(true);
      }
    }
  }, [answers, questions, showCongratulations]);

  // Handle answer selection
  const handleAnswerSelect = (questionId: string, selectedAnswer: string) => {
    const newAnswers = { ...answers, [questionId]: selectedAnswer };
    setAnswers(newAnswers);
    localStorage.setItem("level1_answers", JSON.stringify(newAnswers));
  };

  // Handle submit
  const handleSubmit = () => {
    if (!isAllAnswered) {
      alert("Please answer all questions before submitting.");
      return;
    }

    // Stop timer and proctoring
    setTimer((prev: any) => ({ ...prev, isRunning: false }));
    proctoring.stopExam();

    // Calculate results
    const wrong: Question[] = [];
    questions.forEach((question: Question) => {
      if (answers[question.id] !== question.correctAnswer) {
        wrong.push(question);
      }
    });

    if (wrong.length === 0) {
      // Perfect score
      localStorage.setItem("level1_isSubmitted", "true");
      localStorage.setItem("level1_grade", "A");
      localStorage.setItem("level1_stars", "5");
      setShowCongratulations(true);
      clearLocalStorageData();
    } else {
      setShowWrongAnswers(wrong);
      localStorage.setItem("level1_questions", JSON.stringify(wrong));
      localStorage.setItem("level1_answers", JSON.stringify(answers));
    }

    setSubmitClickCount(submitClickCount + 1);
  };

  // Navigation handlers
  const goBack = () => {
    setShowCustomPopup(true);
  };

  const handleConfirmPopup = () => {
    proctoring.stopExam(); // Clean up
    router.push(`/user-panel/academics/${subjectId}/${chapterId}/${topicId}`);
  };

  const handleCancelPopup = () => {
    setShowCustomPopup(false);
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
      {/* Proctoring Components */}
      {examStarted && (
        <CleanObjectDetection
          onObjectDetected={proctoring.onObjectDetected}
          onFaceAbsent={proctoring.onFaceAbsent}
          onFaceTurned={proctoring.onFaceTurned}
          onLipMovement={proctoring.onLipMovement}
          onAudioDetected={proctoring.onAudioDetected}
          isActive={proctoring.examState.isActive}
        />
      )}

      {/* Warning Popup */}
      {proctoring.showWarningPopup && (
        <ExamWarningPopup
          message={proctoring.showWarningPopup}
          warningCount={proctoring.examState.warningCount}
          maxWarnings={3}
        />
      )}

      {/* Header */}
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
            <div className="Assessment_Title">
              <h2>{topicName} - Level 1</h2>
              <p>Single Choice MCQs</p>
            </div>
            <div className="Assessment_Timer">
              <i className="bi bi-clock" style={{ fontSize: "1.2rem", marginRight: "8px" }}></i>
              {formatTime(timer.elapsedTime)}
            </div>
          </div>
        )}
      </div>

      {/* Warning Counter */}
      {examStarted && (
        <div style={{
          position: "fixed",
          top: "80px",
          right: "20px",
          background: proctoring.examState.warningCount >= 2 ? "#dc2626" : proctoring.examState.warningCount >= 1 ? "#f59e0b" : "#10b981",
          color: "white",
          padding: "10px 15px",
          borderRadius: "8px",
          fontSize: "14px",
          fontWeight: "bold",
          zIndex: 1000,
        }}>
          ⚠️ Warnings: {proctoring.examState.warningCount}/3
        </div>
      )}

      {/* Main Content */}
      <div className="Assessment_Container">
        {showCongratulations ? (
          <div className="CongratulationsScreen">
            <h1>🎉 Congratulations!</h1>
            <p>You have completed the assessment successfully!</p>
            <button onClick={handleConfirmPopup} className="SubmitButton">
              Continue
            </button>
          </div>
        ) : showWrongAnswers ? (
          <div className="WrongAnswersScreen">
            <h2>Review Your Answers</h2>
            <p>You got {showWrongAnswers.length} question(s) wrong. Please review and try again.</p>
            {showWrongAnswers.map((question, index) => (
              <MultipleChoiceQuestion
                key={question.id}
                question={question.question}
                options={question.options}
                selectedOption={answers[question.id] || ""}
                onOptionChange={(option) => handleAnswerSelect(question.id, option)}
              />
            ))}
            <button onClick={handleSubmit} className="SubmitButton">
              Resubmit
            </button>
          </div>
        ) : (
          <div className="QuestionsContainer">
            {questions.map((question: Question, index: number) => (
              <MultipleChoiceQuestion
                key={question.id}
                question={question.question}
                options={question.options}
                selectedOption={answers[question.id] || ""}
                onOptionChange={(option) => handleAnswerSelect(question.id, option)}
              />
            ))}
            
            <div className="SubmitSection">
              <button
                onClick={handleSubmit}
                className={`SubmitButton ${!isAllAnswered ? 'disabled' : ''}`}
                disabled={!isAllAnswered}
              >
                Submit Assessment
              </button>
              {!isAllAnswered && (
                <p className="SubmitHint">Please answer all questions to submit</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showCustomPopup && (
        <CustomPopup
          message="Are you sure you want to leave the assessment? Your progress will be lost."
          confirmText="Yes, leave"
          cancelText="No, stay"
          onConfirm={handleConfirmPopup}
          onCancel={handleCancelPopup}
        />
      )}

      {showAutoSubmitModal && (
        <div className="proctor-autosubmit-modal">
          <div className="proctor-autosubmit-content">
            <h2 style={{ color: "#dc2626" }}>❌ EXAM TERMINATED</h2>
            <div style={{ fontSize: "48px", margin: "20px 0", color: "#6b7280" }}>
              ☆☆☆☆☆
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
                Your exam has been terminated due to proctoring violations.
              </p>
            </div>
            <p><strong>Reason:</strong> {autoSubmitReason}</p>
            <p><strong>Total Warnings:</strong> {proctoring.examState.warningCount}</p>
            <button 
              className="SubmitButton"
              style={{ background: "#dc2626" }}
              onClick={handleConfirmPopup}
            >
              Return to Topic
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default NewLevel1Questions;
