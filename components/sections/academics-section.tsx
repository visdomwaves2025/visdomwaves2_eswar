"use client"

import { useState, useEffect } from "react"
import { useRightSidebar } from "@/components/ui/right-sidebar"
import { TopicSidebar } from "@/components/sections/topic-sidebar"
import { useRouter } from "next/navigation"
import {
  ChevronDown,
  ChevronRight,
  BookOpen,
  FileText,
  Video,
  Download,
  Brain,
  Target,
  History,
  Lightbulb,
  Play,
  Zap,
  FileQuestion,
  HelpCircle,
  Gamepad,
  CuboidIcon as Cube,
  ClipboardList,
  FlaskConical,
  Monitor,
  Glasses,
  Users,
  Calculator,
  Languages,
  Globe,
  Square,
  Landmark,
  CheckCircle,
  Clock,
  Circle,
  TrendingUp,
  Award,
  Star,
  MoreHorizontal,
  ClipboardCheck,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { academicsData } from "@/data/academics-data"

const subjectIcons = {
  Calculator,
  BookOpen,
  Languages,
  Globe,
}

// Map subject ids to SVG paths in public/sidebar-icons/
const subjectIconSrc: Record<string, string> = {
  "maths": "/sidebar-icons/mathematics.svg",
  "english": "/sidebar-icons/english.svg",
  "hindi": "/sidebar-icons/hindi.svg",
  "social-science": "/sidebar-icons/social-science.svg",
}

const chapterIcons = {
  FileText,
  BookOpen,
  Square,
  Landmark,
}

const topicContentIcons = {
  syllabus: FileText,
  roadMap: Target,
  conceptOverview: Brain,
  preRequisites: BookOpen,
  finalOutcomes: Target,
  terminology: BookOpen,
  definitions: FileText,
  history: History,
  evolution: Zap,
  importance: Lightbulb,
  lecture: Video,
  applications: Lightbulb,
  featureEnhancements: Zap,
  practiceExercises: ClipboardList,
  previousQuestionPapers: FileQuestion,
  questionGenerator: Brain,
  doubtsClrification: HelpCircle,
  learningThroughGaming: Gamepad,
  animation2D3D: Cube,
  assignment: ClipboardList,
  experiments: FlaskConical,
  simulation: Monitor,
  vrAr: Glasses,
  activities: Users,
  pdf: Download,
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle className="h-3 w-3 text-green-600" />
    case "in-progress":
      return <Clock className="h-3 w-3 text-blue-600" />
    case "not-started":
      return <Circle className="h-3 w-3 text-gray-400" />
    default:
      return <Circle className="h-3 w-3 text-gray-400" />
  }
}

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Beginner":
      return "bg-green-100 text-green-700"
    case "Intermediate":
      return "bg-yellow-100 text-yellow-700"
    case "Advanced":
      return "bg-red-100 text-red-700"
    default:
      return "bg-gray-100 text-gray-700"
  }
}

const getSubjectColor = (color: string) => {
  switch (color) {
    case "blue":
      return "bg-blue-500"
    case "green":
      return "bg-green-500"
    case "orange":
      return "bg-orange-500"
    case "purple":
      return "bg-purple-500"
    default:
      return "bg-gray-500"
  }
}

