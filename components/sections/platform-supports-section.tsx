"use client"

import { HelpCircle, Lightbulb, PenTool, Users, Shield, GraduationCap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { platformSupportsData } from "@/data/platform-supports-data"

const roleIcons: Record<string, any> = {
  inventor: Lightbulb,
  teacher: GraduationCap,
  writer: PenTool,
  director: Users,
  citizen: Shield,
}

export function PlatformSupportsSection() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
          <HelpCircle className="h-6 w-6 text-white" />
        </div>
        <h1 className="text-3xl font-bold">Platform Supports</h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {platformSupportsData.learnerRoles.map((role) => {
          const IconComponent = roleIcons[role.id as keyof typeof roleIcons] || HelpCircle

          return (
            <Card key={role.id} className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-xl flex items-center justify-center shadow-md">
                    <IconComponent className="h-6 w-6 text-purple-700" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{role.name}</CardTitle>
                  </div>
                </div>
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  <img src={role.media || "/placeholder.svg"} alt={role.name} className="w-full h-full object-cover" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 leading-relaxed">{role.description}</p>

                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">Key Features:</h4>
                  <div className="space-y-2">
                    {role.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button className="w-full mt-4">Explore {role.name} Path</Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
