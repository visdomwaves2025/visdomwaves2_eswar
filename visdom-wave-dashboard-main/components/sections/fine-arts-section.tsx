"use client"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Palette, Brush, Music, Footprints, Camera } from "lucide-react"

export function FineArtsSection() {
  const categories = [
    { id: "painting", name: "Painting", icon: Brush, desc: "Explore colors, strokes, and canvases.", color: "from-purple-500 to-pink-600" },
    { id: "music", name: "Music", icon: Music, desc: "Melodies, rhythm, and instruments.", color: "from-blue-500 to-purple-600" },
    { id: "dance", name: "Dance", icon: Footprints, desc: "Expression through movement and form.", color: "from-pink-500 to-rose-600" },
    { id: "photography", name: "Photography", icon: Camera, desc: "Frames, light, and perspectives.", color: "from-indigo-500 to-blue-600" },
  ] as const

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
          <Palette className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold">Fine Arts</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const IconComponent = c.icon
          return (
            <Link key={c.id} href={`/user-panel/fine-arts/${c.id}`} className="block group">
              <Card className="border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-2 flex flex-row items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} grid place-items-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-5 w-5 text-white" />
                  </div>
                  <CardTitle className="text-base">{c.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-gray-600 pt-0">
                  {c.desc}
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
