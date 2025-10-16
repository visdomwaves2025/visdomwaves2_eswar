"use client"

import { useState, memo } from "react"
import { ChevronDown, ChevronRight, Brain, Play, Clock, User, FileText, Lightbulb, Users, MessageCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { lifeSkillsData } from "@/data/life-skills-data"

function LifeSkillsSectionComponent() {
  const [openCategories, setOpenCategories] = useState<string[]>([])

  const toggleCategory = (categoryId: string) => {
    setOpenCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  // Get icon for each category
  const getCategoryIcon = (categoryId: string) => {
    const icons: Record<string, any> = {
      "emotional-intelligence": Lightbulb,
      "communication": MessageCircle,
      "leadership": Users,
    }
    return icons[categoryId] || Brain
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
          <Brain className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold">Life Skills</h1>
      </div>

      <div className="space-y-3">
        {lifeSkillsData.categories.map((category) => (
          <Card key={category.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 px-0 py-0">
            <Collapsible open={openCategories.includes(category.id)} onOpenChange={() => toggleCategory(category.id)}>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors p-3">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center shadow-sm">
                        {(() => {
                          const CategoryIcon = getCategoryIcon(category.id)
                          return <CategoryIcon className="h-4 w-4 text-green-700" />
                        })()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-gray-900 truncate">{category.name}</h3>
                        <p className="text-xs text-gray-600 mt-0.5 line-clamp-1">{category.description}</p>
                      </div>
                    </div>
                    {openCategories.includes(category.id) ? (
                      <ChevronDown className="h-4 w-4 text-gray-500" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-gray-500" />
                    )}
                  </CardTitle>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="pt-0 px-3 pb-3 space-y-4">
                  {/* Videos Section */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                      <Play className="h-4 w-4" />
                      Expert Videos
                    </h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {category.videos.map((video) => (
                        <Card key={video.id} className="border-l-4 border-l-green-500 border border-gray-200 shadow-sm">
                          <CardContent className="p-3">
                            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative mb-2">
                              {video.videoUrl ? (
                                <video
                                  src={video.videoUrl}
                                  controls
                                  className="w-full h-full object-cover"
                                  poster={video.thumbnail}
                                >
                                  Your browser does not support the video tag.
                                </video>
                              ) : (
                                <>
                                  <img
                                    src={video.thumbnail || "/placeholder.svg"}
                                    alt={video.title}
                                    className="w-full h-full object-cover"
                                  />
                                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                                    <Button size="sm" className="rounded-full">
                                      <Play className="h-4 w-4 mr-1" />
                                      Play
                                    </Button>
                                  </div>
                                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                                    {video.duration}
                                  </div>
                                </>
                              )}
                            </div>
                            <h4 className="font-semibold mb-1 text-sm">{video.title}</h4>
                            <div className="flex items-center gap-2 text-xs text-gray-600">
                              <User className="h-4 w-4" />
                              <span>{video.expert}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-600 mt-1">
                              <Clock className="h-4 w-4" />
                              <span>{video.duration}</span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* PDFs Section */}
                  {category.pdfs && category.pdfs.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                        <FileText className="h-4 w-4" />
                        Study Materials
                      </h4>
                      <div className="space-y-2">
                        {category.pdfs.map((pdf, index) => (
                          <Card key={index} className="border-l-4 border-l-indigo-500 border border-gray-200 shadow-sm">
                            <CardContent className="p-3">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h5 className="font-semibold text-sm">{pdf.title}</h5>
                                  <p className="text-xs text-gray-600">{pdf.pages} pages</p>
                                </div>
                                {pdf.pdfUrl ? (
                                  <Button size="sm" variant="outline" asChild>
                                    <a href={pdf.pdfUrl} download target="_blank" rel="noopener noreferrer">
                                      <FileText className="h-4 w-4 mr-1" />
                                      Download
                                    </a>
                                  </Button>
                                ) : (
                                  <Button size="sm" variant="outline">
                                    <FileText className="h-4 w-4 mr-1" />
                                    Download
                                  </Button>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        ))}
      </div>
    </div>
  )
}

export const LifeSkillsSection = memo(LifeSkillsSectionComponent)
