"use client"

import { MainLayout } from "@/components/layout/main-layout"
import Link from "next/link"
import { ArrowLeft, Play, User, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { fineArtsData } from "@/data/fine-arts-data"

export default function PhotographyPage() {
  const photographyData = fineArtsData.categories.find((c) => c.id === "photography")
  if (!photographyData) return null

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
            <img src={photographyData.icon} alt="Photography" className="h-8 w-8" />
            <h1 className="text-3xl font-bold">{photographyData.name}</h1>
          </div>
          <p className="text-gray-600">{photographyData.description}</p>

          {/* Video Tutorials */}
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Play className="h-5 w-5" />
              Video Tutorials
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {photographyData.content.tutorials.map((tutorial) => (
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

          {/* Photography Techniques */}
          {photographyData.content.techniques && photographyData.content.techniques.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Photography Techniques</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {photographyData.content.techniques.map((technique, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-pink-500 rounded-full" />
                      <span className="text-sm">{technique}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Equipment */}
          {photographyData.content.equipment && photographyData.content.equipment.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Essential Equipment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {photographyData.content.equipment.map((item, index) => (
                    <div key={index} className="border-l-4 border-l-pink-500 pl-3">
                      <h4 className="font-semibold text-sm">{item.item}</h4>
                      <p className="text-xs text-gray-600">{item.types || item.use}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Photography Genres */}
          {photographyData.content.genres && photographyData.content.genres.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Photography Genres</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid md:grid-cols-2 gap-2">
                  {photographyData.content.genres.map((genre, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-pink-500 rounded-full" />
                      <span className="text-sm">{genre}</span>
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
