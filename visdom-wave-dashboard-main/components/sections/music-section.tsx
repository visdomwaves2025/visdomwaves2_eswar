"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Music, Piano, ArrowLeft, Play, BookOpen, Lightbulb, Users, Trophy } from "lucide-react"
import Link from "next/link"

export function MusicSection() {
  const musicTopics = [
    {
      id: "theory",
      title: "Music Theory",
      description: "Learn notes, scales, chords, and musical structure",
      icon: Music,
      color: "from-blue-500 to-purple-600",
      lessons: 15,
      duration: "3 hours"
    },
    {
      id: "piano",
      title: "Piano Basics",
      description: "Start your journey with piano fundamentals",
      icon: Piano,
      color: "from-purple-500 to-pink-600",
      lessons: 12,
      duration: "2.5 hours"
    },
    {
      id: "vocals",
      title: "Vocal Training",
      description: "Develop your singing voice and technique",
      icon: Music,
      color: "from-pink-500 to-rose-600",
      lessons: 10,
      duration: "2 hours"
    },
    {
      id: "composition",
      title: "Music Composition",
      description: "Create your own melodies and songs",
      icon: Piano,
      color: "from-green-500 to-teal-600",
      lessons: 18,
      duration: "4 hours"
    }
  ]

  const features = [
    { icon: Play, title: "Audio Lessons", desc: "Listen and learn with audio examples" },
    { icon: BookOpen, title: "Sheet Music", desc: "Read and understand musical notation" },
    { icon: Lightbulb, title: "Practice Exercises", desc: "Interactive musical exercises" },
    { icon: Users, title: "Music Groups", desc: "Collaborate with other musicians" },
    { icon: Trophy, title: "Performances", desc: "Showcase your musical talents" }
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
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
          <Music className="h-7 w-7 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Music</h1>
          <p className="text-gray-600">Melodies, rhythm, and instruments</p>
        </div>
      </div>

      {/* Features Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {features.map((feature, index) => (
          <Card key={index} className="text-center p-4">
            <feature.icon className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <h3 className="font-semibold text-sm">{feature.title}</h3>
            <p className="text-xs text-gray-600 mt-1">{feature.desc}</p>
          </Card>
        ))}
      </div>

      {/* Course Topics */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Course Topics</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {musicTopics.map((topic) => {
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
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-blue-600" />
            Getting Started with Music
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-4">
            Embark on your musical journey with our comprehensive music course. Learn theory, 
            practice instruments, and express yourself through the universal language of music.
          </p>
          <div className="flex gap-3">
            <Button className="bg-blue-600 hover:bg-blue-700">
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
