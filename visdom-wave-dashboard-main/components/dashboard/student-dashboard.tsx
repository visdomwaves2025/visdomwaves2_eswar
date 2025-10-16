"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Play, BookOpen, Target, TrendingUp, Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { studentData } from "@/data/student-data"
import { config } from "@/data/config"
import { motion } from "framer-motion"
import Image from "next/image"

// Animated owl teacher component
const AnimatedOwl = () => (
  <motion.div
    initial={{ scale: 0.9, opacity: 0, y: 20 }}
    animate={{ scale: 1, opacity: 1, y: 0 }}
    transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
    className="relative"
  >
    <div className="relative w-48 h-48">
      <Image
        src="/owl-teacher.svg"
        alt="Wise owl teacher"
        width={192}
        height={192}
        className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
        priority
      />
      {/* Floating animation */}
      <motion.div
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut'
        }}
        className="absolute inset-0"
      >
        <Image
          src="/owl-teacher.svg"
          alt=""
          width={192}
          height={192}
          className="w-full h-full object-contain"
          aria-hidden="true"
        />
      </motion.div>
    </div>
    {/* Speech bubble */}
    <motion.div 
      className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-lg max-w-xs"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, type: 'spring' }}
    >
      <p className="text-sm text-gray-700">Let's learn something new today!</p>
      <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white transform rotate-45"></div>
    </motion.div>
  </motion.div>
)

// Animated card component
interface AnimatedCardProps {
  children: React.ReactNode;
  delay?: number;
}

const AnimatedCard = ({ children, delay = 0 }: AnimatedCardProps) => (
  <motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
)

export function StudentDashboard() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const { inspiringPersonality } = studentData

  const nextVideo = () => {
    setCurrentVideoIndex((prev) => (prev === inspiringPersonality.videos.length - 1 ? 0 : prev + 1))
  }

  const prevVideo = () => {
    setCurrentVideoIndex((prev) => (prev === 0 ? inspiringPersonality.videos.length - 1 : prev - 1))
  }

  const currentTime = new Date().getHours()
  const greeting = currentTime < 12 ? "Good Morning" : currentTime < 17 ? "Good Afternoon" : "Good Evening"

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Enhanced Greeting Section with Owl */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white p-3 rounded-xl shadow-lg overflow-hidden relative">
        <div className="relative z-10 flex flex-col lg:flex-row items-center">
          {/* Text Content */}
          <div className="flex-1">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.h1 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-2xl md:text-4xl font-bold mb-1"
              >
                {greeting}, {config.student.name}!
              </motion.h1>
              <motion.p 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-blue-100 text-lg md:text-xl mb-2"
              >
                Ready to learn something amazing today?
              </motion.p>
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4 }}
                className="w-24 h-1 bg-blue-400 mb-3 rounded-full"
              />
              <div className="flex flex-wrap gap-3">
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.location.href = '/user-panel/academics'}
                  className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-white/20 transition-all"
                >
                  <BookOpen className="h-5 w-5" />
                  <span>Continue Learning</span>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.location.href = '/user-panel/academics'}
                  className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-white/20 transition-all"
                >
                  <Target className="h-5 w-5" />
                  <span>Today's Goals</span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Animated Owl */}
          <div className="mt-4 lg:mt-0 lg:ml-6 relative">
            <AnimatedOwl />
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/5 rounded-full -mb-12 -mr-12" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white/5 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Daily Inspiration Quote with Animation */}
      <AnimatedCard delay={0.2}>
        <div className="border-1 border-blue rounded-lg p-4 space-y-3">
          <h3 className="text-lg font-semibold text-center">Daily Inspiration</h3>
          <blockquote className="text-center italic text-gray-700">"{studentData.inspirationQuote}"</blockquote>
        </div>
      </AnimatedCard>

      {/* This Week's Inspiring Personality */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            {inspiringPersonality.title}
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={prevVideo}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={nextVideo}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative">
              <img
                src={inspiringPersonality.videos[currentVideoIndex].thumbnail || "/placeholder.svg"}
                alt={inspiringPersonality.videos[currentVideoIndex].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <Button 
                  size="lg" 
                  className="rounded-full"
                  onClick={() => {
                    const videoUrl = inspiringPersonality.videos[currentVideoIndex].thumbnail;
                    if (videoUrl) {
                      window.open(videoUrl, '_blank');
                    }
                  }}
                >
                  <Play className="h-6 w-6 mr-2" />
                  Play Video
                </Button>
              </div>
              <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                {inspiringPersonality.videos[currentVideoIndex].duration}
              </div>
            </div>
            <div className="mt-4">
              <h3 className="font-semibold text-lg">{inspiringPersonality.videos[currentVideoIndex].title}</h3>
              <p className="text-gray-600">{inspiringPersonality.videos[currentVideoIndex].description}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Know About Today */}
      <Card>
        <CardHeader>
          <CardTitle>Know About Today</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{studentData.knowAboutToday}</p>
        </CardContent>
      </Card>

      {/* Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Activities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {studentData.activities.map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700">{activity}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Today's News */}
      <Card>
        <CardHeader>
          <CardTitle>Today's News</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{studentData.todaysNews}</p>
        </CardContent>
      </Card>

      {/* Puzzle and Joke */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Puzzle of the Day</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">{studentData.puzzleOfTheDay.question}</p>
            <details className="cursor-pointer">
              <summary className="text-blue-600 hover:text-blue-800 font-medium">Show Answer</summary>
              <p className="mt-2 text-green-600 font-medium">{studentData.puzzleOfTheDay.answer}</p>
            </details>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Joke of the Day</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed">{studentData.jokeOfTheDay}</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Progress Section */}
      <AnimatedCard delay={0.3}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              Your Learning Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Course Completion</span>
                  <span className="font-medium">65%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600" 
                    initial={{ width: 0 }}
                    animate={{ width: '65%' }}
                    transition={{ duration: 1, delay: 0.4, type: 'spring' }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Keep going! You're making great progress</p>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Weekly Goals</span>
                  <span className="font-medium">3/5 completed</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-600" 
                    initial={{ width: 0 }}
                    animate={{ width: '60%' }}
                    transition={{ duration: 1, delay: 0.6, type: 'spring' }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">2 more goals to complete this week</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">12</div>
                  <div className="text-xs text-gray-600">Lessons completed</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">8h 45m</div>
                  <div className="text-xs text-gray-600">Learning time</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </AnimatedCard>
    </div>
  )
}
