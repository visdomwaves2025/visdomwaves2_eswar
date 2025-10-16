"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight, Sparkles, Clock, CheckCircle, XCircle, Target, Ear, Brain, Eye } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { specialSkillsData } from "@/data/special-skills-data"

export function SpecialSkillsSection() {
  const [openSkills, setOpenSkills] = useState<string[]>([])

  const toggleSkill = (skillId: string) => {
    setOpenSkills((prev) => (prev.includes(skillId) ? prev.filter((id) => id !== skillId) : [...prev, skillId]))
  }

  const getPerformanceColor = (performance: number) => {
    if (performance >= 80) return "text-green-600"
    if (performance >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getPerformanceLabel = (performance: number) => {
    if (performance >= 80) return "Excellent"
    if (performance >= 60) return "Good"
    if (performance > 0) return "Needs Improvement"
    return "Not Attempted"
  }

  // Get icon for each skill
  const getSkillIcon = (skillId: string) => {
    const icons: Record<string, any> = {
      "listening": Ear,
      "memory": Brain,
      "observation": Eye,
    }
    return icons[skillId] || Sparkles
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
          <Sparkles className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold">Special Skills</h1>
      </div>

      <div className="space-y-3">
        {specialSkillsData.skills.map((skill) => (
          <Card key={skill.id} className="border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 px-0 py-0">
            <Collapsible open={openSkills.includes(skill.id)} onOpenChange={() => toggleSkill(skill.id)}>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors p-3">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 bg-gradient-to-br from-yellow-100 to-amber-100 rounded-lg flex items-center justify-center shadow-sm">
                        {(() => {
                          const SkillIcon = getSkillIcon(skill.id)
                          return <SkillIcon className="h-4 w-4 text-yellow-700" />
                        })()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-gray-900 truncate">{skill.name}</h3>
                        <p className="text-xs text-gray-600 mt-0.5 line-clamp-1">{skill.description}</p>
                      </div>
                    </div>
                    {openSkills.includes(skill.id) ? (
                      <ChevronDown className="h-4 w-4 text-gray-500" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-gray-500" />
                    )}
                  </CardTitle>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="pt-0 px-3 pb-3">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {skill.levels.map((level) => (
                      <Card key={level.level} className="border-l-4 border-l-yellow-500 border border-gray-200 shadow-sm">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-sm">{level.name}</CardTitle>
                            <Badge variant={level.userScore > 0 ? "default" : "secondary"}>Level {level.level}</Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {/* Score Display */}
                          <div className="text-center">
                            <div className="text-xl font-bold mb-1">
                              <span className={getPerformanceColor(level.performance)}>{level.userScore}</span>
                              <span className="text-gray-400">/{level.totalScore}</span>
                            </div>
                            <Progress value={level.performance} className="mb-1" />
                            <p className={`text-xs font-medium ${getPerformanceColor(level.performance)}`}>{getPerformanceLabel(level.performance)}</p>
                          </div>
                          {/* Stats */}
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span>Correct: {level.correct}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <XCircle className="h-4 w-4 text-red-500" />
                              <span>Wrong: {level.wrong}</span>
                            </div>
                            <div className="flex items-center gap-2 col-span-2">
                              <Clock className="h-4 w-4 text-blue-500" />
                              <span>Time: {level.timeTaken}</span>
                            </div>
                          </div>
                          {/* Performance Chart Placeholder */}
                          <div className="bg-gray-50 rounded-lg p-3 text-center">
                            <Target className="h-7 w-7 text-gray-400 mx-auto mb-1" />
                            <p className="text-xs text-gray-600">Performance Chart</p>
                            <div className="mt-1 w-12 h-12 mx-auto bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                              <span className="text-white font-bold text-xs">{level.performance}%</span>
                            </div>
                          </div>
                          {/* Action Button */}
                          <Button className="w-full text-xs py-1" variant={level.userScore > 0 ? "outline" : "default"}>
                            {level.userScore > 0 ? "Retake Assessment" : "Start Assessment"}
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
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
