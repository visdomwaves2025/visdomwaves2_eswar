import AssessmentSelection from "@/components/academics/assessments/AssessmentSelection";
import { academicsData } from "@/data/academics-data";
import { notFound } from "next/navigation";

interface Params {
  subject: string;
  chapter: string;
  topic: string;
}

export default async function AssessmentPage({ params }: { params: Promise<Params> }) {
  const { subject, chapter, topic } = await params;

  // Validate path exists
  const subjectData = academicsData.subjects.find((s) => s.id === subject);
  if (!subjectData) return notFound();
  
  const chapterData = subjectData.chapters.find((c: any) => c.id === chapter);
  if (!chapterData) return notFound();
  
  const topicData = chapterData.topics.find((t: any) => t.id === topic);
  if (!topicData) return notFound();

  // Mock completed levels - this should come from your backend/database
  const completedLevels = {
    Level1: false,
    Level2: false,
    Level3: false,
    Level4: false,
  };

  return (
    <div className="h-full w-full">
      <AssessmentSelection
        subjectId={subject}
        chapterId={chapter}
        topicId={topic}
        topicName={topicData.name}
        completedLevels={completedLevels}
      />
    </div>
  );
}
