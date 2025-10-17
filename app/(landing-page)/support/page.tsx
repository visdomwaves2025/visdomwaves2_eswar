"use client";
import React, { useState } from 'react';
import { MessageCircle, Phone, Mail, Clock, Search, BookOpen, Video, FileText, Users, HelpCircle, CheckCircle, ArrowRight, Send, MapPin, Globe } from 'lucide-react';

export default function Support() {
  const [activeTab, setActiveTab] = useState('help-center');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const supportStats = [
    { icon: Clock, number: "< 2 hrs", label: "Average Response Time" },
    { icon: Users, number: "24/7", label: "Support Available" },
    { icon: CheckCircle, number: "98%", label: "Resolution Rate" },
    { icon: MessageCircle, number: "50K+", label: "Queries Resolved" }
  ];

  const helpCategories = [
    { id: 'all', name: 'All Categories', count: 156, icon: BookOpen },
    { id: 'account', name: 'Account & Login', count: 34, icon: Users },
    { id: 'technical', name: 'Technical Issues', count: 28, icon: Globe },
    { id: 'billing', name: 'Billing & Payments', count: 22, icon: FileText },
    { id: 'courses', name: 'Courses & Content', count: 45, icon: Video },
    { id: 'general', name: 'General Questions', count: 27, icon: HelpCircle }
  ];

  const faqData = [
    {
      category: 'account',
      question: "How do I reset my password?",
      answer: "You can reset your password by clicking on 'Forgot Password' on the login page. Enter your email address and we'll send you a reset link within a few minutes."
    },
    {
      category: 'account',
      question: "Can I change my email address?",
      answer: "Yes, you can change your email address in your profile settings. Go to Account Settings > Personal Information > Email Address and update it there."
    },
    {
      category: 'technical',
      question: "Videos are not loading properly. What should I do?",
      answer: "Try refreshing the page first. If the issue persists, clear your browser cache or try using a different browser. Ensure you have a stable internet connection."
    },
    {
      category: 'technical',
      question: "The website is running slowly. How can I fix this?",
      answer: "Check your internet connection speed. Close other tabs and applications. Try using an incognito/private browsing window. If issues persist, contact our technical support."
    },
    {
      category: 'billing',
      question: "How do I cancel my subscription?",
      answer: "You can cancel your subscription anytime from your account settings. Go to Billing > Subscription > Cancel Subscription. Your access will continue until the end of your current billing period."
    },
    {
      category: 'billing',
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), debit cards, UPI, net banking, and digital wallets like Paytm and PhonePe."
    },
    {
      category: 'courses',
      question: "How do I access my purchased courses?",
      answer: "After purchase, go to 'My Courses' in your dashboard. All your enrolled courses will be listed there with progress tracking and easy access to lessons."
    },
    {
      category: 'courses',
      question: "Can I download course materials for offline viewing?",
      answer: "Yes, most course materials including PDFs and some videos can be downloaded for offline access. Look for the download icon next to each resource."
    },
    {
      category: 'general',
      question: "How do I contact customer support?",
      answer: "You can reach us through live chat (available 24/7), email at support@visdomwaves.com, or phone at +91-9966988369. We typically respond within 2 hours."
    },
    {
      category: 'general',
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 7-day money-back guarantee for all courses. If you're not satisfied, contact us within 7 days of purchase for a full refund."
    }
  ];

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Get instant help from our support team",
      availability: "Available 24/7",
      action: "Start Chat",
      color: "bg-blue-500"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us a detailed message",
      availability: "Response within 2 hours",
      action: "Send Email",
      color: "bg-green-500"
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Speak directly with our team",
      availability: "Mon-Fri 9 AM - 6 PM",
      action: "Call Now",
      color: "bg-purple-500"
    },
    {
      icon: Video,
      title: "Video Call",
      description: "Schedule a screen-sharing session",
      availability: "By appointment",
      action: "Schedule Call",
      color: "bg-orange-500"
    }
  ];

  const filteredFAQs = selectedCategory === 'all' 
    ? faqData 
    : faqData.filter(faq => faq.category === selectedCategory);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Support Center</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              We're here to help you succeed. Find answers, get support, and connect with our expert team
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <input
                type="text"
                placeholder="Search for help articles, FAQs, or ask a question..."
                className="w-full px-6 py-4 pl-12 bg-white/10 backdrop-blur-sm text-white placeholder-blue-200 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-200" />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {supportStats.map((stat, index) => (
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
              { id: 'help-center', label: 'Help Center', icon: BookOpen },
              { id: 'contact', label: 'Contact Us', icon: MessageCircle },
              { id: 'resources', label: 'Resources', icon: FileText }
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

      {/* Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Help Center Tab */}
          {activeTab === 'help-center' && (
            <div>
              <div className="flex flex-col lg:flex-row gap-8">
                
                {/* Categories Sidebar */}
                <div className="lg:w-1/4">
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
                    <div className="space-y-2">
                      {helpCategories.map((category) => (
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
                </div>

                {/* FAQ Content */}
                <div className="lg:w-3/4">
                  <h2 className="text-2xl font-bold text-gray-900 mb-8">
                    Frequently Asked Questions
                  </h2>
                  
                  <div className="space-y-6">
                    {filteredFAQs.map((faq, index) => (
                      <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                          <HelpCircle className="h-5 w-5 text-blue-500 mr-2" />
                          {faq.question}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                        <div className="mt-4 flex items-center text-sm text-gray-500">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          <span>Was this helpful?</span>
                          <button className="ml-4 text-blue-600 hover:text-blue-700">Yes</button>
                          <button className="ml-2 text-blue-600 hover:text-blue-700">No</button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {filteredFAQs.length === 0 && (
                    <div className="text-center py-12">
                      <HelpCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No FAQs found for this category.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Contact Tab */}
          {activeTab === 'contact' && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
                <p className="text-xl text-gray-600">Choose the best way to reach us</p>
              </div>

              {/* Contact Methods */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {contactMethods.map((method, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center hover:shadow-lg transition-all duration-300">
                    <div className={`w-16 h-16 ${method.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                      {React.createElement(method.icon, { className: "h-8 w-8 text-white" })}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{method.title}</h3>
                    <p className="text-gray-600 mb-3">{method.description}</p>
                    <p className="text-sm text-gray-500 mb-4">{method.availability}</p>
                    <button className={`w-full ${method.color} hover:opacity-90 text-white py-2 px-4 rounded-lg font-medium transition-colors`}>
                      {method.action}
                    </button>
                  </div>
                ))}
              </div>

              {/* Contact Form */}
              <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>Select a topic</option>
                        <option>Technical Support</option>
                        <option>Billing Question</option>
                        <option>Course Content</option>
                        <option>Account Issues</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                      <textarea
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Please describe your question or issue in detail..."
                      ></textarea>
                    </div>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
                      <Send className="h-5 w-5" />
                      <span>Send Message</span>
                    </button>
                  </form>
                </div>
              </div>

              {/* Contact Information */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <Mail className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Email Us</h4>
                  <p className="text-gray-600">support@visdomwaves.com</p>
                </div>
                <div className="text-center">
                  <Phone className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Call Us</h4>
                  <p className="text-gray-600">+91-9966988369</p>
                </div>
                <div className="text-center">
                  <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Visit Us</h4>
                  <p className="text-gray-600">KPHB, Kukatpally, Hyderabad</p>
                </div>
              </div>
            </div>
          )}

          {/* Resources Tab */}
          {activeTab === 'resources' && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Helpful Resources</h2>
                <p className="text-xl text-gray-600">Guides, tutorials, and documentation to help you get the most out of our platform</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    icon: BookOpen,
                    title: "Getting Started Guide",
                    description: "Learn the basics and set up your account for success",
                    link: "#"
                  },
                  {
                    icon: Video,
                    title: "Video Tutorials",
                    description: "Watch step-by-step tutorials for all platform features",
                    link: "#"
                  },
                  {
                    icon: FileText,
                    title: "User Manual",
                    description: "Comprehensive documentation for advanced users",
                    link: "#"
                  },
                  {
                    icon: Users,
                    title: "Community Forum",
                    description: "Connect with other users and share experiences",
                    link: "#"
                  },
                  {
                    icon: MessageCircle,
                    title: "Live Webinars",
                    description: "Join our regular training sessions and Q&A",
                    link: "#"
                  },
                  {
                    icon: Globe,
                    title: "System Status",
                    description: "Check real-time status of our services",
                    link: "#"
                  }
                ].map((resource, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      {React.createElement(resource.icon, { className: "h-6 w-6 text-blue-600" })}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
                    <p className="text-gray-600 mb-4">{resource.description}</p>
                    <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium">
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Still Need Help?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Our support team is always ready to assist you. Don't hesitate to reach out for personalized help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors">
              Start Live Chat
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors">
              Schedule a Call
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
