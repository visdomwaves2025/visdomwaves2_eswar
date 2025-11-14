"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CustomPopup from "./CustomPopup";
import { formatTime, formatDuration, getGrade, clearLocalStorageData } from "./utilities";
import ObjectDetection from "./ObjectDetection";
import "./assessments.css";

interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswers: string[];
}

interface Level4QuestionsProps {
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
        {showAlert && <div className="alert">You can select up to 4 options.</div>}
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

function Level4Questions({ 
  assessment_questions, 
  subjectId, 
  chapterId, 
  topicId,
  topicName 
}: Level4QuestionsProps) {
  const QUESTIONS = assessment_questions;
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [completed, setCompleted] = useState(false);
  const [correctlyAnswered, setCorrectlyAnswered] = useState<string[]>([]);
  const [alertQuestionId, setAlertQuestionId] = useState<string | null>(null);
  const [submitCount, setSubmitCount] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [showCustomPopup, setShowCustomPopup] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const storedAnswers = window.localStorage.getItem("level4_answers");
    const storedSubmitCount = window.localStorage.getItem("level4_submitCount");
    const storedElapsedTime = window.localStorage.getItem("level4_elapsedTime");
    const storedCorrectlyAnswered = window.localStorage.getItem("level4_correctlyAnswered");
    const storedCompleted = window.localStorage.getItem("level4_completed");

    if (storedAnswers) setAnswers(JSON.parse(storedAnswers));
    if (storedSubmitCount) setSubmitCount(JSON.parse(storedSubmitCount));
    if (storedElapsedTime) setElapsedTime(JSON.parse(storedElapsedTime));
    if (storedCorrectlyAnswered) setCorrectlyAnswered(JSON.parse(storedCorrectlyAnswered));
    if (storedCompleted) setCompleted(JSON.parse(storedCompleted));
  }, []);

  const handleAnswerChange = (questionId: string, option: string, isChecked: boolean) => {
    const updatedAnswers = { ...answers };
    if (!updatedAnswers[questionId]) updatedAnswers[questionId] = [];

    if (isChecked) {
      if (option === "None of the Options are correct") {
        updatedAnswers[questionId] = [option];
      } else {
        updatedAnswers[questionId] = updatedAnswers[questionId].filter(ans => ans !== "None of the Options are correct");
        if (updatedAnswers[questionId].length < 4) {
          updatedAnswers[questionId].push(option);
        }
      }
    } else {
      updatedAnswers[questionId] = updatedAnswers[questionId].filter((ans) => ans !== option);
    }
    setAnswers(updatedAnswers);
  };

  const goBack = () => {
    setShowCustomPopup(true);
  };

  const handleConfirmPopup = () => {
    clearLocalStorageData();
    window.localStorage.removeItem("level4_answers");
    window.localStorage.removeItem("level4_completed");
    window.localStorage.removeItem("level4_correctlyAnswered");
    window.localStorage.removeItem("level4_elapsedTime");
    window.localStorage.removeItem("level4_submitCount");
    router.push(`/user-panel/academics/${subjectId}/${chapterId}/${topicId}/syllabus`);
  };

  const handleCancelPopup = () => {
    setShowCustomPopup(false);
  };

  const handleSubmit = async () => {
    let newScore = 0;
    let newCorrectlyAnswered = [...correctlyAnswered];

    QUESTIONS.forEach((question) => {
      const userAnswers = answers[question.id] || [];
      const correctAnswers = question.correctAnswers;

      if (userAnswers.includes("None of the Options are correct") && correctAnswers.length === 0) {
        newScore += 1;
        newCorrectlyAnswered.push(question.id);
      } else if (
        userAnswers.length === correctAnswers.length &&
        userAnswers.every((answer) => correctAnswers.includes(answer))
      ) {
        newScore += 1;
        newCorrectlyAnswered.push(question.id);
      }
    });

    if (newScore === QUESTIONS.length) {
      setCompleted(true);
      // Mark Level 4 as completed for this topic
      localStorage.setItem(`${topicId}_level4_completed`, "true");
      clearLocalStorageData();
    }

    setCorrectlyAnswered(newCorrectlyAnswered);
    setSubmitCount((prevCount) => prevCount + 1);
  };

  useEffect(() => {
    if (!completed) {
      const timerInterval = setInterval(() => {
        setElapsedTime((prevTime) => prevTime + 1);
      }, 1000);

      return () => {
        clearInterval(timerInterval);
      };
    }
  }, [completed]);

  useEffect(() => {
    window.localStorage.setItem("level4_answers", JSON.stringify(answers));
    window.localStorage.setItem("level4_submitCount", JSON.stringify(submitCount));
    window.localStorage.setItem("level4_elapsedTime", JSON.stringify(elapsedTime));
    window.localStorage.setItem("level4_correctlyAnswered", JSON.stringify(correctlyAnswered));
    window.localStorage.setItem("level4_completed", JSON.stringify(completed));
  }, [answers, submitCount, elapsedTime, correctlyAnswered, completed]);

  const allQuestionsAnswered = Object.keys(answers).length === QUESTIONS.length;

  return (
    <div>
      <ObjectDetection />

      <div className="StickyHeader">
        <div className="VisdomWavesLogo">
          <img src="/images/logo.png" alt="Visdom Waves Logo" />
        </div>
        {!completed && (
          <div className="Assessment_Header">
            <div className="GoBackButton" onClick={goBack}>
              <i className="bi bi-arrow-left-circle" style={{ fontSize: "1.5rem" }}></i>
              Go Back
            </div>
            <div className="Assessment_Titles">
              <div className="AssessmentTitle">{topicName}</div>
              <div className="LevelTitle">Level 4</div>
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
        {!completed && (
          <div className="QuestionsContainer">
            <div className="mb-4 text-center text-blue-600">
              <p>Select all correct answers (up to 4 options per question)</p>
            </div>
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
              <button onClick={handleSubmit} disabled={!allQuestionsAnswered} className="SubmitButton">
                Submit
              </button>
            </div>
          </div>
        )}

        {completed && (
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-green-600 mb-4">Congratulations!</h2>
            <p className="text-lg mb-4">You have completed Level 4 successfully!</p>
            <p className="text-gray-600 mb-2">Grade: {getGrade(submitCount)}</p>
            <p className="text-gray-600 mb-2">Time taken: {formatDuration(elapsedTime)}</p>
            <p className="text-gray-600 mb-6">Attempts: {submitCount}</p>
            <button 
              onClick={handleConfirmPopup}
              className="SubmitButton"
            >
              Back to Topic
            </button>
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
    </div>
  );
}

export default Level4Questions;
