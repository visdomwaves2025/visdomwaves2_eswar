"use client"

import { Languages, Play, BookOpen, Volume2, MessageSquare } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { languageLabData } from "@/data/language-lab-data"

const featureIcons: Record<string, any> = {
  "digital-dictionary": BookOpen,
  "vocabulary-test": MessageSquare,
  "audio-spelling": Volume2,
}

export function LanguageLabSection() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
          <Languages className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold">Language Lab</h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {languageLabData.features.map((feature) => {
          const IconComponent = featureIcons[feature.id as keyof typeof featureIcons] || Languages

          return (
            <Card key={feature.id} className="border-l-4 border-l-indigo-500 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center shadow-md">
                    <IconComponent className="h-6 w-6 text-indigo-700" />
                  </div>
                  <CardTitle className="text-xl">{feature.name}</CardTitle>
                </div>
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative">
                  <img
                    src={feature.thumbnail || "/placeholder.svg"}
                    alt={feature.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <Button size="lg" className="rounded-full">
                      <Play className="h-5 w-5 mr-2" />
                      Launch
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 leading-relaxed">{feature.description}</p>

                <Button className="w-full">Start Learning</Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Coming Soon Features */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardContent className="p-6 text-center">
          <Languages className="h-12 w-12 text-indigo-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-indigo-900 mb-2">More Features Coming Soon!</h3>
          <p className="text-indigo-700 mb-4">
            We're working on exciting new language learning tools including conversation practice, grammar exercises,
            and interactive storytelling.
          </p>
          <Button variant="outline" className="border-indigo-300 text-indigo-700 hover:bg-indigo-100 bg-transparent">
            Stay Updated
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