export function AcademicsSection() {
  const [openSubject, setOpenSubject] = useState<string | null>(null)
  const [openChapters, setOpenChapters] = useState<Record<string, string | null>>({})
  const [selectedTopic, setSelectedTopic] = useState<any>(null)
  const [selectedSubject, setSelectedSubject] = useState<any>(null)
  const [selectedChapter, setSelectedChapter] = useState<any>(null)
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({})
  const { setSidebar, clearSidebar } = useRightSidebar()

  useEffect(() => {
    if (selectedTopic && selectedSubject && selectedChapter) {
      setSidebar(
        <TopicSidebar subjectId={selectedSubject.id} chapterId={selectedChapter.id} topicId={selectedTopic.id} />
      )
    } else {
      clearSidebar()
    }
  }, [selectedTopic, selectedSubject, selectedChapter])

  const router = useRouter()

  const handleSectionClick = (sectionKey: string) => {
    if (selectedSubject && selectedChapter && selectedTopic) {
      router.push(`/academics/${selectedSubject.id}/${selectedChapter.id}/${selectedTopic.id}/${sectionKey}`)
    }
  }

  const toggleSubject = (subjectId: string) => {
    setOpenSubject(prev => prev === subjectId ? null : subjectId)
  }

  const toggleChapter = (subjectId: string, chapterId: string) => {
    setOpenChapters((prev) => ({
      ...prev,
      [subjectId]: prev[subjectId] === chapterId ? null : chapterId,
    }))
  }

  return (
    <div className="space-y-4">
      {/* Compact Header */}
      {/* <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <BookOpen className="h-4 w-4 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Academics</h1>
            <p className="text-xs text-gray-600">Master your subjects efficiently</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <TrendingUp className="h-3 w-3 text-green-600" />
          <span>65% Overall Progress</span>
        </div>
      </div> */}

      {/* Take Assessment Banner */}
      <Card className="border-2 border-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-lg">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-md">
                <ClipboardCheck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Take Assessment</h2>
                <p className="text-sm text-gray-600">Test your knowledge with our 4-level assessment system</p>
              </div>
            </div>
            <Button
              onClick={() => {
                // Scroll to subjects section
                const firstSubject = academicsData.subjects[0];
                if (firstSubject && firstSubject.chapters[0] && firstSubject.chapters[0].topics[0]) {
                  const topic = firstSubject.chapters[0].topics[0];
                  router.push(`/user-panel/academics/${firstSubject.id}/${firstSubject.chapters[0].id}/${topic.id}/assessment`);
                }
              }}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md"
            >
              <ClipboardCheck className="h-4 w-4 mr-2" />
              Start Assessment
            </Button>
          </div>
          <Separator className="my-3" />
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-green-700">1</span>
                </div>
                <span className="text-xs font-semibold text-gray-700">Level 1</span>
              </div>
              <p className="text-[10px] text-gray-500">Single Choice MCQs</p>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-blue-700">2</span>
                </div>
                <span className="text-xs font-semibold text-gray-700">Level 2</span>
              </div>
              <p className="text-[10px] text-gray-500">2-Answer Choice</p>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-purple-700">3</span>
                </div>
                <span className="text-xs font-semibold text-gray-700">Level 3</span>
              </div>
              <p className="text-[10px] text-gray-500">Sequence Ordering</p>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-orange-700">4</span>
                </div>
                <span className="text-xs font-semibold text-gray-700">Level 4</span>
              </div>
              <p className="text-[10px] text-gray-500">Multi-Answer Choice</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className={`grid ${selectedTopic ? "lg:grid-cols-4" : "lg:grid-cols-1"} gap-4`}>
        {/* Full Width Subjects */}
        <div className={`${selectedTopic ? "lg:col-span-3" : "lg:col-span-1"}`}>
          <div className="space-y-3">
            {academicsData.subjects.map((subject) => {
              const SubjectIcon = subjectIcons[subject.icon as keyof typeof subjectIcons] || BookOpen
              const subjectColorClass = getSubjectColor(subject.color)
              
              return (
                <Card key={subject.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 px-0 py-0">
                  <Collapsible open={openSubject === subject.id} onOpenChange={() => toggleSubject(subject.id)}>
                    <CollapsibleTrigger asChild>
                      <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors p-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${subjectColorClass}`}>
                              {subjectIconSrc[subject.id] ? (
                                <img src={subjectIconSrc[subject.id]} alt={subject.name} className="h-4 w-4" />
                              ) : (
                                <SubjectIcon className="h-4 w-4 text-white" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <CardTitle className="text-base font-semibold text-gray-900 truncate">{subject.name}</CardTitle>
                              <p className="text-xs text-gray-600 mt-0.5 line-clamp-1">{subject.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="text-right">
                              <div className="text-xs font-medium text-gray-900">{subject.progress}%</div>
                              <div className="text-xs text-gray-500">{subject.completedTopics}/{subject.totalTopics}</div>
                            </div>
                            {openSubject === subject.id ? (
                              <ChevronDown className="h-4 w-4 text-gray-500" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-gray-500" />
                            )}
                          </div>
                        </div>
                        <div className="mt-2">
                          <Progress value={subject.progress || 0} className="h-1" />
                        </div>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent className="pt-0 px-3 pb-3">
                        <div className="space-y-2">
                          {subject.chapters.map((chapter) => {
                            const ChapterIcon = chapterIcons[chapter.icon as keyof typeof chapterIcons] || FileText
                            
                            return (
                              <div key={chapter.id} className="border border-gray-100 rounded-lg bg-gray-50">
                                <Collapsible
                                  open={openChapters[subject.id] === chapter.id}
                                  onOpenChange={() => toggleChapter(subject.id, chapter.id)}
                                >
                                  <CollapsibleTrigger asChild>
                                    <div className="cursor-pointer hover:bg-gray-100 transition-colors p-2">
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <div className="w-5 h-5 bg-gray-100 rounded flex items-center justify-center">
                                            <ChapterIcon className="h-3 w-3 text-gray-600" />
                                          </div>
                                          <div>
                                            <h3 className="text-sm font-medium text-gray-900">{chapter.name}</h3>
                                            <p className="text-xs text-gray-600">{chapter.description}</p>
                                          </div>
                                        </div>
                                        {openChapters[subject.id] === chapter.id ? (
                                          <ChevronDown className="h-3 w-3 text-gray-500" />
                                        ) : (
                                          <ChevronRight className="h-3 w-3 text-gray-500" />
                                        )}
                                      </div>
                                    </div>
                                  </CollapsibleTrigger>
                                  <CollapsibleContent>
                                    <div className="px-2 pb-2">
                                      <div className="space-y-1 border-l-2 border-blue-100 ml-3 pl-3">
                                        {chapter.topics.map((topic) => (
                                          <div
                                            key={topic.id}
                                            className={`p-1.5 rounded-md transition-all duration-150 hover:bg-blue-50 flex items-center gap-2 ml-2 ${
                                              selectedTopic?.id === topic.id
                                                ? "bg-blue-50 border border-blue-200"
                                                : "border border-transparent"
                                            }`}
                                          >
                                            {getStatusIcon(topic.status)}
                                            <div 
                                              className="flex-1 min-w-0 cursor-pointer"
                                              onClick={() => {
                                                router.push(`/user-panel/academics/${subject.id}/${chapter.id}/${topic.id}/syllabus`)
                                              }}
                                            >
                                              <h4 className="text-xs font-medium text-gray-900 truncate">{topic.name}</h4>
                                              <div className="flex items-center gap-2 mt-0.5">
                                                <Badge className={`text-[10px] px-1 py-0.5 ${getDifficultyColor(topic.difficulty)}`}>{topic.difficulty}</Badge>
                                                <span className="text-[10px] text-gray-500">{topic.duration}</span>
                                              </div>
                                            </div>
                                            <Button
                                              size="sm"
                                              variant="ghost"
                                              className="h-7 w-7 p-0 hover:bg-blue-100"
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                router.push(`/user-panel/academics/${subject.id}/${chapter.id}/${topic.id}/assessment`)
                                              }}
                                              title="Take Assessment"
                                            >
                                              <ClipboardCheck className="h-3.5 w-3.5 text-blue-600" />
                                            </Button>
                                            {topic.status === "completed" && (
                                              <Award className="h-3 w-3 text-green-600" />
                                            )}
                                            <ChevronRight 
                                              className="h-3 w-3 text-gray-400 cursor-pointer" 
                                              onClick={() => {
                                                router.push(`/user-panel/academics/${subject.id}/${chapter.id}/${topic.id}/syllabus`)
                                              }}
                                            />
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </CollapsibleContent>
                                </Collapsible>
                              </div>
                            )
                          })}
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
