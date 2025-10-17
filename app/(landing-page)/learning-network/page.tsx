"use client";
import React, { useState } from 'react';
import { Users, MessageCircle, BookOpen, Trophy, Star, Search, Filter, UserPlus, Calendar, Clock, Globe, Heart, Share2, Eye, ChevronRight } from 'lucide-react';

export default function LearningNetwork() {
  const [activeTab, setActiveTab] = useState('discover');

  const networkStats = [
    { icon: Users, number: "10,000+", label: "Active Learners" },
    { icon: MessageCircle, number: "50,000+", label: "Discussions" },
    { icon: BookOpen, number: "500+", label: "Study Groups" },
    { icon: Trophy, number: "1,000+", label: "Achievements Shared" }
  ];

  const featuredGroups = [
    {
      name: "NEET Aspirants 2025",
      members: 2500,
      category: "Medical Entrance",
      description: "Join fellow NEET aspirants for daily discussions, doubt clearing, and motivation.",
      image: "/images/neet-group.jpg",
      isActive: true,
      lastActivity: "2 minutes ago"
    },
    {
      name: "JEE Main & Advanced",
      members: 3200,
      category: "Engineering Entrance",
      description: "Comprehensive preparation group for JEE with expert guidance and peer support.",
      image: "/images/jee-group.jpg",
      isActive: true,
      lastActivity: "5 minutes ago"
    },
    {
      name: "Class 12 Physics Masters",
      members: 1800,
      category: "CBSE",
      description: "Master physics concepts with interactive discussions and problem-solving sessions.",
      image: "/images/physics-group.jpg",
      isActive: false,
      lastActivity: "1 hour ago"
    },
    {
      name: "Mathematics Olympiad Prep",
      members: 950,
      category: "Competitive Math",
      description: "Advanced mathematics preparation for olympiad and competitive examinations.",
      image: "/images/math-group.jpg",
      isActive: true,
      lastActivity: "15 minutes ago"
    }
  ];

  const recentActivities = [
    {
      user: "Priya Sharma",
      action: "shared a solution",
      content: "Organic Chemistry - Reaction Mechanisms",
      time: "2 minutes ago",
      likes: 24,
      group: "NEET Aspirants 2025"
    },
    {
      user: "Rahul Kumar",
      action: "started a discussion",
      content: "Best strategies for JEE Mains preparation in last 3 months",
      time: "15 minutes ago",
      likes: 18,
      group: "JEE Main & Advanced"
    },
    {
      user: "Ananya Patel",
      action: "uploaded notes",
      content: "Complete Thermodynamics Chapter Summary",
      time: "1 hour ago",
      likes: 42,
      group: "Class 12 Physics Masters"
    }
  ];

  const topContributors = [
    { name: "Dr. Amit Verma", role: "Physics Expert", contributions: 156, rating: 4.9 },
    { name: "Sneha Gupta", role: "Chemistry Mentor", contributions: 134, rating: 4.8 },
    { name: "Vikash Singh", role: "Math Wizard", contributions: 128, rating: 4.9 },
    { name: "Meera Joshi", role: "Biology Expert", contributions: 112, rating: 4.7 }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Learning Network</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Connect with fellow learners, join study groups, and accelerate your learning journey together
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <input
                type="text"
                placeholder="Search for study groups, topics, or learners..."
                className="w-full px-6 py-4 pl-12 bg-white/10 backdrop-blur-sm text-white placeholder-blue-200 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-200" />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {networkStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                  {React.createElement(stat.icon, { className: "h-8 w-8 text-white" })}
                </div>
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-200 font-medium">{stat.label}</div>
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
              { id: 'discover', label: 'Discover Groups', icon: Globe },
              { id: 'activity', label: 'Recent Activity', icon: Clock },
              { id: 'contributors', label: 'Top Contributors', icon: Star }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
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

      {/* Content Sections */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Discover Groups Tab */}
          {activeTab === 'discover' && (
            <div>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">Featured Study Groups</h2>
                <div className="flex space-x-4">
                  <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <Filter className="h-4 w-4" />
                    <span>Filter</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <UserPlus className="h-4 w-4" />
                    <span>Create Group</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredGroups.map((group, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                            {group.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">{group.name}</h3>
                            <p className="text-sm text-gray-500">{group.category}</p>
                          </div>
                        </div>
                        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                          group.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                        }`}>
                          <div className={`w-2 h-2 rounded-full ${group.isActive ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                          <span>{group.isActive ? 'Active' : 'Inactive'}</span>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-4">{group.description}</p>

                      <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{group.members.toLocaleString()} members</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{group.lastActivity}</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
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
          )}

          {/* Recent Activity Tab */}
          {activeTab === 'activity' && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Recent Activity</h2>
              <div className="space-y-6">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                        {activity.user.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-semibold text-gray-900">{activity.user}</span>
                          <span className="text-gray-500">{activity.action}</span>
                          <span className="text-sm text-gray-400">• {activity.time}</span>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">{activity.content}</h3>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-blue-600 font-medium">{activity.group}</span>
                          <div className="flex items-center space-x-4">
                            <button className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors">
                              <Heart className="h-4 w-4" />
                              <span>{activity.likes}</span>
                            </button>
                            <button className="text-gray-500 hover:text-blue-500 transition-colors">
                              <Share2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Top Contributors Tab */}
          {activeTab === 'contributors' && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Top Contributors</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {topContributors.map((contributor, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        {contributor.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900">{contributor.name}</h3>
                        <p className="text-gray-600">{contributor.role}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 text-yellow-500 mb-1">
                          <Star className="h-4 w-4 fill-current" />
                          <span className="font-semibold">{contributor.rating}</span>
                        </div>
                        <p className="text-sm text-gray-500">{contributor.contributions} contributions</p>
                      </div>
                    </div>
                    <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors">
                      View Profile
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Join Our Learning Community?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Connect with thousands of learners, share knowledge, and accelerate your academic journey together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
              Create Your Profile
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors">
              Browse All Groups
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
