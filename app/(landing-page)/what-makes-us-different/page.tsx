"use client";
import React, { useState, useEffect } from 'react';
import { Zap, Brain, Users, Target, Award, Lightbulb, Rocket, Shield, Heart, Globe, Star, CheckCircle, ArrowRight, Play, Pause } from 'lucide-react';

export default function WhatMakesUsDifferent() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const differentiators = [
    {
      icon: Brain,
      title: "AI-Powered Learning",
      description: "Our advanced AI algorithms personalize learning paths for each student, adapting to their pace and learning style.",
      details: "Machine learning technology that understands how you learn best and adjusts content delivery accordingly.",
      color: "from-blue-500 to-cyan-400",
      stats: "95% improvement in learning efficiency"
    },
    {
      icon: Rocket,
      title: "Simulation-First Approach",
      description: "Learn through immersive simulations that make complex concepts tangible and easy to understand.",
      details: "Interactive 3D simulations, virtual labs, and real-world scenario modeling for hands-on learning.",
      color: "from-purple-500 to-pink-500",
      stats: "3x better concept retention"
    },
    {
      icon: Users,
      title: "Expert Mentorship",
      description: "Learn from industry experts and accomplished educators who guide you every step of the way.",
      details: "One-on-one mentoring sessions, expert-led masterclasses, and personalized feedback systems.",
      color: "from-green-500 to-teal-400",
      stats: "500+ expert mentors"
    },
    {
      icon: Target,
      title: "Outcome-Focused",
      description: "Every course is designed with specific learning outcomes and measurable success metrics.",
      details: "Clear learning objectives, progress tracking, and competency-based assessments.",
      color: "from-orange-500 to-red-500",
      stats: "85% goal achievement rate"
    }
  ];

  const uniqueFeatures = [
    {
      title: "Adaptive Learning Technology",
      description: "AI that learns how you learn and adapts content in real-time",
      icon: Brain,
      benefits: ["Personalized pace", "Custom difficulty levels", "Smart recommendations"]
    },
    {
      title: "Industry 4.0 Ready",
      description: "Curriculum designed for the future of work and technology",
      icon: Rocket,
      benefits: ["Latest tech skills", "Future-proof knowledge", "Industry partnerships"]
    },
    {
      title: "Global Community",
      description: "Connect with learners and experts from around the world",
      icon: Globe,
      benefits: ["Diverse perspectives", "Cultural exchange", "Global networking"]
    },
    {
      title: "Proven Results",
      description: "Track record of student success and achievement",
      icon: Award,
      benefits: ["High success rates", "Career advancement", "Skill certification"]
    }
  ];

  const comparisonData = [
    {
      feature: "AI-Powered Personalization",
      us: true,
      others: false,
      description: "Adaptive learning paths based on individual progress"
    },
    {
      feature: "3D Simulations & Virtual Labs",
      us: true,
      others: false,
      description: "Immersive hands-on learning experiences"
    },
    {
      feature: "Expert 1:1 Mentorship",
      us: true,
      others: "Limited",
      description: "Personal guidance from industry professionals"
    },
    {
      feature: "Real-time Progress Analytics",
      us: true,
      others: true,
      description: "Detailed insights into learning progress"
    },
    {
      feature: "Mobile-First Design",
      us: true,
      others: true,
      description: "Optimized for learning on any device"
    },
    {
      feature: "Industry Partnerships",
      us: true,
      others: "Limited",
      description: "Direct connections with leading companies"
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "NEET Qualifier 2024",
      content: "The AI-powered study plan helped me identify my weak areas and focus on them. I improved my mock test scores by 40% in just 3 months!",
      rating: 5,
      image: "/images/student1.jpg"
    },
    {
      name: "Rahul Kumar",
      role: "JEE Advanced Rank 156",
      content: "The simulation-based physics learning was a game-changer. Complex concepts became so much easier to understand through visual demonstrations.",
      rating: 5,
      image: "/images/student2.jpg"
    },
    {
      name: "Ananya Patel",
      role: "Class 12 Topper",
      content: "Having a personal mentor made all the difference. The guidance and support helped me stay motivated and achieve my goals.",
      rating: 5,
      image: "/images/student3.jpg"
    }
  ];

  // Auto-rotate features
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % differentiators.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying, differentiators.length]);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              What Makes Us <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Different</span>
            </h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              Discover how we're revolutionizing education with cutting-edge technology, personalized learning, and proven results
            </p>
          </div>

          {/* Interactive Feature Showcase */}
          <div className="relative">
            <div className="flex justify-center mb-8">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-colors"
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                <span>{isPlaying ? 'Pause' : 'Play'} Showcase</span>
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className={`w-20 h-20 bg-gradient-to-br ${differentiators[activeFeature].color} rounded-2xl flex items-center justify-center mb-6`}>
                    {React.createElement(differentiators[activeFeature].icon, { className: "h-10 w-10 text-white" })}
                  </div>
                  <h3 className="text-3xl font-bold mb-4">{differentiators[activeFeature].title}</h3>
                  <p className="text-lg text-purple-100 mb-6">{differentiators[activeFeature].description}</p>
                  <p className="text-purple-200 mb-6">{differentiators[activeFeature].details}</p>
                  <div className="flex items-center space-x-2 text-yellow-400 font-semibold">
                    <Star className="h-5 w-5 fill-current" />
                    <span>{differentiators[activeFeature].stats}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {differentiators.map((feature, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setActiveFeature(index);
                        setIsPlaying(false);
                      }}
                      className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                        activeFeature === index
                          ? 'border-white bg-white/20'
                          : 'border-white/30 hover:border-white/50 hover:bg-white/10'
                      }`}
                    >
                      {React.createElement(feature.icon, { className: "h-8 w-8 text-white mb-3" })}
                      <h4 className="font-semibold text-white text-left">{feature.title}</h4>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Unique Advantages</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how our innovative approach sets us apart from traditional learning platforms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {uniqueFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    {React.createElement(feature.icon, { className: "h-8 w-8 text-white" })}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 mb-4">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center space-x-2 text-sm text-gray-700">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">How We Compare</h2>
            <p className="text-xl text-gray-600">
              See the difference our innovative approach makes
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Feature</th>
                    <th className="px-6 py-4 text-center font-semibold">Visdom Waves</th>
                    <th className="px-6 py-4 text-center font-semibold">Others</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {comparisonData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-semibold text-gray-900">{item.feature}</div>
                          <div className="text-sm text-gray-600">{item.description}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {item.us === true ? (
                          <CheckCircle className="h-6 w-6 text-green-500 mx-auto" />
                        ) : item.us === false ? (
                          <div className="w-6 h-6 bg-red-100 rounded-full mx-auto flex items-center justify-center">
                            <div className="w-3 h-0.5 bg-red-500"></div>
                          </div>
                        ) : (
                          <span className="text-sm font-medium text-gray-600">{item.us}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {item.others === true ? (
                          <CheckCircle className="h-6 w-6 text-green-500 mx-auto" />
                        ) : item.others === false ? (
                          <div className="w-6 h-6 bg-red-100 rounded-full mx-auto flex items-center justify-center">
                            <div className="w-3 h-0.5 bg-red-500"></div>
                          </div>
                        ) : (
                          <span className="text-sm font-medium text-yellow-600">{item.others}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Success Stories</h2>
            <p className="text-xl text-gray-600">
              Hear from students who experienced the difference
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Experience the Difference Yourself
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto">
            Join thousands of students who have transformed their learning journey with our innovative platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-indigo-600 hover:bg-indigo-50 px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center space-x-2">
              <span>Start Free Trial</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-indigo-600 px-8 py-3 rounded-lg font-semibold transition-colors">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
