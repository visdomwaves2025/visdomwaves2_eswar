"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Footprints, Music, ArrowLeft, Play, BookOpen, Lightbulb, Users, Trophy } from "lucide-react"
import Link from "next/link"

export function DanceSection() {
  const danceTopics = [
    {
      id: "classical",
      title: "Classical Dance",
      description: "Traditional dance forms and techniques",
      icon: Footprints,
      color: "from-pink-500 to-rose-600",
      lessons: 12,
      duration: "2.5 hours"
    },
    {
      id: "contemporary",
      title: "Contemporary Dance",
      description: "Modern dance styles and expression",
      icon: Music,
      color: "from-purple-500 to-pink-600",
      lessons: 10,
      duration: "2 hours"
    },
    {
      id: "folk",
      title: "Folk Dance",
      description: "Cultural and traditional folk dances",
      icon: Footprints,
      color: "from-orange-500 to-red-600",
      lessons: 8,
      duration: "1.5 hours"
    },
    {
      id: "choreography",
      title: "Choreography",
      description: "Create and design your own dance routines",
      icon: Music,
      color: "from-indigo-500 to-purple-600",
      lessons: 15,
      duration: "3 hours"
    }
  ]

  const features = [
    { icon: Play, title: "Video Tutorials", desc: "Step-by-step dance instruction" },
    { icon: BookOpen, title: "Dance Theory", desc: "History and styles of dance" },
    { icon: Lightbulb, title: "Practice Sessions", desc: "Guided practice routines" },
    { icon: Users, title: "Dance Groups", desc: "Join dance communities" },
    { icon: Trophy, title: "Performances", desc: "Showcase your dance skills" }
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
        <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center shadow-lg">
          <Footprints className="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Dance</h1>
          <p className="text-gray-600">Expression through movement and form</p>
        </div>
      </div>

      {/* Features Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {features.map((feature, index) => (
          <Card key={index} className="text-center p-4">
            <feature.icon className="h-8 w-8 mx-auto mb-2 text-pink-600" />
            <h3 className="font-semibold text-sm">{feature.title}</h3>
            <p className="text-xs text-gray-600 mt-1">{feature.desc}</p>
          </Card>
        ))}
      </div>

      {/* Course Topics */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Course Topics</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {danceTopics.map((topic) => {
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
      <Card className="bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-pink-600" />
            Getting Started with Dance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            Express yourself through the art of dance. Learn various dance forms, improve your rhythm, 
            and discover the joy of movement and artistic expression.
          </p>
          <div className="flex gap-3">
            <Button className="bg-pink-600 hover:bg-pink-700">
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
