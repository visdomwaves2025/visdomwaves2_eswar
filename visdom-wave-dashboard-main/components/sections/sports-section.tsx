"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight, Trophy, Play, FileText, Award, MapPin, Dumbbell, Target } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { sportsData } from "@/data/sports-data"

export function SportsSection() {
  const [openSports, setOpenSports] = useState<string[]>([])

  const toggleSport = (sportId: string) => {
    setOpenSports((prev) => (prev.includes(sportId) ? prev.filter((id) => id !== sportId) : [...prev, sportId]))
  }

  // Get icon for each sport
  const getSportIcon = (sportId: string) => {
    const icons: Record<string, any> = {
      "cricket": Target,
      "football": Dumbbell,
    }
    return icons[sportId] || Trophy
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
          <Trophy className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold">Sports</h1>
      </div>

      <div className="space-y-3">
        {sportsData.sports.map((sport) => (
          <Card key={sport.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 px-0 py-0">
            <Collapsible open={openSports.includes(sport.id)} onOpenChange={() => toggleSport(sport.id)}>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors p-3">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg flex items-center justify-center shadow-sm">
                        {(() => {
                          const SportIcon = getSportIcon(sport.id)
                          return <SportIcon className="h-4 w-4 text-orange-700" />
                        })()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-gray-900 truncate">{sport.name}</h3>
                        <p className="text-xs text-gray-600 mt-0.5 line-clamp-1">{sport.description}</p>
                      </div>
                    </div>
                    {openSports.includes(sport.id) ? (
                      <ChevronDown className="h-4 w-4 text-gray-500" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-gray-500" />
                    )}
                  </CardTitle>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="pt-0 px-3 pb-3 space-y-3">
                  {/* Rules Section */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                      <FileText className="h-4 w-4" />
                      Rules
                    </h4>
                    <Card className="border-l-4 border-l-blue-500 border border-gray-200 shadow-sm">
                      <CardContent className="p-3">
                        <p className="text-xs text-gray-700 leading-relaxed">{sport.content.rules}</p>
                      </CardContent>
                    </Card>
                  </div>
                  {/* History Section */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                      <FileText className="h-4 w-4" />
                      History
                    </h4>
                    <Card className="border-l-4 border-l-green-500 border border-gray-200 shadow-sm">
                      <CardContent className="p-3">
                        <p className="text-xs text-gray-700 leading-relaxed">{sport.content.history}</p>
                      </CardContent>
                    </Card>
                  </div>
                  {/* Champions Section */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                      <Award className="h-4 w-4" />
                      Champions
                    </h4>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {sport.content.champions.map((champion, index) => (
                        <Card key={index} className="border-l-4 border-l-yellow-500 border border-gray-200 shadow-sm">
                          <CardContent className="p-3">
                            <h5 className="font-semibold text-sm">{champion.name}</h5>
                            <p className="text-xs text-gray-600">{champion.achievement}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                  {/* Academies Section */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4" />
                      Training Academies
                    </h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {sport.content.academies.map((academy, index) => (
                        <Card key={index} className="border-l-4 border-l-purple-500 border border-gray-200 shadow-sm">
                          <CardContent className="p-3">
                            <div className="flex items-center justify-between">
                              <div>
                                <h5 className="font-semibold text-sm">{academy.name}</h5>
                                <p className="text-xs text-gray-600 flex items-center gap-1">
                                  <MapPin className="h-3 w-3" />
                                  {academy.location}
                                </p>
                              </div>
                              <Button size="sm" variant="outline">
                                Learn More
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                  {/* Videos Section */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                      <Play className="h-4 w-4" />
                      Videos
                    </h4>
                    <div className="grid md:grid-cols-2 gap-3">
                      {sport.content.videos.map((video, index) => (
                        <Card key={index} className="border-l-4 border-l-red-500 border border-gray-200 shadow-sm">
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
                            <h5 className="font-semibold mb-1 text-sm">{video.title}</h5>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                  {/* PDFs Section */}
                  <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                      <FileText className="h-4 w-4" />
                      Study Materials
                    </h4>
                    <div className="space-y-2">
                      {sport.content.pdfs.map((pdf, index) => (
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
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        ))}
      </div>
    </div>
  )
}
