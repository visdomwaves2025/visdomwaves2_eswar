"use client"

import { User, Upload, Award, CreditCard, Edit, Camera, LogOut } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { config } from "@/data/config"

export function MyAccountSection() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <User className="h-8 w-8 text-blue-600" />
        <h1 className="text-3xl font-bold">My Account</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Student Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={config.student.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-2xl">AS</AvatarFallback>
                  </Avatar>
                  <Button size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold">{config.student.name}</h3>
                  <p className="text-gray-600">{config.student.class}</p>
                  <Badge className="mt-2">Active Student</Badge>
                </div>
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </div>

              <Separator />

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Personal Information</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-600">Full Name</label>
                      <p className="text-gray-900">{config.student.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Class</label>
                      <p className="text-gray-900">{config.student.class}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Student ID</label>
                      <p className="text-gray-900">STU2024001</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Email</label>
                      <p className="text-gray-900">arjun.sharma@school.edu</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Academic Information</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-600">Academic Year</label>
                      <p className="text-gray-900">2024-2025</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Roll Number</label>
                      <p className="text-gray-900">08A001</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Section</label>
                      <p className="text-gray-900">A</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">House</label>
                      <p className="text-gray-900">Blue House</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audio Upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Audio Upload
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Audio Files</h3>
                <p className="text-gray-600 mb-4">
                  Upload your voice recordings for pronunciation practice and speaking assessments.
                </p>
                <Button>
                  <Upload className="h-4 w-4 mr-2" />
                  Choose Audio File
                </Button>
              </div>

              <div className="mt-6">
                <h4 className="font-semibold mb-3">Recent Uploads</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">English Pronunciation - Lesson 5</p>
                      <p className="text-sm text-gray-600">Uploaded 2 days ago</p>
                    </div>
                    <Badge variant="secondary">Reviewed</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">Hindi Recitation - Poem</p>
                      <p className="text-sm text-gray-600">Uploaded 1 week ago</p>
                    </div>
                    <Badge>Pending</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Certificates */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Certificates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="h-4 w-4 text-yellow-600" />
                    <span className="font-medium">Mathematics Excellence</span>
                  </div>
                  <p className="text-sm text-gray-600">Awarded for outstanding performance in Mathematics</p>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    Download
                  </Button>
                </div>

                <div className="p-3 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">Science Fair Winner</span>
                  </div>
                  <p className="text-sm text-gray-600">First place in school science fair 2024</p>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    Download
                  </Button>
                </div>

                <div className="p-3 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="h-4 w-4 text-green-600" />
                    <span className="font-medium">Perfect Attendance</span>
                  </div>
                  <p className="text-sm text-gray-600">100% attendance for academic year 2023-24</p>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    Download
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Subscription Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Subscription
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900">Premium Plan</h3>
                <p className="text-blue-700">Full access to all features</p>
                <Badge className="mt-2 bg-blue-600">Active</Badge>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Plan Type:</span>
                  <span className="font-medium">Annual Premium</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Valid Until:</span>
                  <span className="font-medium">March 31, 2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Auto Renewal:</span>
                  <span className="font-medium text-green-600">Enabled</span>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Button className="w-full bg-transparent" variant="outline">
                  Manage Subscription
                </Button>
                <Button className="w-full bg-transparent" variant="outline">
                  Billing History
                </Button>
              </div>
            </CardContent>
          </Card>
          
          {/* Logout Button */}
          <div className="flex justify-center">
          <Button 
            variant="outline"
            className="w-auto px-8 text-white bg-red-500 border-red-500 hover:bg-red-600 hover:border-red-600 hover:text-white transition-colors cursor-pointer"
            onClick={() => {
              // Clear any user session data
              localStorage.removeItem('auth-token');
              // Redirect to login page, fallback to homepage if login page doesn't exist
              const loginPage = '/signin';
              const homePage = '/';
              window.location.href = loginPage || homePage;
            }}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
