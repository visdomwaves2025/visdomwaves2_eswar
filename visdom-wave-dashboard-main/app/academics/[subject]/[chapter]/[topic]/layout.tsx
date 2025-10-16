import { MainLayout } from "@/components/layout/main-layout";
import { notFound } from "next/navigation";
import { academicsData } from "@/data/academics-data";
import { PropsWithChildren } from "react";

// Generate static params for all possible combinations
export async function generateStaticParams() {
  const params: { subject: string; chapter: string; topic: string }[] = [];
  
  academicsData.subjects.forEach((subject: any) => {
    subject.chapters.forEach((chapter: any) => {
      chapter.topics.forEach((topic: any) => {
        params.push({
          subject: subject.id,
          chapter: chapter.id,
          topic: topic.id
        });
      });
    });
  });
  
  return params;
}

interface Params {
  subject: string;
  chapter: string;
  topic: string;
}

export default async function TopicLayout({
  children,
  params,
}: PropsWithChildren<{ params: Promise<Params> }>) {
  const { subject: subjectId, chapter: chapterId, topic: topicId } = await params;

  // Validate subject, chapter, topic exist
  const subject = academicsData.subjects.find((s) => s.id === subjectId);
  if (!subject) return notFound();
  const chapter = subject.chapters.find((c: any) => c.id === chapterId);
  if (!chapter) return notFound();
  const topic = chapter.topics.find((t: any) => t.id === topicId);
  if (!topic) return notFound();

  return (
    <MainLayout>
      <div className="h-full">
        {children}
      </div>
    </MainLayout>
  );
}
