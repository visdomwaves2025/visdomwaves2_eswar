"use client";

import {
  Badge,
} from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { academicsData } from "@/data/academics-data";
import { usePathname, useRouter } from "next/navigation";
import {
  Clock,
  Star,
  ClipboardCheck,
} from "lucide-react";

interface Props {
  subjectId: string;
  chapterId: string;
  topicId: string;
}

// Map topic section keys to SVG filenames under public/topic-icons/
const topicIconSrc: Record<string, string> = {
  syllabus: "syllabus.svg",
  roadMap: "road-map.svg",
  conceptOverview: "concept-overview.svg",
  preRequisites: "pre-requisites.svg",
  finalOutcomes: "final-outcomes.svg",
  terminology: "terminology.svg",
  definitions: "definitions.svg",
  history: "history.svg",
  evolution: "evolution.svg",
  importance: "importance.svg",
  lecture: "lecture.svg",
  applications: "applications.svg",
  featureEnhancements: "feature-enhancement.svg",
  practiceExercises: "practice-exercises.svg",
  previousQuestionPapers: "previous-question-paper.svg",
  questionGenerator: "question-generator.svg",
  doubtsClrification: "doubts-clarification.svg",
  learningThroughGaming: "learning-through-gaming.svg",
  animation2D3D: "2d-3d-animations.svg",
  assignment: "assignment.svg",
  experiments: "experiments.svg",
  simulation: "simulation.svg",
  vrAr: "vr-ar.svg",
  activities: "activities.svg",
  pdf: "pdf.svg",
};

export function TopicSidebar({ subjectId, chapterId, topicId }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const selectedSection = pathname.split("/").pop();

  const subject = academicsData.subjects.find((s) => s.id === subjectId);
  if (!subject) return null;
  const chapter: any = subject.chapters.find((c: any) => c.id === chapterId);
  if (!chapter) return null;
  const topic: any = chapter.topics.find((t: any) => t.id === topicId);
  if (!topic) return null;

  const keys = [
    "syllabus",
    "roadMap",
    "conceptOverview",
    "preRequisites",
    "finalOutcomes",
    "terminology",
    "definitions",
    "history",
    "evolution",
    "importance",
    "lecture",
    "applications",
    "featureEnhancements",
    "practiceExercises",
    "previousQuestionPapers",
    "questionGenerator",
    "doubtsClrification",
    "learningThroughGaming",
    "animation2D3D",
    "assignment",
    "experiments",
    "simulation",
    "vrAr",
    "activities",
    "pdf",
  ];

  const handleClick = (key: string) => {
    router.push(`/user-panel/academics/${subjectId}/${chapterId}/${topicId}/${key}`);
  };

  return (
    <Card className="bg-transparent border-0 shadow-none h-[calc(100vh-120px)] flex flex-col sticky top-4">
      {/* Header */}
      <div className="p-4 mt-4">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary" className="text-[10px] py-0.5 px-1.5">
            {topic.difficulty}
          </Badge>
        </div>
        <h2 className="text-sm font-semibold text-gray-900 mb-1 truncate">
          {topic.name}
        </h2>
        <div className="flex items-center gap-3 text-[10px] text-gray-600">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{topic.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3" />
            <span>4.8/5</span>
          </div>
        </div>
      </div>

      {/* Take Assessment Button */}
      <div className="px-4 pb-2">
        <Button
          onClick={() => router.push(`/user-panel/academics/${subjectId}/${chapterId}/${topicId}/assessment`)}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md"
        >
          <ClipboardCheck className="h-4 w-4 mr-2" />
          Take Assessment
        </Button>
      </div>

      <Separator className="mx-4" />

      {/* Scrollable list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {keys.map((key, idx) => {
          const src = `/topic-icons/${topicIconSrc[key] || "syllabus.svg"}`;
          const label = key
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (str) => str.toUpperCase())
            .replace("2 D", "2D")
            .replace("3 D", "3D");

          return (
            <div key={key} className="group">
              <Button
                variant="ghost"
                className={`w-full justify-start h-auto p-2 hover:bg-gray-50 ${
                  selectedSection === key ? "bg-blue-50" : ""
                }`}
                onClick={() => handleClick(key)}
              >
                <div className="flex items-center gap-2 w-full">
                  <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {/* Using img for SVG from public/topic-icons */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={label} className="h-4 w-4" />
                  </div>
                  <h3 className="font-medium text-gray-900 text-sm flex-1 text-left">
                    {label}
                  </h3>
                </div>
              </Button>
              {idx !== keys.length - 1 && <Separator className="my-2" />}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
