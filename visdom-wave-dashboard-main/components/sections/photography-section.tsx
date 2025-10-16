"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera, Aperture, ArrowLeft, Play, BookOpen, Lightbulb, Users, Trophy } from "lucide-react"
import Link from "next/link"

export function PhotographySection() {
  const photographyTopics = [
    {
      id: "basics",
      title: "Photography Fundamentals",
      description: "Camera settings, composition, and basic techniques",
      icon: Camera,
      color: "from-indigo-500 to-blue-600",
      lessons: 10,
      duration: "2 hours"
    },
    {
      id: "portrait",
      title: "Portrait Photography",
      description: "Capture stunning portraits with proper lighting",
      icon: Aperture,
      color: "from-purple-500 to-pink-600",
      lessons: 8,
      duration: "1.5 hours"
    },
    {
      id: "landscape",
      title: "Landscape Photography",
      description: "Master outdoor and nature photography",
      icon: Camera,
      color: "from-green-500 to-teal-600",
      lessons: 12,
      duration: "2.5 hours"
    },
    {
      id: "editing",
      title: "Photo Editing",
      description: "Post-processing and digital enhancement techniques",
      icon: Aperture,
      color: "from-orange-500 to-red-600",
      lessons: 15,
      duration: "3 hours"
    }
  ]

  const features = [
    { icon: Play, title: "Video Tutorials", desc: "Professional photography demonstrations" },
    { icon: BookOpen, title: "Technical Guide", desc: "Camera settings and equipment guides" },
    { icon: Lightbulb, title: "Photo Projects", desc: "Practical shooting assignments" },
    { icon: Users, title: "Photo Community", desc: "Share and critique photographs" },
    { icon: Trophy, title: "Photo Contests", desc: "Participate in photography challenges" }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/user-panel/fine-arts">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Fine Arts
          </Button>
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
          <Camera className="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Photography</h1>
          <p className="text-gray-600">Frames, light, and perspectives</p>
        </div>
      </div>

      {/* Features Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {features.map((feature, index) => (
          <Card key={index} className="text-center p-4">
            <feature.icon className="h-8 w-8 mx-auto mb-2 text-indigo-600" />
            <h3 className="font-semibold text-sm">{feature.title}</h3>
            <p className="text-xs text-gray-600 mt-1">{feature.desc}</p>
          </Card>
        ))}
      </div>

      {/* Course Topics */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Course Topics</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {photographyTopics.map((topic) => {
            const IconComponent = topic.icon
            return (
              <Card key={topic.id} className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{topic.title}</CardTitle>
                      <div className="flex gap-4 text-sm text-gray-500 mt-1">
                        <span>{topic.lessons} lessons</span>
                        <span>{topic.duration}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-600 mb-4">{topic.description}</p>
                  <Button className="w-full" variant="outline">
                    Start Learning
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Getting Started */}
      <Card className="bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-indigo-600" />
            Getting Started with Photography
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            Discover the art of photography through our comprehensive course. Learn camera techniques, 
            composition rules, and develop your unique photographic vision.
          </p>
          <div className="flex gap-3">
            <Button className="bg-indigo-600 hover:bg-indigo-700">
              Start First Lesson
            </Button>
            <Button variant="outline">
              View Curriculum
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
