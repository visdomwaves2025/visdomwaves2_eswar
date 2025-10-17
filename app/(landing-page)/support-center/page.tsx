"use client";
import React, { useState } from 'react';
import { Search, BookOpen, Video, FileText, MessageCircle, Phone, Mail, Clock, Users, CheckCircle, ArrowRight, Download, ExternalLink, Lightbulb, AlertCircle, Info } from 'lucide-react';

export default function SupportCenter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const supportCategories = [
    { id: 'all', name: 'All Resources', count: 156, icon: BookOpen },
    { id: 'getting-started', name: 'Getting Started', count: 24, icon: Lightbulb },
    { id: 'tutorials', name: 'Video Tutorials', count: 32, icon: Video },
    { id: 'troubleshooting', name: 'Troubleshooting', count: 28, icon: AlertCircle },
    { id: 'account', name: 'Account & Billing', count: 18, icon: Users },
    { id: 'technical', name: 'Technical Docs', count: 35, icon: FileText },
    { id: 'contact', name: 'Contact Support', count: 19, icon: MessageCircle }
  ];

  const quickActions = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Get instant help from our support team",
      action: "Start Chat",
      availability: "Available 24/7",
      color: "bg-blue-500"
    },
    {
      icon: Phone,
      title: "Call Support",
      description: "Speak directly with our experts",
      action: "Call Now",
      availability: "Mon-Fri 9 AM - 6 PM",
      color: "bg-green-500"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us a detailed message",
      action: "Send Email",
      availability: "Response within 2 hours",
      color: "bg-purple-500"
    },
    {
      icon: Video,
      title: "Screen Share",
      description: "Schedule a guided session",
      action: "Book Session",
      availability: "By appointment",
      color: "bg-orange-500"
    }
  ];

  const popularArticles = [
    {
      title: "How to Get Started with Your First Course",
      category: "getting-started",
      views: 15420,
      helpful: 342,
      lastUpdated: "2 days ago",
      readTime: "5 min read",
      type: "guide"
    },
    {
      title: "Troubleshooting Video Playback Issues",
      category: "troubleshooting",
      views: 12350,
      helpful: 289,
      lastUpdated: "1 week ago",
      readTime: "3 min read",
      type: "troubleshooting"
    },
    {
      title: "Understanding Your Learning Analytics Dashboard",
      category: "tutorials",
      views: 9870,
      helpful: 234,
      lastUpdated: "3 days ago",
      readTime: "7 min read",
      type: "tutorial"
    },
    {
      title: "Managing Your Account Settings and Preferences",
      category: "account",
      views: 8640,
      helpful: 198,
      lastUpdated: "5 days ago",
      readTime: "4 min read",
      type: "guide"
    },
    {
      title: "Mobile App Installation and Setup Guide",
      category: "getting-started",
      views: 7920,
      helpful: 187,
      lastUpdated: "1 week ago",
      readTime: "6 min read",
      type: "guide"
    },
    {
      title: "API Documentation for Developers",
      category: "technical",
      views: 6540,
      helpful: 156,
      lastUpdated: "2 weeks ago",
      readTime: "15 min read",
      type: "documentation"
    }
  ];

  const videoTutorials = [
    {
      title: "Platform Overview - Getting Started",
      duration: "8:32",
      views: 25640,
      thumbnail: "/images/tutorial-1.jpg",
      category: "getting-started"
    },
    {
      title: "Creating Your Study Plan",
      duration: "12:15",
      views: 18920,
      thumbnail: "/images/tutorial-2.jpg",
      category: "tutorials"
    },
    {
      title: "Using AI-Powered Recommendations",
      duration: "6:45",
      views: 14350,
      thumbnail: "/images/tutorial-3.jpg",
      category: "tutorials"
    },
    {
      title: "Troubleshooting Common Issues",
      duration: "9:20",
      views: 11240,
      thumbnail: "/images/tutorial-4.jpg",
      category: "troubleshooting"
    }
  ];

  const systemStatus = [
    { service: "Learning Platform", status: "operational", uptime: "99.9%" },
    { service: "Video Streaming", status: "operational", uptime: "99.8%" },
    { service: "Mobile Apps", status: "operational", uptime: "99.7%" },
    { service: "API Services", status: "maintenance", uptime: "99.5%" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return 'text-green-600 bg-green-100';
      case 'maintenance': return 'text-yellow-600 bg-yellow-100';
      case 'issues': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'guide': return BookOpen;
      case 'tutorial': return Video;
      case 'troubleshooting': return AlertCircle;
      case 'documentation': return FileText;
      default: return Info;
    }
  };

  const filteredArticles = selectedCategory === 'all' 
    ? popularArticles 
    : popularArticles.filter(article => article.category === selectedCategory);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Support Center</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Find answers, get help, and learn how to make the most of your learning experience
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for help articles, tutorials, or ask a question..."
                className="w-full px-6 py-4 pl-12 bg-white/10 backdrop-blur-sm text-white placeholder-blue-200 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-200" />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center hover:bg-white/20 transition-colors">
                <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  {React.createElement(action.icon, { className: "h-6 w-6 text-white" })}
                </div>
                <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
                <p className="text-blue-100 text-sm mb-3">{action.description}</p>
                <p className="text-xs text-blue-200 mb-4">{action.availability}</p>
                <button className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg font-medium transition-colors text-sm">
                  {action.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Browse by Category</h3>
              <div className="space-y-2">
                {supportCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {React.createElement(category.icon, { className: "h-5 w-5" })}
                      <span className="font-medium">{category.name}</span>
                    </div>
                    <span className="text-sm text-gray-500">{category.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">System Status</h3>
              <div className="space-y-3">
                {systemStatus.map((service, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{service.service}</p>
                      <p className="text-xs text-gray-500">{service.uptime} uptime</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(service.status)}`}>
                      {service.status}
                    </span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center justify-center space-x-1">
                <ExternalLink className="h-4 w-4" />
                <span>View Status Page</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            
            {/* Popular Articles */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Popular Help Articles</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredArticles.map((article, index) => {
                  const TypeIcon = getTypeIcon(article.type);
                  return (
                    <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <TypeIcon className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{article.title}</h3>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                            <span>{article.readTime}</span>
                            <span>{article.views.toLocaleString()} views</span>
                            <span>{article.helpful} helpful</span>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-400">Updated {article.lastUpdated}</span>
                            <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center space-x-1">
                              <span>Read More</span>
                              <ArrowRight className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Video Tutorials */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Video Tutorials</h2>
                <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1">
                  <span>View All</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {videoTutorials.map((video, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                    <div className="aspect-video bg-gray-200 relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                          <Video className="h-8 w-8 text-white" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                        {video.duration}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">{video.title}</h3>
                      <p className="text-sm text-gray-500">{video.views.toLocaleString()} views</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Downloads & Resources */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Downloads & Resources</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Mobile App User Guide",
                    description: "Complete guide for iOS and Android apps",
                    type: "PDF",
                    size: "2.3 MB"
                  },
                  {
                    title: "Keyboard Shortcuts Reference",
                    description: "Quick reference for platform shortcuts",
                    type: "PDF",
                    size: "1.1 MB"
                  },
                  {
                    title: "API Documentation",
                    description: "Technical documentation for developers",
                    type: "PDF",
                    size: "4.7 MB"
                  }
                ].map((resource, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="h-6 w-6 text-red-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 mb-2">{resource.title}</h3>
                        <p className="text-sm text-gray-600 mb-3">{resource.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">{resource.type} • {resource.size}</span>
                          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center space-x-1">
                            <Download className="h-4 w-4" />
                            <span>Download</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Still Need Help?</h2>
            <p className="text-xl text-gray-600">Our support team is here to assist you</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Live Chat</h3>
              <p className="text-gray-600 mb-4">Get instant answers from our support team</p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Start Chat
              </button>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Support</h3>
              <p className="text-gray-600 mb-4">Send us a message and we'll respond within 2 hours</p>
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Send Email
              </button>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Phone Support</h3>
              <p className="text-gray-600 mb-4">Speak directly with our experts</p>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Call Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
