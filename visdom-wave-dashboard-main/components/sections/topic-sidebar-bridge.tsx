"use client";
import { useEffect } from "react";
import { useRightSidebar } from "@/components/ui/right-sidebar";
import { TopicSidebar } from "@/components/sections/topic-sidebar";

interface Props {
  subject: string;
  chapter: string;
  topic: string;
}

export function TopicSidebarBridge({ subject, chapter, topic }: Props) {
  const { setSidebar, clearSidebar } = useRightSidebar();

  useEffect(() => {
    if (subject && chapter && topic) {
      setSidebar(<TopicSidebar subjectId={subject} chapterId={chapter} topicId={topic} />);
    }
    return () => clearSidebar();
  }, [subject, chapter, topic]);

  return null; // renders nothing visually
}
