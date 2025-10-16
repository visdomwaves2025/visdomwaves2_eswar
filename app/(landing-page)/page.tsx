"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check, Play, Star, ChevronRight, Cpu, Headset, BarChart, Sparkles, Bot, Zap, MessageSquare, ChevronDown, MoreHorizontal, GraduationCap, CalendarClock, Compass, TrendingUp, LifeBuoy, Joystick, Award, AlarmClock, Route, Activity, ScrollText, Hourglass, Search, Globe2, Target, Box, MapPin, Map, BrainCircuit, LineChart, ThumbsUp, Users } from 'lucide-react';
import { StatCard } from '@/components/StatCard';
import { CurriculumSection } from '@/components/CurriculumSection';
import styles from './_components/PartnersSection.module.css';
import AdvancedStudentCarousel from '@/components/AdvancedStudentCarousel';
import BackToTopButton from '@/components/BackToTopButton';
import { Feature197 } from '@/components/Feature197';
import RotatingGlobe from '@/components/RotatingGlobe';

export default function Home() {
  useEffect(() => {
    // Add scroll performance optimizations
    const handleScroll = () => {
      // Throttle scroll events for better performance
      document.body.style.setProperty('--scroll-y', `${window.scrollY}px`);
    };

    // Use passive event listeners for better scroll performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Optimize for smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <main className="min-h-screen" style={{ willChange: 'auto' }}>

      {/* Hero Section */}
      <section className="bg-white py-12 sm:py-16 md:py-20 lg:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center mb-12 sm:mb-16">
            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8 text-gray-900 leading-tight">
                Empowering the Next Generation with <br className="hidden sm:inline" /> AI-Powered Education
              </h1>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-12 text-gray-600 max-w-2xl mx-auto lg:mx-0">
                Transforming learning experiences through personalized, adaptive education powered by artificial intelligence.
              </p>
              
              <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center lg:justify-start items-center">
                <button className="w-full xs:w-auto bg-green-500 hover:bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl">
                  Explore Features
                </button>
                <button className="w-full xs:w-auto border border-green-500 text-green-600 hover:bg-green-50 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-lg transition-colors">
                  Start Free Trial
                </button>
              </div>
            </div>

            {/* Right Column - Globe Component */}
            <div className="flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="relative scale-75 sm:scale-90 md:scale-100">
                <RotatingGlobe />
                {/* Decorative elements with improved positioning */}
                <div className="absolute -top-3 sm:-top-6 -right-3 sm:-right-6 w-4 sm:w-6 h-4 sm:h-6 bg-green-500 rounded-full opacity-30 animate-pulse"></div>
                <div className="absolute -bottom-4 sm:-bottom-8 -left-4 sm:-left-8 w-6 sm:w-8 h-6 sm:h-8 bg-blue-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 -right-6 sm:-right-12 w-3 sm:w-4 h-3 sm:h-4 bg-yellow-400 rounded-full opacity-25 animate-pulse delay-500"></div>
              </div>
            </div>
          </div>

          {/* Hero Carousel Section */}
          <div className="relative max-w-6xl mx-auto mb-6 sm:mb-8" data-aos="zoom-in" data-aos-delay="200">
            <AdvancedStudentCarousel />
          </div>

        </div>
      </section>

      {/* Service Solution Section */}
      <section className="bg-green-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center lg:items-stretch">
            <div className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
              <p className="text-green-300 font-medium mb-3 sm:mb-4 uppercase tracking-wide text-xs sm:text-sm">
                THE #1 EDUCATION SOLUTION
              </p>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 leading-tight">
                Powering 100,000+ of the best students of india
              </h2>
              <div className="flex flex-col xs:flex-row gap-3 sm:gap-4">
                <button className="w-full xs:w-auto bg-green-500 hover:bg-green-400 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transition-colors">
                  Try now
                </button>
                <button className="w-full xs:w-auto border border-white/30 hover:border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transition-colors">
                  Signup
                </button>
              </div>
            </div>
            
            <div className="relative w-full flex items-center justify-center lg:self-stretch px-4 sm:px-6 lg:px-0 pb-12 sm:pb-16 lg:pb-20">
              <div className="relative w-full h-full min-h-[200px] xs:min-h-[240px] sm:min-h-[280px] md:min-h-[320px] lg:min-h-[420px] overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 shadow-2xl">
                <video 
                  id="hero-video"
                  className="w-full h-full object-cover"
                  preload="metadata"
                  onClick={() => {
                    const video = document.getElementById('hero-video') as HTMLVideoElement;
                    const playButton = document.getElementById('play-button');
                    const coverPhoto = document.getElementById('cover-photo');
                    if (video && playButton && coverPhoto) {
                      if (video.paused) {
                        video.play();
                        playButton.style.display = 'none';
                        coverPhoto.style.display = 'none';
                      } else {
                        video.pause();
                        playButton.style.display = 'flex';
                        coverPhoto.style.display = 'block';
                      }
                    }
                  }}
                >
                  <source src="/Videos/long+video+new.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                
                <div 
                  id="cover-photo"
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat h-full w-full"
                  style={{ backgroundImage: 'url(/images/Hero carousel 3.jpg)' }}
                ></div>

                {/* Custom Play Button */}
                <div 
                  id="play-button"
                  className="absolute inset-0 flex items-center justify-center cursor-pointer group z-10 h-full w-full"
                  onClick={() => {
                    const video = document.getElementById('hero-video') as HTMLVideoElement;
                    const playButton = document.getElementById('play-button');
                    const coverPhoto = document.getElementById('cover-photo');
                    if (video && playButton && coverPhoto) {
                      video.play();
                      playButton.style.display = 'none';
                      coverPhoto.style.display = 'none';
                    }
                  }}
                >
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 sm:p-4 md:p-6 group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
                    <Play className="w-6 h-6 sm:w-8 sm:h-8 md:w-12 md:h-12 text-white ml-1" fill="currentColor" />
                  </div>
                </div>
                
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600 font-medium mb-6 sm:mb-8 uppercase tracking-wide text-xs sm:text-sm">
            OUR AWARD-WINNING SERVICE SOLUTION
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-gray-900">
            Recognized by industry leaders
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 items-center justify-items-center">
            <div className="bg-white p-3 sm:p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col items-center h-32 w-32 sm:h-36 sm:w-36 md:h-40 md:w-40 justify-center">
              <div className="h-12 w-16 sm:h-16 sm:w-20 md:h-20 md:w-28 flex items-center justify-center mb-2 sm:mb-3">
                <Image 
                  src="/images/Ncert.jpg" 
                  alt="NCERT Logo"
                  width={120}
                  height={80}
                  className="object-contain max-h-full max-w-full"
                />
              </div>
              <div className="text-xs sm:text-sm font-semibold text-gray-900 text-center">NCERT</div>
              <div className="text-xs text-gray-500 text-center hidden sm:block">Educational Partner</div>
            </div>
            <div className="bg-white p-3 sm:p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col items-center h-32 w-32 sm:h-36 sm:w-36 md:h-40 md:w-40 justify-center">
              <div className="h-12 w-16 sm:h-16 sm:w-20 md:h-20 md:w-28 flex items-center justify-center mb-2 sm:mb-3">
                <Image 
                  src="/images/niser-logo.jpg" 
                  alt="NISER Logo"
                  width={120}
                  height={80}
                  className="object-contain max-h-full max-w-full"
                />
              </div>
              <div className="text-xs sm:text-sm font-semibold text-gray-900 text-center">NISER</div>
              <div className="text-xs text-gray-500 text-center hidden sm:block">Research Institute</div>
            </div>
            <div className="bg-white p-3 sm:p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col items-center h-32 w-32 sm:h-36 sm:w-36 md:h-40 md:w-40 justify-center">
              <div className="h-12 w-16 sm:h-16 sm:w-20 md:h-20 md:w-28 flex items-center justify-center mb-2 sm:mb-3">
                <Image 
                  src="/images/cbse.jpg" 
                  alt="CBSE Logo"
                  width={120}
                  height={80}
                  className="object-contain max-h-full max-w-full"
                />
              </div>
              <div className="text-xs sm:text-sm font-semibold text-gray-900 text-center">CBSE</div>
              <div className="text-xs text-gray-500 text-center hidden sm:block">Education Board</div>
            </div>
            <div className="bg-white p-3 sm:p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col items-center h-32 w-32 sm:h-36 sm:w-36 md:h-40 md:w-40 justify-center">
              <div className="h-12 w-16 sm:h-16 sm:w-20 md:h-20 md:w-28 flex items-center justify-center mb-2 sm:mb-3">
                <Image 
                  src="/images/CISCE-1.png" 
                  alt="CISCE Logo"
                  width={120}
                  height={80}
                  className="object-contain max-h-full max-w-full"
                />
              </div>
              <div className="text-xs sm:text-sm font-semibold text-gray-900 text-center">CISCE</div>
              <div className="text-xs text-gray-500 text-center hidden sm:block">Education Council</div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Features Section */}
      <section className="bg-white py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-gray-900 leading-tight">
              Comprehensive Educational Features
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our innovative learning platform designed to transform education through AI-powered technology, comprehensive content, and engaging experiences.
            </p>
          </div>
          <Feature197 />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 bg-green-900 text-white rounded-xl sm:rounded-2xl mx-4 sm:mx-6 lg:mx-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl xs:text-3xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8">
            Reach every student expectations with us
          </h2>
          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center">
            <button className="w-full xs:w-auto bg-green-500 hover:bg-green-400 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transition-colors">
              Try for free
            </button>
            <button className="w-full xs:w-auto border border-white/30 hover:border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transition-colors">
              Get a demo
            </button>
          </div>
        </div>
      </section>

      {/* Parental Features Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
            <div>
              <p className="text-gray-600 font-medium mb-3 sm:mb-4 uppercase tracking-wide text-xs sm:text-sm">
                Features to explore for parents
              </p>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-gray-900 leading-tight">
              Unlocking Parental Insight and Control with us
              </h2>
              <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                You'll save time and money with Zendesk. But don't take it from us; take it from Forrester. Their Total Economic Impact™ (TEI) study showed 301% return on investment over three years.
              </p>
              <button className="text-gray-900 font-semibold underline hover:no-underline text-sm sm:text-base">
                Read the full study
              </button>
            </div>
            
            <div className="space-y-6 sm:space-y-8">
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">Comprehensive Progress Tracking</h3>
                  <p className="text-sm sm:text-base text-gray-600">Monitor your child's progress in academics, sports, and other activities.
                  Access detailed insights into their achievements, ensuring you're always in the loop.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">Introducing the Parents Dashboard</h3>
                  <p className="text-sm sm:text-base text-gray-600">Gain access to a centralized Parents Dashboard providing analytics on various aspects of your child's learning journey.
                  Track the videos watched, time spent on the platform, and other key metrics to better understand your child's engagement.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">Remote Content Control</h3>
                  <p className="text-sm sm:text-base text-gray-600">Exercise control over the content your child accesses on their device.
                  Utilize the intuitive Parent App to set restrictions and guidelines remotely, ensuring a safe and enriching online experience.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16 text-center">
            <div>
              <div className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-1 sm:mb-2">100,000+</div>
              <div className="text-xs sm:text-sm font-semibold text-gray-600 mb-1">Student</div>
              <div className="text-xs text-gray-500">We are ready to serve them</div>
            </div>
            <div>
              <div className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-1 sm:mb-2">100k+</div>
              <div className="text-xs sm:text-sm font-semibold text-gray-600 mb-1">Hours</div>
              <div className="text-xs text-gray-500">Content created</div>
            </div>
            <div>
              <div className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-1 sm:mb-2">1500+</div>
              <div className="text-xs sm:text-sm font-semibold text-gray-600 mb-1">Cities</div>
              <div className="text-xs text-gray-500">We are placing ourself across India</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-600 font-medium mb-8 sm:mb-12 uppercase tracking-wide text-xs sm:text-sm">
            LEADER'S VOICES
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <Image 
                src="/images/Rakesh sharma.png" 
                alt="Rakesh Sharma"
                width={600}
                height={400}
                className="w-full h-auto object-cover rounded-xl sm:rounded-2xl"
              />
            </div>
            
            <div className="order-1 lg:order-2">
              <blockquote className="text-lg xs:text-xl sm:text-2xl md:text-3xl font-medium text-gray-900 mb-6 sm:mb-8 leading-relaxed">
                "We are committed to transforming education through innovative technology that makes learning more engaging, accessible, and effective for students across India."
              </blockquote>
              
              <div className="mb-4 sm:mb-6">
                <div className="font-semibold text-gray-900 text-base sm:text-lg">Rakesh Sharma</div>
                <div className="text-gray-600 text-sm sm:text-base">former Indian Air Force officer &amp; Cosmonaut</div>
              </div>
            </div>
          </div>
          
          {/* Company logos */}
          <div className="mt-12 sm:mt-16 text-center">
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 opacity-60">
              <div className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-gray-400">Wipro Limited</div>
              <div className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-gray-400">Bharti Airtel</div>
              <div className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-gray-400">Infosys</div>
              <div className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-gray-400">IAN Group</div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center bg-green-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-white">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Parents Voice</h2>
              <p className="text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                We invite you to think bigger about your children's education future, empowering you to deliver exceptional educational knowledge to your children.
              </p>
              <button className="w-full xs:w-auto bg-green-500 hover:bg-green-400 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transition-colors">
                Read our story
              </button>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 border border-white/20">
                <h3 className="text-base sm:text-lg font-semibold mb-2">Meera Patel</h3>
                <p className="text-white/90 mb-3 sm:mb-4 text-sm sm:text-base">"Managing two children's education was challenging until we found Visdom waves. The platform adapts to each child's learning style and keeps them motivated."</p>
                <button className="text-white underline hover:no-underline text-sm sm:text-base">Read more</button>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 border border-white/20">
                <h3 className="text-base sm:text-lg font-semibold mb-2">Priya Sharma</h3>
                <p className="text-white/90 mb-3 sm:mb-4 text-sm sm:text-base">"The interactive simulations and real-time progress tracking give me complete visibility into my daughter's learning journey. She's more engaged and confident than ever before."</p>
                <button className="text-white underline hover:no-underline text-sm sm:text-base">Read more</button>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-4 sm:p-6 border border-white/20">
                <h3 className="text-base sm:text-lg font-semibold mb-2">Rajesh Kumar</h3>
                <p className="text-white/90 mb-3 sm:mb-4 text-sm sm:text-base">"Visdom waves has transformed my son's learning experience. The AI-powered personalized lessons have helped him understand complex concepts easily. His grades have improved significantly!"</p>
                <button className="text-white underline hover:no-underline text-sm sm:text-base">Read more</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore the Tapestry of Time - Modern Redesign */}
      {/* This section is currently empty */}

      {/* Watch How Wisdom waves Works */}
      {/* This section is currently empty */}


      {/* Why Choose Wisdom waves? Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <p className="text-gray-600 font-medium mb-3 sm:mb-4 uppercase tracking-wide text-xs sm:text-sm">
              WHY CHOOSE US
            </p>
            <h2 className="text-2xl xs:text-3xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-gray-900">
              Transform Your Learning Experience
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Experience the future of education with our innovative learning platform designed to help you succeed.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-500 rounded-xl flex items-center justify-center text-white mb-4 sm:mb-6">
                <Cpu className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">AI-Powered Learning</h3>
              <p className="text-sm sm:text-base text-gray-600">
                Personalized learning paths powered by advanced AI algorithms that adapt to your unique learning style and pace.
              </p>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-500 rounded-xl flex items-center justify-center text-white mb-4 sm:mb-6">
                <LifeBuoy className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">24/7 Support</h3>
              <p className="text-sm sm:text-base text-gray-600">
                Get help whenever you need it with our round-the-clock support from expert educators and AI tutors.
              </p>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-500 rounded-xl flex items-center justify-center text-white mb-4 sm:mb-6">
                <LineChart className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">Progress Tracking</h3>
              <p className="text-sm sm:text-base text-gray-600">
                Monitor your learning journey with detailed analytics and progress reports.
              </p>
            </div>
          </div>
          
          <div className="mt-12 sm:mt-16 bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">AI Learning Assistant</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">Your personalized learning companion that adapts to your needs and helps you achieve your educational goals.</p>
                
                <div className="bg-gray-50 p-4 sm:p-6 rounded-lg border border-gray-200 mb-4 sm:mb-6">
                  <div className="flex items-start space-x-2 sm:space-x-3">
                    <div className="flex-shrink-0 bg-green-500 p-1.5 sm:p-2 rounded-full">
                      <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1 flex items-center text-sm sm:text-base">
                        AI Recommendation
                        <span className="ml-1 sm:ml-2 px-1.5 sm:px-2 py-0.5 bg-green-100 text-green-600 text-xs font-medium rounded-full">New</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600">Based on your progress, we recommend focusing on <span className="font-medium text-green-600">Machine Learning</span> concepts next.</p>
                    </div>
                  </div>
                </div>
                
                <div className="mb-4 sm:mb-6">
                  <div className="flex justify-between items-center mb-2 sm:mb-3">
                    <h4 className="text-xs sm:text-sm font-semibold text-gray-700">Weekly Progress</h4>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">85% Complete</span>
                  </div>
                  <div className="h-1.5 sm:h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-green-500" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 sm:p-6 rounded-lg border border-gray-200">
                <h4 className="text-xs sm:text-sm font-semibold text-gray-700 mb-3 sm:mb-4">Student Success Story</h4>
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold text-sm sm:text-lg">
                    JD
                  </div>
                  <div>
                    <p className="text-gray-700 mb-2 italic text-sm sm:text-base">&ldquo;Wisdom waves transformed how I learn. The AI tutor helped me understand complex topics in half the time!&rdquo;</p>
                    <div className="flex items-center">
                      <p className="text-xs sm:text-sm font-medium text-gray-600">John D.</p>
                      <span className="mx-1 sm:mx-1.5 text-gray-400">•</span>
                      <p className="text-xs sm:text-sm text-gray-500">Computer Science Student</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 sm:mt-12 text-center">
            <button className="w-full xs:w-auto bg-green-500 hover:bg-green-400 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold transition-colors">
              Start Learning Today
            </button>
          </div>
        </div>
      </section>


      {/* Our Partners Section removed for now */}

      {/* Back to top */}
      <BackToTopButton />
    </main>
  );
}