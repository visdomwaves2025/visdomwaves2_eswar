"use client";
import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { CheckCircle, Lightbulb, Target, Award, Rocket, Users, Globe, TrendingUp, Heart, Eye, Flag, Gem, Search, Brain, Code2, Compass, Sparkles, Wrench, PenTool, Code, Send, Trophy, Layers, CalendarDays, BadgeCheck, ShieldCheck, Flame, Cpu, Zap } from 'lucide-react';

export default function About() {
  const [position, setPosition] = useState(0);
  
  useEffect(() => {
    const animate = () => {
      setPosition(prev => (prev + 0.02) % (Math.PI * 2));
      requestAnimationFrame(animate);
    };
    
    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, []);
  
  const translateY = Math.sin(position) * 10; // 10px up and down
  
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">About Us</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              WELCOME TO VISDOM WAVES
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-gray-900">
                Don&apos;t limit yourself to learning
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Welcome to Visdom waves, where we&apos;re revolutionizing education for Industry 4.0. Founded by passionate educators and AI experts, we&apos;re dedicated to creating immersive, concept-based learning experiences. From AI to advanced robotics, we break the mold with game-changing simulations, and simulations, making education enjoyable. Our innovative tools empower students to thrive and excel, fostering an accessible way to learn for all. Join us on this journey of an adventure, and we&apos;re here to make it happen.
              </p>
              <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Get Started
              </button>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md">
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl">
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    transform: `translateY(${translateY}px)`,
                    transition: 'transform 0.1s ease-out'
                  }}>
                    <Image
                      src="/images/about-logo.png"
                      alt="About Visdom waves illustration"
                      fill
                      className="object-contain transition-all duration-700 hover:scale-105"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-gray-900">Our Vision & Mission</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Guiding principles that shape our journey and define our purpose.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center text-white mb-6 mx-auto">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Vision</h3>
              <p className="text-gray-600 leading-relaxed">A future where immersive, AI-driven learning empowers every student.</p>
            </div>
            {/* Card 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center text-white mb-6 mx-auto">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Mission</h3>
              <p className="text-gray-600 leading-relaxed">Deliver accessible, simulation‑first education for Industry 4.0.</p>
            </div>
            {/* Card 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center text-white mb-6 mx-auto">
                <Gem className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Values</h3>
              <p className="text-gray-600 leading-relaxed">Innovation, integrity, and impact in everything we build.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">How we turn ideas into reality, step by step</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Compass,
                title: "Discovery",
                description: "We begin by understanding your unique vision and challenges.",
                shape: "rounded-none",
                ring: "ring-green-500/40",
                gradient: "bg-green-500",
                iconClass: "text-white",
                badgeBg: "bg-green-500",
                containerSize: "w-20 h-20",
                hover: "group-hover:-translate-y-1"
              },
              {
                icon: PenTool,
                title: "Ideation",
                description: "Our team transforms problems into meaningful solutions.",
                shape: "rounded-none",
                ring: "ring-green-500/40",
                gradient: "bg-green-500",
                iconClass: "text-white",
                size: "h-9 w-9",
                badgeBg: "bg-green-500",
                containerSize: "w-20 h-20",
                hover: "group-hover:rotate-3"
              },
              {
                icon: Code,
                title: "Development",
                description: "We build robust, scalable solutions with cutting-edge technology.",
                shape: "rounded-none",
                ring: "ring-green-500/30",
                gradient: "bg-green-500",
                iconClass: "text-white",
                size: "h-11 w-11",
                badgeBg: "bg-green-500",
                containerSize: "w-20 h-20",
                hover: "group-hover:scale-105"
              },
              {
                icon: Send,
                title: "Launch",
                description: "We deploy your solution and ensure a smooth transition.",
                shape: "rounded-none",
                ring: "ring-green-500/50",
                gradient: "bg-green-500",
                iconClass: "text-white",
                size: "h-10 w-10",
                badgeBg: "bg-green-500",
                containerSize: "w-20 h-20",
                hover: "group-hover:-translate-y-0.5 group-hover:scale-[1.02]"
              }
            ].map((step, index) => (
              <div key={index} className="text-center relative group transition-transform">
                <div className={`absolute -top-2 -right-2 ${step.badgeBg} text-white text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center shadow-md`}>{String(index + 1).padStart(2, '0')}</div>
                <div className={`${step.containerSize ?? 'w-20 h-20'} mx-auto mb-6 flex items-center justify-center ${step.shape} ${step.gradient} ring-4 ${step.ring} shadow-lg transform ${step.hover ?? ''}` }>
                  {React.createElement(step.icon, { className: `${step.size ?? 'h-10 w-10'} ${step.iconClass}` })}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Milestones */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Milestones</h2>
            <p className="text-xl text-gray-600">Celebrating our journey and achievements along the way.</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Trophy,
                number: "25+",
                label: "Awards Won"
              },
              {
                icon: Layers,
                number: "150+",
                label: "Projects Completed"
              },
              {
                icon: Users,
                number: "50+",
                label: "Team Members"
              },
              {
                icon: CalendarDays,
                number: "5+",
                label: "Years Experience"
              }
            ].map((milestone, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center">
                {React.createElement(milestone.icon, { className: "h-12 w-12 text-green-500 mx-auto mb-4" })}
                <div className="text-4xl font-bold text-gray-900 mb-2">{milestone.number}</div>
                <div className="text-gray-600 font-medium">{milestone.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Drives Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">What Drives Us</h2>
            <p className="text-xl text-gray-600">Our core values that guide everything we do</p>
          </div>
          
          {/* Carousel Implementation */}
          <WhatDrivesUsCarousel />
        </div>
      </section>
    </main>
  );
}

const drives = [
  {
    icon: <Cpu className="h-8 w-8 text-white" />,
    title: 'Innovation',
    description: 'Constantly pushing boundaries with creative solutions',
    gradient: 'from-blue-500 to-cyan-400',
    bg: 'bg-blue-500/5'
  },
  {
    icon: <BadgeCheck className="h-8 w-8 text-white" />,
    title: 'Excellence',
    description: 'Delivering the highest quality in everything we do',
    gradient: 'from-purple-500 to-pink-500',
    bg: 'bg-purple-500/5'
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-white" />,
    title: 'Integrity',
    description: 'Building trust through transparency and honesty',
    gradient: 'from-emerald-500 to-teal-400',
    bg: 'bg-emerald-500/5'
  },
  {
    icon: <Zap className="h-8 w-8 text-white" />,
    title: 'Passion',
    description: 'Loving what we do and making an impact',
    gradient: 'from-amber-400 to-orange-500',
    bg: 'bg-amber-400/5'
  },
];

function WhatDrivesUsCarousel() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === drives.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev === 0 ? drives.length - 1 : prev - 1));
  }, []);

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="max-w-3xl mx-auto px-4">
      <div className="relative">
        <button 
          onClick={prevSlide}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-gray-900 p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300"
          aria-label="Previous slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <div className="relative overflow-hidden">
          <div className="px-16 py-12 bg-green-900 rounded-2xl min-h-[350px] flex items-center">
            {drives.map((drive, idx) => (
              <div 
                key={drive.title}
                className={`w-full transition-all duration-500 ${idx === current ? 'opacity-100' : 'opacity-0 absolute inset-0 flex flex-col items-center justify-center'}`}
              >
                <div className="flex justify-center mb-8">
                  <div className="relative group">
                    <div className={`absolute -inset-1 ${drive.gradient} rounded-full blur opacity-50 group-hover:opacity-75 transition duration-300`}></div>
                    <div className={`p-4 rounded-full bg-gradient-to-br ${drive.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                      {React.cloneElement(drive.icon, { className: 'h-6 w-6' })}
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 text-center">{drive.title}</h3>
                <p className="text-gray-200 max-w-md mx-auto text-center">{drive.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        <button 
          onClick={nextSlide}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-gray-900 p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300"
          aria-label="Next slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      
      <div className="flex justify-center mt-8 space-x-2">
        {drives.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === current ? 'bg-green-500 w-8' : 'bg-gray-400 hover:bg-gray-300'}`}
            aria-label={`Go to slide ${idx + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
}