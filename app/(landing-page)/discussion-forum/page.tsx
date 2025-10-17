"use client";
import React, { useState } from 'react';
import { MessageCircle, ThumbsUp, Reply, Pin, Clock, Eye, Search, Filter, Plus, TrendingUp, Award, Users, BookOpen, AlertCircle, CheckCircle } from 'lucide-react';

export default function DiscussionForum() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('latest');

  const categories = [
    { id: 'all', name: 'All Topics', count: 1250, color: 'bg-blue-500' },
    { id: 'academic', name: 'Academic Help', count: 456, color: 'bg-green-500' },
    { id: 'exam-prep', name: 'Exam Preparation', count: 324, color: 'bg-purple-500' },
    { id: 'doubt-clearing', name: 'Doubt Clearing', count: 289, color: 'bg-orange-500' },
    { id: 'study-tips', name: 'Study Tips', count: 181, color: 'bg-pink-500' }
  ];

  const forumStats = [
    { icon: MessageCircle, number: "15,000+", label: "Total Discussions" },
    { icon: Users, number: "8,500+", label: "Active Members" },
    { icon: CheckCircle, number: "12,000+", label: "Solved Questions" },
    { icon: Award, number: "500+", label: "Expert Contributors" }
  ];

  const pinnedTopics = [
    {
      title: "Forum Guidelines & Community Rules",
      author: "Admin Team",
      replies: 45,
      views: 2340,
      lastActivity: "2 days ago",
      isPinned: true,
      isLocked: false,
      category: "Announcements"
    },
    {
      title: "How to Ask Better Questions - Get Faster Answers",
      author: "Dr. Priya Sharma",
      replies: 128,
      views: 5670,
      lastActivity: "1 week ago",
      isPinned: true,
      isLocked: false,
      category: "Help"
    }
  ];

  const discussions = [
    {
      title: "Need help with Organic Chemistry Reaction Mechanisms",
      author: "Rahul Kumar",
      authorRole: "Student",
      content: "I'm struggling with understanding SN1 and SN2 reactions. Can someone explain the key differences and when each mechanism is favored?",
      replies: 23,
      views: 456,
      likes: 18,
      lastActivity: "5 minutes ago",
      category: "Academic Help",
      tags: ["Chemistry", "NEET", "Class 12"],
      hasAnswer: false,
      isHot: true
    },
    {
      title: "Best strategy for JEE Mains last month preparation",
      author: "Priya Patel",
      authorRole: "Expert",
      content: "With just one month left for JEE Mains, what should be the ideal preparation strategy? Focus on revision or attempt new problems?",
      replies: 67,
      views: 1234,
      likes: 89,
      lastActivity: "15 minutes ago",
      category: "Exam Preparation",
      tags: ["JEE", "Strategy", "Time Management"],
      hasAnswer: true,
      isHot: true
    },
    {
      title: "Calculus Integration by Parts - Step by step explanation needed",
      author: "Ananya Singh",
      authorRole: "Student",
      content: "I understand the formula for integration by parts but struggle with choosing u and dv correctly. Any tips?",
      replies: 34,
      views: 678,
      likes: 42,
      lastActivity: "1 hour ago",
      category: "Doubt Clearing",
      tags: ["Mathematics", "Calculus", "Integration"],
      hasAnswer: true,
      isHot: false
    },
    {
      title: "Effective note-taking methods for competitive exams",
      author: "Vikash Gupta",
      authorRole: "Mentor",
      content: "Sharing some proven note-taking techniques that helped me crack NEET. Would love to hear your methods too!",
      replies: 45,
      views: 890,
      likes: 67,
      lastActivity: "2 hours ago",
      category: "Study Tips",
      tags: ["Study Tips", "Notes", "NEET"],
      hasAnswer: false,
      isHot: false
    },
    {
      title: "Physics Numerical Problems - Mechanics Chapter",
      author: "Sneha Joshi",
      authorRole: "Student",
      content: "Having trouble with projectile motion problems. The angle calculations are confusing me. Please help!",
      replies: 19,
      views: 345,
      likes: 25,
      lastActivity: "3 hours ago",
      category: "Academic Help",
      tags: ["Physics", "Mechanics", "Class 11"],
      hasAnswer: false,
      isHot: false
    }
  ];

  const topContributors = [
    { name: "Dr. Amit Verma", role: "Physics Expert", answers: 234, reputation: 4890 },
    { name: "Prof. Meera Shah", role: "Chemistry Expert", answers: 198, reputation: 4567 },
    { name: "Rajesh Kumar", role: "Math Mentor", answers: 156, reputation: 3890 },
    { name: "Priya Sharma", role: "Biology Expert", answers: 145, reputation: 3654 }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Discussion Forum</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Ask questions, share knowledge, and learn together with our vibrant community of students and experts
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative mb-8">
              <input
                type="text"
                placeholder="Search discussions, topics, or ask a question..."
                className="w-full px-6 py-4 pl-12 bg-white/10 backdrop-blur-sm text-white placeholder-blue-200 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-200" />
            </div>

            <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center space-x-2">
              <Plus className="h-5 w-5" />
              <span>Start New Discussion</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {forumStats.map((stat, index) => (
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      activeCategory === category.id
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <span className="text-sm text-gray-500">{category.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Top Contributors */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Contributors</h3>
              <div className="space-y-4">
                {topContributors.map((contributor, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {contributor.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{contributor.name}</p>
                      <p className="text-xs text-gray-500">{contributor.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{contributor.reputation}</p>
                      <p className="text-xs text-gray-500">{contributor.answers} answers</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            
            {/* Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
              <h2 className="text-2xl font-bold text-gray-900">
                {activeCategory === 'all' ? 'All Discussions' : categories.find(c => c.id === activeCategory)?.name}
              </h2>
              <div className="flex items-center space-x-4">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="latest">Latest Activity</option>
                  <option value="popular">Most Popular</option>
                  <option value="unanswered">Unanswered</option>
                  <option value="solved">Solved</option>
                </select>
                <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Filter className="h-4 w-4" />
                  <span>Filter</span>
                </button>
              </div>
            </div>

            {/* Pinned Topics */}
            {activeCategory === 'all' && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Pin className="h-5 w-5 text-blue-600 mr-2" />
                  Pinned Topics
                </h3>
                <div className="space-y-4">
                  {pinnedTopics.map((topic, index) => (
                    <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Pin className="h-4 w-4 text-blue-600" />
                            <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">PINNED</span>
                            <span className="text-xs text-gray-500">{topic.category}</span>
                          </div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">{topic.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>By {topic.author}</span>
                            <span className="flex items-center space-x-1">
                              <Reply className="h-4 w-4" />
                              <span>{topic.replies} replies</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Eye className="h-4 w-4" />
                              <span>{topic.views} views</span>
                            </span>
                            <span>{topic.lastActivity}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Discussion List */}
            <div className="space-y-6">
              {discussions.map((discussion, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                      {discussion.author.charAt(0)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
                          {discussion.title}
                        </h3>
                        {discussion.isHot && (
                          <span className="flex items-center space-x-1 text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded">
                            <TrendingUp className="h-3 w-3" />
                            <span>HOT</span>
                          </span>
                        )}
                        {discussion.hasAnswer && (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2 mb-3 text-sm text-gray-600">
                        <span className="font-medium">{discussion.author}</span>
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">{discussion.authorRole}</span>
                        <span>•</span>
                        <span>{discussion.lastActivity}</span>
                        <span>•</span>
                        <span className="text-blue-600 font-medium">{discussion.category}</span>
                      </div>
                      
                      <p className="text-gray-700 mb-4 line-clamp-2">{discussion.content}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center space-x-1">
                            <ThumbsUp className="h-4 w-4" />
                            <span>{discussion.likes}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Reply className="h-4 w-4" />
                            <span>{discussion.replies} replies</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Eye className="h-4 w-4" />
                            <span>{discussion.views} views</span>
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {discussion.tags.map((tag, tagIndex) => (
                            <span key={tagIndex} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Load More Discussions
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Have a Question? Start a Discussion!
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Our community of students and experts is here to help. Ask your question and get detailed answers from people who care about your success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors">
              Ask a Question
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors">
              Browse All Topics
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
