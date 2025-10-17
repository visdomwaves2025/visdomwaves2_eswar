"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { CheckCircle, Users, BookOpen, Award, TrendingUp, Shield, Heart, Star, Clock, Target, Lightbulb, Zap, BarChart3, MessageCircle, Calendar, PlayCircle, Smartphone, Monitor, Tablet, ChevronRight, ChevronLeft } from 'lucide-react';

export default function Parents() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Mother of Arjun (Class 10)",
      image: "/images/parent1.jpg",
      quote: "Visdom waves has transformed my son's learning experience. The AI-powered personalized lessons have helped him understand complex concepts easily. His grades have improved significantly!",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      role: "Father of Sneha (Class 12)",
      image: "/images/parent2.jpg", 
      quote: "The interactive simulations and real-time progress tracking give me complete visibility into my daughter's learning journey. She's more engaged and confident than ever before.",
      rating: 5
    },
    {
      name: "Meera Patel",
      role: "Mother of twins (Class 8)",
      image: "/images/parent3.jpg",
      quote: "Managing two children's education was challenging until we found Visdom waves. The platform adapts to each child's learning style and keeps them motivated.",
      rating: 5
    }
  ];

  const features = [
    {
      icon: BarChart3,
      title: "Real-time Progress Tracking",
      description: "Monitor your child's learning progress with detailed analytics and insights",
      color: "from-blue-500 to-cyan-400"
    },
    {
      icon: Shield,
      title: "Safe Learning Environment",
      description: "Secure, ad-free platform designed specifically for young learners",
      color: "from-green-500 to-emerald-400"
    },
    {
      icon: Target,
      title: "Personalized Learning Paths",
      description: "AI-driven curriculum that adapts to your child's unique learning style",
      color: "from-purple-500 to-pink-400"
    },
    {
      icon: MessageCircle,
      title: "Parent-Teacher Communication",
      description: "Direct communication channel with educators and progress updates",
      color: "from-orange-500 to-red-400"
    },
    {
      icon: Calendar,
      title: "Flexible Scheduling",
      description: "Learn at your own pace with 24/7 access to educational content",
      color: "from-indigo-500 to-purple-400"
    },
    {
      icon: Award,
      title: "Achievement Recognition",
      description: "Celebrate milestones and motivate continued learning with rewards",
      color: "from-yellow-500 to-orange-400"
    }
  ];

  const stats = [
    { number: "95%", label: "Parent Satisfaction Rate" },
    { number: "40%", label: "Average Grade Improvement" },
    { number: "100,000+", label: "Students Enrolled" },
    { number: "24/7", label: "Learning Support" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-green-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Empowering Parents in Their Child's 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-green-400"> Learning Journey</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
              Join thousands of parents who trust Visdom waves to provide their children with world-class, AI-powered education that adapts to every learning style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105">
                Start Free Trial
              </button>
              <button className="border-2 border-white/30 hover:border-white hover:bg-white/10 px-8 py-4 rounded-lg font-semibold transition-all">
                Watch Demo
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-4 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-200">Curriculum aligned with NCERT and CBSE standards</span>
              </div>
              <div className="flex items-center space-x-4 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-200">AI-powered personalized learning for every child</span>
              </div>
              <div className="flex items-center space-x-4 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-200">Real-time progress tracking and detailed reports</span>
              </div>
              <div className="flex items-center space-x-4 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-200">Safe, secure, and ad-free learning environment</span>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="relative w-full aspect-square overflow-hidden rounded-2xl shadow-2xl">
                  <Image
                    src="/images/Indian parent children learning togather.png"
                    alt="Parent and child learning together"
                    fill
                    className="object-cover transition-all duration-700 hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Parents Choose Visdom waves
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the features that make us the preferred choice for modern parents who want the best education for their children.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  {React.createElement(feature.icon, { className: "h-6 w-6" })}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How Visdom waves Works for Your Family
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple steps to get your child started on their personalized learning journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Star className="h-4 w-4 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Sign Up & Assessment</h3>
              <p className="text-gray-600">
                Create your family account and let our AI assess your child's current learning level and preferences.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-400 rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center">
                  <Target className="h-4 w-4 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Personalized Learning Path</h3>
              <p className="text-gray-600">
                Our AI creates a customized curriculum tailored to your child's learning style, pace, and academic goals.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Track & Celebrate Progress</h3>
              <p className="text-gray-600">
                Monitor your child's progress in real-time and celebrate achievements together as they reach new milestones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-green-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              What Parents Are Saying
            </h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Real stories from real parents who have seen their children thrive with Visdom waves
            </p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12 border border-white/20">
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-xl lg:text-2xl font-medium text-gray-100 mb-8 leading-relaxed">
                  "{testimonials[currentTestimonial].quote}"
                </blockquote>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-xl">
                    {testimonials[currentTestimonial].name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white">{testimonials[currentTestimonial].name}</div>
                    <div className="text-gray-300">{testimonials[currentTestimonial].role}</div>
                  </div>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/20 hover:bg-white/30 p-3 rounded-full transition-all duration-300"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            
            <button 
              onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/20 hover:bg-white/30 p-3 rounded-full transition-all duration-300"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
          
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? 'bg-green-400 w-8' : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Device Compatibility Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Learn Anywhere, Anytime
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Visdom waves works seamlessly across all devices, ensuring your child can learn wherever they are
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Smartphone className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Mobile Learning</h3>
                <p className="text-gray-600">
                  iOS and Android apps for learning on the go
                </p>
              </div>
            </div>
            
            <div className="text-center group">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Tablet className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Tablet Experience</h3>
                <p className="text-gray-600">
                  Optimized for iPad and Android tablets
                </p>
              </div>
            </div>
            
            <div className="text-center group">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Monitor className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Desktop Power</h3>
                <p className="text-gray-600">
                  Full-featured web experience for home study
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Transform Your Child's Learning Experience?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Join thousands of parents who have already given their children the gift of personalized, AI-powered education.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105">
              Start Free 14-Day Trial
            </button>
            <button className="border-2 border-white/30 hover:border-white hover:bg-white/10 px-8 py-4 rounded-lg font-semibold transition-all">
              Schedule a Demo
            </button>
          </div>
          <p className="text-sm text-gray-300 mt-4">
            No credit card required • Cancel anytime • Full support included
          </p>
        </div>
      </section>
    </main>
  );
}
