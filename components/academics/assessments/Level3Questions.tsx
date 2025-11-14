"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CustomPopup from "./CustomPopup";
import { shuffle, formatTime, formatDuration, getGrade, clearLocalStorageData } from "./utilities";
import ObjectDetection from "./ObjectDetection";
import "./assessments.css";

interface Question {
  id: string;
  question: string;
  correctSequence: string[];
}

interface Level3QuestionsProps {
  assessment_questions: Question[];
  subjectId: string;
  chapterId: string;
  topicId: string;
  topicName: string;
}

const QuestionComponent = ({ question, correctSequence, userSequence, onUserSequenceChange, isDisabled }: any) => {
  const [localUserSequence, setLocalUserSequence] = useState(userSequence);
  const [dragSrc, setDragSrc] = useState<number | null>(null);

  useEffect(() => {
    setLocalUserSequence(userSequence);
  }, [userSequence]);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    e.dataTransfer.setData('index', index.toString());
    setDragSrc(index);
    (e.target as HTMLElement).style.opacity = '.4';
  };

  const handleDragEnter = (e: React.DragEvent) => {
    (e.target as HTMLElement).classList.add('over');
  };

  const handleDragLeave = (e: React.DragEvent) => {
    (e.target as HTMLElement).classList.remove('over');
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.stopPropagation();
    (e.target as HTMLElement).classList.remove('over');
    const draggedIndex = parseInt(e.dataTransfer.getData('index'));
    if (draggedIndex !== index) {
      const newUserSequence = [...localUserSequence];
      newUserSequence.splice(index, 0, newUserSequence.splice(draggedIndex, 1)[0]);
      setLocalUserSequence(newUserSequence);

      const sequenceIsCorrect = JSON.stringify(newUserSequence) === JSON.stringify(correctSequence);
      onUserSequenceChange(newUserSequence, sequenceIsCorrect);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).classList.remove('over');
    (e.target as HTMLElement).style.opacity = '1';
    setDragSrc(null);
  };

  return (
    <div className="Questions">
      <h2>{question}</h2>
      <hr className="question-divider" />
      <ul style={{ listStyle: "none" }}>
        {correctSequence.map((answer: string, index: number) => (
          <li
            key={index}
            draggable={!isDisabled}
            onDragStart={(e) => handleDragStart(e, index)}
            onDrop={(e) => handleDrop(e, index)}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragEnd={handleDragEnd}
          >
            {localUserSequence[index]}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Level3Questions = ({ 
  assessment_questions, 
  subjectId, 
  chapterId, 
  topicId,
  topicName 
}: Level3QuestionsProps) => {
  const questions = assessment_questions;
  const router = useRouter();
  
  const initialUserSequences = questions.map((question) => shuffle([...question.correctSequence]));
  const [showCustomPopup, setShowCustomPopup] = useState(false);
  
  const [userSequences, setUserSequences] = useState(() => {
    const storedSequences = window.localStorage.getItem("level3_userSequences");
    return storedSequences ? JSON.parse(storedSequences) : initialUserSequences;
  });

  const [results, setResults] = useState(() => {
    const storedResults = window.localStorage.getItem("level3_results");
    return storedResults ? JSON.parse(storedResults) : Array(questions.length).fill(null);
  });

  const [attempts, setAttempts] = useState(() => {
    const storedAttempts = window.localStorage.getItem("level3_attempts");
    return storedAttempts ? JSON.parse(storedAttempts) : Array(questions.length).fill(0);
  });

  const [elapsedTime, setElapsedTime] = useState(() => {
    const storedTime = window.localStorage.getItem("level3_elapsedTime");
    return storedTime ? JSON.parse(storedTime) : 0;
  });

  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);

  const [totalSubmissions, setTotalSubmissions] = useState(() => {
    const storedSubmissions = window.localStorage.getItem("level3_totalSubmissions");
    return storedSubmissions ? JSON.parse(storedSubmissions) : 0;
  });

  useEffect(() => {
    window.localStorage.setItem("level3_userSequences", JSON.stringify(userSequences));
    window.localStorage.setItem("level3_results", JSON.stringify(results));
    window.localStorage.setItem("level3_attempts", JSON.stringify(attempts));
    window.localStorage.setItem("level3_elapsedTime", JSON.stringify(elapsedTime));
    window.localStorage.setItem("level3_totalSubmissions", JSON.stringify(totalSubmissions));
  }, [userSequences, results, attempts, elapsedTime, totalSubmissions]);

  useEffect(() => {
    if (!isQuizSubmitted) {
      const timerInterval = setInterval(() => {
        setElapsedTime((prevTime: number) => prevTime + 1);
      }, 1000);

      return () => {
        clearInterval(timerInterval);
      };
    }
  }, [isQuizSubmitted]);

  const handleUserSequenceChange = (index: number, newUserSequence: string[]) => {
    const newUserSequences = [...userSequences];
    newUserSequences[index] = newUserSequence;
    setUserSequences(newUserSequences);
  };

  const handleSubmitAll = async () => {
    let allCorrect = true;
    const newAttempts = [...attempts];
    const newResults = [...results];

    questions.forEach((question, index) => {
      const isCorrect = JSON.stringify(userSequences[index]) === JSON.stringify(question.correctSequence);
      if (!isCorrect) {
        newAttempts[index] += 1;
      } else if (results[index] === null) {
        newResults[index] = true;
      }
      if (!isCorrect) allCorrect = false;
    });

    setAttempts(newAttempts);
    setResults(newResults);

    if (allCorrect) {
      setIsQuizSubmitted(true);
      // Mark Level 3 as completed for this topic
      localStorage.setItem(`${topicId}_level3_completed`, "true");
      clearLocalStorageData();
    }

    setTotalSubmissions((prev: number) => prev + 1);
  };

  const goBack = () => {
    setShowCustomPopup(true);
  };

  const handleConfirmPopup = () => {
    clearLocalStorageData();
    localStorage.removeItem("level3_userSequences");
    localStorage.removeItem("level3_results");
    localStorage.removeItem("level3_totalSubmissions");
    localStorage.removeItem("level3_elapsedTime");
    localStorage.removeItem("level3_attempts");
    router.push(`/user-panel/academics/${subjectId}/${chapterId}/${topicId}/syllabus`);
  };

  const handleCancelPopup = () => {
    setShowCustomPopup(false);
  };

  return (
    <div>
      <ObjectDetection />
      <div className="StickyHeader">
        <div className="VisdomWavesLogo">
          <img src="/images/logo.png" alt="Visdom Waves Logo" />
        </div>
        {!isQuizSubmitted && (
          <div className="Assessment_Header">
            <div className="GoBackButton" onClick={goBack}>
              <i className="bi bi-arrow-left-circle" style={{ fontSize: "1.5rem" }}></i>
              Go Back
            </div>
            <div className="Assessment_Titles">
              <div className="AssessmentTitle">{topicName}</div>
              <div className="LevelTitle">Level 3</div>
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
        {!isQuizSubmitted ? (
          <div className="QuestionsContainer">
            <div className="mb-4 text-center text-blue-600">
              <p>Drag and drop the options to arrange them in the correct sequence</p>
            </div>
            {questions.map((question, index) => (
              <QuestionComponent
                key={question.id}
                question={question.question}
                correctSequence={question.correctSequence}
                userSequence={userSequences[index]}
                onUserSequenceChange={(newSequence: string[]) => handleUserSequenceChange(index, newSequence)}
                isDisabled={false}
              />
            ))}
            <div className="ButtonArea">
              <button onClick={handleSubmitAll} className="SubmitButton">
                Submit All
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-green-600 mb-4">Congratulations!</h2>
            <p className="text-lg mb-4">You have completed Level 3 successfully!</p>
            <p className="text-gray-600 mb-2">Grade: {getGrade(totalSubmissions)}</p>
            <p className="text-gray-600 mb-2">Time taken: {formatDuration(elapsedTime)}</p>
            <p className="text-gray-600 mb-6">Attempts: {totalSubmissions}</p>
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
};

export default Level3Questions;
