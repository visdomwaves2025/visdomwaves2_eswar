"use client";

import { useEffect, useState } from "react";
import AssessmentSelection from "@/components/academics/assessments/AssessmentSelection";
import { academicsData } from "@/data/academics-data";
import { notFound, useParams } from "next/navigation";
import { 
  linearEquationsLevel1, 
  linearEquationsLevel2, 
  linearEquationsLevel3, 
  linearEquationsLevel4 
} from "@/data/assessments/linear-equations";

export default function AssessmentPage() {
  const params = useParams();
  const subject = params.subject as string;
  const chapter = params.chapter as string;
  const topic = params.topic as string;

  // Validate path exists
  const subjectData = academicsData.subjects.find((s) => s.id === subject);
  if (!subjectData) return notFound();
  
  const chapterData = subjectData.chapters.find((c: any) => c.id === chapter);
  if (!chapterData) return notFound();
  
  const topicData = chapterData.topics.find((t: any) => t.id === topic);
  if (!topicData) return notFound();

  // Load completed levels from localStorage
  const [completedLevels, setCompletedLevels] = useState({
    Level1: false,
    Level2: false,
    Level3: false,
    Level4: false,
  });

  useEffect(() => {
    // Check localStorage for completed levels
    const level1Complete = localStorage.getItem(`${topic}_level1_completed`) === "true";
    const level2Complete = localStorage.getItem(`${topic}_level2_completed`) === "true";
    const level3Complete = localStorage.getItem(`${topic}_level3_completed`) === "true";
    const level4Complete = localStorage.getItem(`${topic}_level4_completed`) === "true";

    setCompletedLevels({
      Level1: level1Complete,
      Level2: level2Complete,
      Level3: level3Complete,
      Level4: level4Complete,
    });
  }, [topic]);

  // Determine which questions to use based on topic
  const assessmentData = topic === "linear-equations" ? {
    level1: linearEquationsLevel1,
    level2: linearEquationsLevel2,
    level3: linearEquationsLevel3,
    level4: linearEquationsLevel4,
  } : null;

  return (
    <div className="h-full w-full">
      <AssessmentSelection
        subjectId={subject}
        chapterId={chapter}
        topicId={topic}
        topicName={topicData.name}
        completedLevels={completedLevels}
        assessmentData={assessmentData}
      />
    </div>
  );
}
