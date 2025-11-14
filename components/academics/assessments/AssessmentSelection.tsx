"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import InstructionsScreen from "./InstructionsScreen";
import NewLevel1Questions from "./NewLevel1Questions";
import Level2Questions from "./Level2Questions";
import Level3Questions from "./Level3Questions";
import Level4Questions from "./Level4Questions";
import "./assessments.css";

interface AssessmentSelectionProps {
  subjectId: string;
  chapterId: string;
  topicId: string;
  topicName: string;
  completedLevels?: {
    Level1?: boolean;
    Level2?: boolean;
    Level3?: boolean;
    Level4?: boolean;
  };
  assessmentData?: {
    level1: any[];
    level2: any[];
    level3: any[];
    level4: any[];
  } | null;
}

const AssessmentSelection: React.FC<AssessmentSelectionProps> = ({
  subjectId,
  chapterId,
  topicId,
  topicName,
  completedLevels = {},
  assessmentData
}) => {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [showInstructions, setShowInstructions] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const router = useRouter();

  // Use provided assessment data or fallback to mock data
  const level1Questions = assessmentData?.level1 || [];
  const level2Questions = assessmentData?.level2 || [];
  const level3Questions = assessmentData?.level3 || [];
  const level4Questions = assessmentData?.level4 || [];

  const handleLevelClick = (level: string) => {
    setSelectedLevel(level);
    setShowInstructions(true);
  };

  const handleStart = () => {
    setShowInstructions(false);
    setIsStarted(true);
  };

  const handleGoBack = () => {
    router.push(`/user-panel/academics/${subjectId}/${chapterId}/${topicId}/syllabus`);
  };

  if (showInstructions && selectedLevel) {
    return (
      <InstructionsScreen
        level={selectedLevel}
        subjectId={subjectId}
        chapterId={chapterId}
        topicId={topicId}
        topicName={topicName}
        onStart={handleStart}
      />
    );
  }

  if (isStarted && selectedLevel) {
    switch (selectedLevel) {
      case "Level 1":
        return (
          <NewLevel1Questions
            assessment_questions={level1Questions}
            subjectId={subjectId}
            chapterId={chapterId}
            topicId={topicId}
            topicName={topicName}
          />
        );
      case "Level 2":
        return (
          <Level2Questions
            assessment_questions={level2Questions}
            subjectId={subjectId}
            chapterId={chapterId}
            topicId={topicId}
            topicName={topicName}
          />
        );
      case "Level 3":
        return (
          <Level3Questions
            assessment_questions={level3Questions}
            subjectId={subjectId}
            chapterId={chapterId}
            topicId={topicId}
            topicName={topicName}
          />
        );
      case "Level 4":
        return (
          <Level4Questions
            assessment_questions={level4Questions}
            subjectId={subjectId}
            chapterId={chapterId}
            topicId={topicId}
            topicName={topicName}
          />
        );
      default:
        return null;
    }
  }

  return (
    <div className="ExamScreen">
      <div className="LevelScreen__StickyNavbar">
        <div className="VisdomWavesLogo">
          <img src="/images/logo.png" alt="Visdom Waves Logo" />
        </div>
        <div className="LevelScreen__StickyNavbar__profile">
          {/* Profile image placeholder */}
        </div>
      </div>
      <section className="mainscreen">
        <article className="mainscreen__container">
          <div className="mainscreen__container__Assessment_Header1">
            <div className="GoBackButton">
              <div onClick={handleGoBack} style={{ cursor: "pointer" }}>
                <i className="bi bi-arrow-left-circle" style={{ fontSize: "1.5rem" }}></i>{" "}
                Go Back
              </div>
            </div>
          </div>
          <article className="mainscreen__insidescreen">
            <article className="mainscreen__insidescreen__text">
              <div className="mainscreen__insidescreen__text__heading">
                <h1>Online Assessment</h1>
              </div>
              <div className="mainscreen__insidescreen__text__paragraph">
                <p>
                  This online assessment program offers students the opportunity
                  to enhance their knowledge and skills on a specific topic
                  through a four-level examination process. These iterative
                  exams provide a structured learning experience, starting with
                  foundational concepts and moving deeper into the topic. This
                  approach helps students develop a strong command of the topic
                  and promotes continuous improvement in their knowledge and
                  abilities.
                </p>
              </div>
              <div className="mainscreen__insidescreen__text__buttons">
                <button 
                  className="mainscreen__insidescreen__text__buttons__btn"
                  onClick={() => handleLevelClick("Level 1")}
                  style={{
                    background: completedLevels.Level1 ? "#73f038e8" : "#ded9f7"
                  }}
                >
                  Level 1
                </button>
                <button
                  className="mainscreen__insidescreen__text__buttons__btn"
                  onClick={() => handleLevelClick("Level 2")}
                  style={{
                    background: completedLevels.Level2 ? "#73f038e8" : "#ded9f7",
                    pointerEvents: !completedLevels.Level1 ? "none" : "auto",
                  }}
                  disabled={!completedLevels.Level1}
                >
                  Level 2
                  {!completedLevels.Level1 && (
                    <img src="/images/lock.png" alt="Locked" />
                  )}
                </button>
                <button
                  className="mainscreen__insidescreen__text__buttons__btn"
                  onClick={() => handleLevelClick("Level 3")}
                  style={{
                    background: completedLevels.Level3 ? "#73f038e8" : "#ded9f7",
                    pointerEvents: !completedLevels.Level2 ? "none" : "auto",
                  }}
                  disabled={!completedLevels.Level2}
                >
                  Level 3
                  {!completedLevels.Level2 && (
                    <img src="/images/lock.png" alt="Locked" />
                  )}
                </button>
                <button
                  className="mainscreen__insidescreen__text__buttons__btn"
                  onClick={() => handleLevelClick("Level 4")}
                  style={{
                    background: completedLevels.Level4 ? "#73f038e8" : "#ded9f7",
                    pointerEvents: !completedLevels.Level3 ? "none" : "auto",
                  }}
                  disabled={!completedLevels.Level3}
                >
                  Level 4
                  {!completedLevels.Level3 && (
                    <img src="/images/lock.png" alt="Locked" />
                  )}
                </button>
              </div>
            </article>
            <article className="mainscreen__insidescreen__image">
              <img src="/images/assessment.svg" alt="Assessment" />
            </article>
          </article>
        </article>
      </section>
    </div>
  );
};

export default AssessmentSelection;
