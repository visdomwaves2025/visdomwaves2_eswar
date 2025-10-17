"use client";
import React, { useState } from 'react';
import { Users, Calendar, Clock, MapPin, Video, BookOpen, Target, Trophy, Star, Search, Filter, Plus, UserPlus, MessageCircle, Eye, ChevronRight, Globe, Lock } from 'lucide-react';

export default function StudyGroups() {
  const [activeTab, setActiveTab] = useState('browse');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Groups', count: 245 },
    { id: 'neet', name: 'NEET Preparation', count: 89 },
    { id: 'jee', name: 'JEE Preparation', count: 76 },
    { id: 'cbse', name: 'CBSE Boards', count: 54 },
    { id: 'competitive', name: 'Competitive Exams', count: 26 }
  ];

  const groupStats = [
    { icon: Users, number: "500+", label: "Active Groups" },
    { icon: BookOpen, number: "15,000+", label: "Study Sessions" },
    { icon: Trophy, number: "85%", label: "Success Rate" },
    { icon: Star, number: "4.8/5", label: "Average Rating" }
  ];

  const featuredGroups = [
    {
      name: "NEET Biology Mastery",
      description: "Intensive biology preparation for NEET 2025 with daily practice sessions and doubt clearing.",
      members: 156,
      category: "NEET Preparation",
      schedule: "Daily 6-8 PM",
      type: "Online",
      difficulty: "Intermediate",
      rating: 4.9,
      image: "/images/biology-group.jpg",
      tags: ["Biology", "NEET", "Daily Sessions"],
      isPrivate: false,
      nextSession: "Today 6:00 PM",
      mentor: "Dr. Priya Sharma"
    },
    {
      name: "JEE Physics Problem Solving",
      description: "Advanced physics problem-solving techniques and conceptual clarity for JEE Main & Advanced.",
      members: 203,
      category: "JEE Preparation",
      schedule: "Mon, Wed, Fri 7-9 PM",
      type: "Hybrid",
      difficulty: "Advanced",
      rating: 4.8,
      image: "/images/physics-group.jpg",
      tags: ["Physics", "JEE", "Problem Solving"],
      isPrivate: false,
      nextSession: "Tomorrow 7:00 PM",
      mentor: "Prof. Rajesh Kumar"
    },
    {
      name: "Mathematics Olympiad Training",
      description: "Prepare for mathematics olympiads with challenging problems and expert guidance.",
      members: 78,
      category: "Competitive Exams",
      schedule: "Sat, Sun 10 AM-12 PM",
      type: "Online",
      difficulty: "Expert",
      rating: 4.9,
      image: "/images/math-olympiad.jpg",
      tags: ["Mathematics", "Olympiad", "Advanced"],
      isPrivate: true,
      nextSession: "Saturday 10:00 AM",
      mentor: "Dr. Amit Verma"
    },
    {
      name: "CBSE Class 12 Chemistry",
      description: "Complete CBSE Class 12 chemistry syllabus coverage with regular tests and assignments.",
      members: 134,
      category: "CBSE Boards",
      schedule: "Tue, Thu, Sat 5-7 PM",
      type: "Online",
      difficulty: "Beginner",
      rating: 4.7,
      image: "/images/chemistry-group.jpg",
      tags: ["Chemistry", "CBSE", "Class 12"],
      isPrivate: false,
      nextSession: "Tuesday 5:00 PM",
      mentor: "Ms. Sneha Gupta"
    }
  ];

  const myGroups = [
    {
      name: "NEET Biology Mastery",
      role: "Member",
      progress: 78,
      nextSession: "Today 6:00 PM",
      unreadMessages: 12,
      lastActivity: "2 hours ago"
    },
    {
      name: "JEE Mathematics Advanced",
      role: "Moderator",
      progress: 65,
      nextSession: "Tomorrow 8:00 PM",
      unreadMessages: 5,
      lastActivity: "1 day ago"
    },
    {
      name: "Chemistry Problem Solving",
      role: "Member",
      progress: 45,
      nextSession: "Friday 6:00 PM",
      unreadMessages: 0,
      lastActivity: "3 days ago"
    }
  ];

  const upcomingSessions = [
    {
      group: "NEET Biology Mastery",
      topic: "Human Physiology - Nervous System",
      time: "Today 6:00 PM",
      duration: "2 hours",
      type: "Live Session",
      mentor: "Dr. Priya Sharma"
    },
    {
      group: "JEE Physics Problem Solving",
      topic: "Electromagnetic Induction - Advanced Problems",
      time: "Tomorrow 7:00 PM",
      duration: "2 hours",
      type: "Problem Solving",
      mentor: "Prof. Rajesh Kumar"
    },
    {
      group: "CBSE Class 12 Chemistry",
      topic: "Organic Chemistry - Aldehydes and Ketones",
      time: "Tuesday 5:00 PM",
      duration: "2 hours",
      type: "Concept Building",
      mentor: "Ms. Sneha Gupta"
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-teal-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Study Groups</h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto mb-8">
              Join collaborative study groups, participate in live sessions, and achieve your academic goals together
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative mb-8">
              <input
                type="text"
                placeholder="Search study groups by subject, exam, or topic..."
                className="w-full px-6 py-4 pl-12 bg-white/10 backdrop-blur-sm text-white placeholder-green-200 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-green-200" />
            </div>

            <button className="bg-white text-green-600 hover:bg-green-50 px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center space-x-2">
              <Plus className="h-5 w-5" />
              <span>Create Study Group</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {groupStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                  {React.createElement(stat.icon, { className: "h-8 w-8 text-white" })}
                </div>
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-green-200 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'browse', label: 'Browse Groups', icon: Globe },
              { id: 'my-groups', label: 'My Groups', icon: Users },
              { id: 'sessions', label: 'Upcoming Sessions', icon: Calendar }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {React.createElement(tab.icon, { className: "h-5 w-5" })}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Browse Groups Tab */}
          {activeTab === 'browse' && (
            <div>
              <div className="flex flex-col lg:flex-row gap-8">
                
                {/* Sidebar Filters */}
                <div className="lg:w-1/4">
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                            selectedCategory === category.id
                              ? 'bg-green-50 text-green-700 border border-green-200'
                              : 'hover:bg-gray-50 text-gray-700'
                          }`}
                        >
                          <span className="font-medium">{category.name}</span>
                          <span className="text-sm text-gray-500">{category.count}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Level</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                          <option>All Levels</option>
                          <option>Beginner</option>
                          <option>Intermediate</option>
                          <option>Advanced</option>
                          <option>Expert</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Group Type</label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                          <option>All Types</option>
                          <option>Online</option>
                          <option>Offline</option>
                          <option>Hybrid</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Groups Grid */}
                <div className="lg:w-3/4">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Featured Study Groups</h2>
                    <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <Filter className="h-4 w-4" />
                      <span>Sort by</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {featuredGroups.map((group, index) => (
                      <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                                {group.name.charAt(0)}
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-gray-900">{group.name}</h3>
                                <p className="text-sm text-gray-500">{group.category}</p>
                              </div>
                            </div>
                            {group.isPrivate && (
                              <Lock className="h-5 w-5 text-gray-400" />
                            )}
                          </div>

                          <p className="text-gray-600 mb-4">{group.description}</p>

                          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                            <div className="flex items-center space-x-2">
                              <Users className="h-4 w-4 text-gray-400" />
                              <span>{group.members} members</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="h-4 w-4 text-gray-400" />
                              <span>{group.schedule}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Video className="h-4 w-4 text-gray-400" />
                              <span>{group.type}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Target className="h-4 w-4 text-gray-400" />
                              <span>{group.difficulty}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-2">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm font-medium">{group.rating}</span>
                            </div>
                            <div className="text-sm text-gray-600">
                              Next: {group.nextSession}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {group.tags.map((tag, tagIndex) => (
                              <span key={tagIndex} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex space-x-3">
                            <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                              Join Group
                            </button>
                            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                              <Eye className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* My Groups Tab */}
          {activeTab === 'my-groups' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">My Study Groups</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {myGroups.map((group, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">{group.name}</h3>
                      <span className={`text-xs font-medium px-2 py-1 rounded ${
                        group.role === 'Moderator' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {group.role}
                      </span>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-2">
                        <span>Progress</span>
                        <span>{group.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${group.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center justify-between">
                        <span>Next Session:</span>
                        <span className="font-medium">{group.nextSession}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Last Activity:</span>
                        <span>{group.lastActivity}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                        Open Group
                      </button>
                      {group.unreadMessages > 0 && (
                        <div className="flex items-center space-x-1 text-sm text-blue-600">
                          <MessageCircle className="h-4 w-4" />
                          <span>{group.unreadMessages} new</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Sessions Tab */}
          {activeTab === 'sessions' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Upcoming Sessions</h2>
              <div className="space-y-6">
                {upcomingSessions.map((session, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{session.topic}</h3>
                        <p className="text-gray-600">{session.group}</p>
                      </div>
                      <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-1 rounded">
                        {session.type}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>{session.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>{session.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>{session.mentor}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Video className="h-4 w-4" />
                        <span>Online Session</span>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                        Join Session
                      </button>
                      <button className="border border-gray-300 hover:bg-gray-50 px-6 py-2 rounded-lg font-medium transition-colors">
                        Set Reminder
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Start Your Group Study Journey?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            Join thousands of students who are achieving their academic goals through collaborative learning and peer support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 hover:bg-green-50 px-8 py-3 rounded-lg font-semibold transition-colors">
              Find Your Group
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-green-600 px-8 py-3 rounded-lg font-semibold transition-colors">
              Create New Group
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
