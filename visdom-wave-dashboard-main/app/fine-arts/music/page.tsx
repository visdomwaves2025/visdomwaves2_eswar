"use client"

import { MainLayout } from "@/components/layout/main-layout"
import Link from "next/link"
import { ArrowLeft, Play, User, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { fineArtsData } from "@/data/fine-arts-data"

export default function MusicPage() {
  const musicData = fineArtsData.categories.find((c) => c.id === "music")
  if (!musicData) return null

  return (
    <MainLayout>
      <div className="w-full h-full p-4 overflow-y-auto">
        <div className="mb-4">
          <Link
            href="/user-panel/fine-arts"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 shadow hover:from-blue-500 hover:to-indigo-500 transition-colors text-sm md:text-base"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go back</span>
          </Link>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <img src={musicData.icon} alt="Music" className="h-8 w-8" />
            <h1 className="text-3xl font-bold">{musicData.name}</h1>
          </div>
          <p className="text-gray-600">{musicData.description}</p>

          {/* Video Tutorials */}
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Play className="h-5 w-5" />
              Video Tutorials
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {musicData.content.tutorials.map((tutorial) => (
                <Card key={tutorial.id} className="border-l-4 border-l-pink-500 border border-gray-200 shadow-sm">
                  <CardContent className="p-4">
                    <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative mb-3">
                      {tutorial.videoUrl ? (
                        <video
                          src={tutorial.videoUrl}
                          controls
                          className="w-full h-full object-cover"
                          poster={tutorial.thumbnail}
                        >
                          Your browser does not support the video tag.
                        </video>
                      ) : (
                        <img
                          src={tutorial.thumbnail || "/placeholder.svg"}
                          alt={tutorial.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <h3 className="font-semibold mb-2">{tutorial.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{tutorial.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{tutorial.instructor}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{tutorial.duration}</span>
                      </div>
                    </div>
                    <div className="mt-2">
                      <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded">
                        {tutorial.level}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Instruments */}
          {musicData.content.instruments && musicData.content.instruments.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Musical Instruments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {musicData.content.instruments.map((instrument, index) => (
                    <div key={index} className="border-l-4 border-l-pink-500 pl-3">
                      <h4 className="font-semibold text-sm">{instrument.name}</h4>
                      <p className="text-xs text-gray-600">Difficulty: {instrument.difficulty}</p>
                      <p className="text-xs text-gray-500">Type: {instrument.type}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Concepts */}
          {musicData.content.concepts && musicData.content.concepts.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Key Concepts</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid md:grid-cols-2 gap-2">
                  {musicData.content.concepts.map((concept, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-pink-500 rounded-full" />
                      <span className="text-sm">{concept}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </MainLayout>
  )
}
