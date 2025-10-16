import { ContentPlaceholder } from "@/components/placeholders/content-placeholder";
import { TopicSidebarBridge } from "@/components/sections/topic-sidebar-bridge";
import { MainLayout } from "@/components/layout/main-layout";
import { academicsData } from "@/data/academics-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// Generate static params for all possible combinations
export async function generateStaticParams() {
  const params: { subject: string; chapter: string; topic: string; section: string }[] = [];
  
  academicsData.subjects.forEach((subject: any) => {
    subject.chapters.forEach((chapter: any) => {
      chapter.topics.forEach((topic: any) => {
        // Get all sections from the topic content
        const sections = Object.keys(topic.content);
        sections.forEach((section: string) => {
          params.push({
            subject: subject.id,
            chapter: chapter.id,
            topic: topic.id,
            section: section
          });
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
  section: string;
}

export default async function UserPanelSectionPage({ params }: { params: Promise<Params> }) {
  const { subject, chapter, topic, section } = await params;

  // Validate path exists for deep linking
  const subjectData = academicsData.subjects.find((s) => s.id === subject);
  if (!subjectData) return notFound();
  const chapterData = subjectData.chapters.find((c: any) => c.id === chapter);
  if (!chapterData) return notFound();
  const topicData = chapterData.topics.find((t: any) => t.id === topic);
  if (!topicData) return notFound();

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const sectionExists = Object.keys(topicData.content).includes(section);
  if (!sectionExists) return notFound();

  // Get the actual content for this section
  const sectionContent = topicData.content[section as keyof typeof topicData.content];

  return (
    <MainLayout>
      <TopicSidebarBridge subject={subject} chapter={chapter} topic={topic} />
      <div className="h-full w-full">
        {/* Left-aligned Go Back button */}
        <div className="w-full flex justify-start mb-4">
          <Link
            href="/user-panel/academics"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 shadow hover:from-blue-500 hover:to-indigo-500 transition-colors text-sm md:text-base"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go back</span>
          </Link>
        </div>
        <ContentPlaceholder section={section} content={sectionContent} />
      </div>
    </MainLayout>
  );
}
