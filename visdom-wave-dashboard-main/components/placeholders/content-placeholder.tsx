"use client"

import { 
  UploadCloud, 
  Play, 
  Gamepad2, 
  FileText, 
  Download, 
  BookOpen, 
  ListChecks, 
  Target, 
  Lightbulb,
  Map,
  CheckCircle2,
  Compass,
  Brain,
  Bookmark,
  History,
  TrendingUp,
  Sparkles,
  FileEdit,
  HelpCircle,
  Tv,
  ClipboardList,
  FlaskConical,
  Monitor,
  Glasses,
  Activity
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ContentPlaceholderProps {
  section: string;
  content?: any;
}

// Helper function to format section names
function formatSectionName(section: string): string {
  return section
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
}

export function ContentPlaceholder({ section, content }: ContentPlaceholderProps) {
  // Normalize key to lowerCase for comparison
  const key = section.toLowerCase();

  // Check if content exists
  if (!content) {
    return <NoContentPlaceholder section={section} />;
  }

  // Check content type
  const isString = typeof content === "string";
  const isArray = Array.isArray(content);
  const isPDF = isString && (content.endsWith(".pdf") || content.includes(".pdf"));
  const isVideo = isString && (content.endsWith(".mp4") || content.includes(".mp4") || content.includes("youtube.com") || content.includes("youtu.be"));

  // Special sections with custom UI
  if (key === "questiongenerator") {
    return <PDFUploadPlaceholder />;
  }

  if (key === "learningthroughgaming") {
    return (
      <ContentCard title="Learning Through Gaming" icon={<Gamepad2 className="h-6 w-6 text-purple-600" />}>
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed">{content}</p>
        </div>
      </ContentCard>
    );
  }

  // Handle PDF content
  if (isPDF) {
    const pdfSrc = content.includes("#")
      ? content.includes("zoom=")
        ? content
        : `${content}&zoom=page-width`
      : `${content}#zoom=page-width`;

    return (
      <div className="w-full h-full p-4 md:p-6">
        <div className="bg-white rounded-lg shadow-md border border-gray-200 w-full h-full min-h-[80vh] md:min-h-[85vh] xl:min-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between gap-4 p-4 pb-3 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-blue-600" />
              <h3 className="text-lg font-semibold">{formatSectionName(section)}</h3>
            </div>
            <a
              href={content}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          </div>
          <div className="flex-1 bg-gray-100 rounded-b-lg overflow-hidden min-h-[70vh]">
            <iframe
              src={pdfSrc}
              className="w-full h-full min-h-[70vh]"
              title="PDF Viewer"
            />
          </div>
        </div>
      </div>
    );
  }

  // Handle Video content
  if (isVideo) {
    return (
      <div className="flex items-center justify-center min-h-[400px] h-full w-full p-6">
        <div className="w-full max-w-4xl">
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Play className="h-6 w-6 text-blue-600" />
                <h3 className="text-lg font-semibold">{formatSectionName(section)}</h3>
              </div>
              <a
                href={content}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="h-4 w-4" />
                Download Video
              </a>
            </div>
            <div className="aspect-[3/4] bg-gray-100 rounded-lg flex items-center justify-center">
              <iframe
                src={content}
                className="w-full h-full rounded-lg"
                title="PDF Viewer"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Handle Array content (terminology, applications, etc.)
  if (isArray) {
    return (
      <ContentCard 
        title={formatSectionName(section)} 
        icon={<ListChecks className="h-6 w-6 text-indigo-600" />}
      >
        <ul className="space-y-3">
          {content.map((item: any, index: number) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-semibold mt-0.5">
                {index + 1}
              </span>
              <span className="text-gray-700 leading-relaxed flex-1">
                {typeof item === "string" ? item : JSON.stringify(item)}
              </span>
            </li>
          ))}
        </ul>
      </ContentCard>
    );
  }

  // Handle Text content (most sections)
  if (isString) {
    const icon = getSectionIcon(key);
    return (
      <ContentCard title={formatSectionName(section)} icon={icon}>
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">{content}</p>
        </div>
      </ContentCard>
    );
  }

  // Fallback for unknown content types
  return (
    <ContentCard title={formatSectionName(section)} icon={<BookOpen className="h-6 w-6 text-gray-600" />}>
      <pre className="text-sm text-gray-600 whitespace-pre-wrap">
        {JSON.stringify(content, null, 2)}
      </pre>
    </ContentCard>
  );
}

// Helper component for consistent content cards
function ContentCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="h-full w-full p-6">
      <div className="w-full max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
            {icon}
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          </div>
          <div className="text-base">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to get appropriate icon for each section
function getSectionIcon(key: string): React.ReactNode {
  const iconMap: Record<string, React.ReactNode> = {
    syllabus: <BookOpen className="h-6 w-6 text-blue-600" />,
    roadmap: <Map className="h-6 w-6 text-green-600" />,
    conceptoverview: <Brain className="h-6 w-6 text-purple-600" />,
    prerequisites: <CheckCircle2 className="h-6 w-6 text-orange-600" />,
    finaloutcomes: <Target className="h-6 w-6 text-emerald-600" />,
    terminology: <Bookmark className="h-6 w-6 text-indigo-600" />,
    definitions: <FileText className="h-6 w-6 text-cyan-600" />,
    history: <History className="h-6 w-6 text-amber-600" />,
    evolution: <TrendingUp className="h-6 w-6 text-teal-600" />,
    importance: <Sparkles className="h-6 w-6 text-rose-600" />,
    applications: <Compass className="h-6 w-6 text-violet-600" />,
    featureenhancements: <Lightbulb className="h-6 w-6 text-fuchsia-600" />,
    practiceexercises: <ClipboardList className="h-6 w-6 text-lime-600" />,
    previousquestionpapers: <FileEdit className="h-6 w-6 text-sky-600" />,
    doubtsclrification: <HelpCircle className="h-6 w-6 text-pink-600" />,
    lecture: <Tv className="h-6 w-6 text-blue-700" />,
    "animation2d3d": <Play className="h-6 w-6 text-purple-600" />,
    assignment: <FileEdit className="h-6 w-6 text-red-600" />,
    experiments: <FlaskConical className="h-6 w-6 text-green-600" />,
    simulation: <Monitor className="h-6 w-6 text-blue-600" />,
    vrar: <Glasses className="h-6 w-6 text-indigo-600" />,
    activities: <Activity className="h-6 w-6 text-orange-600" />,
  };
  
  return iconMap[key] || <BookOpen className="h-6 w-6 text-gray-600" />;
}

// No content placeholder
function NoContentPlaceholder({ section }: { section: string }) {
  return (
    <div className="flex items-center justify-center min-h-[400px] h-full w-full">
      <div className="border border-dashed border-gray-300 rounded-lg p-10 text-center text-gray-500">
        <BookOpen className="h-8 w-8 mx-auto mb-4" />
        <p className="font-medium">{formatSectionName(section)}</p>
        <p className="text-sm mt-2">No content available yet</p>
      </div>
    </div>
  );
}

function PDFUploadPlaceholder() {
  const [fileName, setFileName] = useState<string | null>(null);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 10 * 1024 * 1024) {
        alert("File size exceeds 10MB");
        return;
      }
      setFileName(file.name);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[400px] h-full w-full">
      <div className="border border-dashed border-gray-300 rounded-lg p-10 text-center text-gray-500 w-full max-w-sm">
        <UploadCloud className="h-8 w-8 mx-auto mb-4" />
        <p className="font-medium mb-4">Select PDF File to Upload (max 10MB)</p>
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="mb-4 w-full text-sm"
        />
        {fileName && <p className="text-xs mb-4 text-gray-600">{fileName}</p>}
        <Button disabled={!fileName}>Generate Questions</Button>
      </div>
    </div>
  );
}
