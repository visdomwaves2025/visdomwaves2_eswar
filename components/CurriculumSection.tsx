'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { ChevronDown, Check, SlidersHorizontal, GraduationCap } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import Autoplay from 'embla-carousel-autoplay';
import { Carousel, CarouselContent, CarouselItem } from './ui/carousel';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

type Curriculum = {
  id: string;
  name: string;
  logo: string;
};

type Language = {
  id: string;
  name: string;
  code: string;
};

const CURRICULUM_OPTIONS: Curriculum[] = [
  { id: 'state-board', name: 'State Board', logo: '/images/state-board.jpg' },
  { id: 'cbse', name: 'CBSE', logo: '/images/cbse.jpg' },
  { id: 'cisc', name: 'CISCE', logo: '/images/cisce.jpg' },
  { id: 'ib', name: 'IB', logo: '/images/ib.jpg' },
  { id: 'neet', name: 'NEET', logo: '/images/neet.jpg' },
  { id: 'jee', name: 'JEE', logo: '/images/jee.jpg' },
  { id: 'nios', name: 'NIOS', logo: '/images/nios.jpg' },
];

const LANGUAGE_OPTIONS: Language[] = [
  { id: 'en', name: 'English', code: 'EN' },
  { id: 'hi', name: 'हिंदी', code: 'HI' },
  { id: 'ta', name: 'தமிழ்', code: 'TA' },
  { id: 'te', name: 'తెలుగు', code: 'TE' },
  { id: 'kn', name: 'ಕನ್ನಡ', code: 'KN' },
  { id: 'ml', name: 'മലയാളം', code: 'ML' },
];

export function CurriculumSection() {
  const [selectedCurriculum, setSelectedCurriculum] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('');
  const [isPaused, setIsPaused] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true,
      align: 'start',
      dragFree: true,
      containScroll: 'trimSnaps',
    },
    [WheelGesturesPlugin(), Autoplay({ delay: 2000, stopOnInteraction: false })]
  );

  // Pause autoplay on hover or when interacting with the carousel
  const handleMouseEnter = useCallback(() => {
    if (emblaApi) emblaApi.plugins().autoplay?.stop();
    setIsPaused(true);
  }, [emblaApi]);

  const handleMouseLeave = useCallback(() => {
    if (emblaApi) emblaApi.plugins().autoplay?.play();
    setIsPaused(false);
  }, [emblaApi]);

  // Initialize autoplay
  useEffect(() => {
    if (emblaApi) {
      emblaApi.plugins().autoplay?.play();
      return () => emblaApi.plugins().autoplay?.stop();
    }
  }, [emblaApi]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCurriculum || !selectedLanguage) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset after animation
      setTimeout(() => {
        setSelectedCurriculum('');
        setSelectedLanguage('');
        setIsSuccess(false);
      }, 2000);
    }, 1500);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative border elements */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-pink-500 via-yellow-500 to-blue-500 opacity-70" style={{ top: '2px' }}></div>
      
      {/* Decorative corner elements */}
      <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-blue-500 rounded-tl-2xl"></div>
      <div className="absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-purple-500 rounded-tr-2xl"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 border-b-4 border-l-4 border-pink-500 rounded-bl-2xl"></div>
      <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-yellow-500 rounded-br-2xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Animated background elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute -left-20 -bottom-20 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        {/* Heading & Subheading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div 
            className="inline-block mb-4"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Personalized Learning
            </span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Your Learning Journey Starts Here
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select your preferred board and language to unlock a personalized learning experience
          </p>
        </motion.div>

        {/* Personalize Your Learning Card - Full Width */}
        <motion.div 
          ref={formRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-100 max-w-2xl mx-auto mb-16 relative overflow-hidden
                    before:absolute before:inset-0 before:rounded-2xl before:border-2 before:border-transparent before:bg-gradient-to-br before:from-blue-500/20 before:via-purple-500/20 before:to-pink-500/20 before:animate-border-pulse"
          style={{
            background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
            boxShadow: '20px 20px 60px #d9d9d9, -20px -20px 60px #ffffff',
          }}
        >
          {/* Glow effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl opacity-20 blur-xl"></div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
          
          <motion.div 
            className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl mb-6 mx-auto shadow-inner"
            animate={{ 
              rotate: [0, 5, -5, 5, 0],
            }}
            transition={{ 
              repeat: Infinity, 
              repeatType: "reverse",
              duration: 4,
              ease: "easeInOut"
            }}
          >
            <GraduationCap className="w-8 h-8 text-blue-600" />
          </motion.div>
          
          <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Personalize Your Learning
          </h3>
          <p className="text-gray-600 text-center mb-8">
            Choose your board and language to get started
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6 max-w-md mx-auto">
            <div className="relative group">
              <label htmlFor="curriculum" className="block text-sm font-medium text-gray-700 mb-2 ml-1">
                Select Your Board
              </label>
              <div className="relative">
                <select
                  id="curriculum"
                  value={selectedCurriculum}
                  onChange={(e) => setSelectedCurriculum(e.target.value)}
                  className="w-full pl-4 pr-10 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white transition-all duration-200 shadow-sm hover:border-blue-300 focus:outline-none"
                >
                  <option value="">Choose curriculum</option>
                  {CURRICULUM_OPTIONS.map((curriculum) => (
                    <option key={curriculum.id} value={curriculum.id}>
                      {curriculum.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div className="relative group">
              <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-2 ml-1">
                Select Language
              </label>
              <div className="relative">
                <select
                  id="language"
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="w-full pl-4 pr-10 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white transition-all duration-200 shadow-sm hover:border-blue-300 focus:outline-none"
                >
                  <option value="">Choose language</option>
                  {LANGUAGE_OPTIONS.map((language) => (
                    <option key={language.id} value={language.id}>
                      {language.name} ({language.code})
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center justify-center p-3 bg-green-50 text-green-700 rounded-lg"
                >
                  <Check className="w-5 h-5 mr-2" />
                  Preferences saved successfully!
                </motion.div>
              ) : (
                <motion.button
                  key="submit"
                  type="submit"
                  disabled={!selectedCurriculum || !selectedLanguage || isSubmitting}
                  className={`w-full py-3.5 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                    selectedCurriculum && selectedLanguage && !isSubmitting
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl'
                      : 'bg-gray-300 cursor-not-allowed'
                  } ${isSubmitting ? 'opacity-80' : ''}`}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    'Start Learning Now →'
                  )}
                </motion.button>
              )}
            </AnimatePresence>
          </form>
        </motion.div>

        {/* Supported Curriculum Carousel - Full Width */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative bg-white rounded-2xl p-8 shadow-2xl border-2 border-gray-100
                    before:absolute before:inset-0 before:rounded-2xl before:border-2 before:border-transparent before:bg-gradient-to-br before:from-blue-500/20 before:via-purple-500/20 before:to-pink-500/20 before:animate-border-pulse"
          style={{
            background: 'linear-gradient(145deg, #ffffff, #f8f9fa)',
            boxShadow: '20px 20px 60px #d9d9d9, -20px -20px 60px #ffffff',
          }}
        >
          {/* Decorative corner elements */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-blue-500 rounded-tl-xl"></div>
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-purple-500 rounded-tr-xl"></div>
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-pink-500 rounded-bl-xl"></div>
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-yellow-500 rounded-br-xl"></div>
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Trusted by Leading Educational Boards
            </h3>
            <p className="text-gray-500 max-w-2xl mx-auto">
              We partner with top educational boards to bring you the best learning experience
            </p>
          </div>
          
          <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} className="relative">
            {/* Gradient fade effect */}
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
            
            <Carousel 
              opts={{ 
                loop: true, 
                align: 'start', 
                dragFree: true, 
                containScroll: 'trimSnaps',
                slidesToScroll: 'auto',
              }} 
              plugins={[WheelGesturesPlugin(), Autoplay({ delay: 2000, stopOnInteraction: false })]}
              className="relative"
            >
              <CarouselContent className="py-4">
                {[...CURRICULUM_OPTIONS, ...CURRICULUM_OPTIONS].map((curriculum, index) => (
                  <CarouselItem key={`${curriculum.id}-${index}`} className="basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6 px-3">
                    <motion.div 
                      className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-center cursor-pointer hover:shadow-lg transition-all duration-300 h-full"
                      whileHover={{ 
                        y: -5,
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                      }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-lg flex items-center justify-center p-2 mb-3 shadow-inner">
                        <Image 
                          src={curriculum.logo} 
                          alt={`${curriculum.name} logo`} 
                          width={48} 
                          height={48} 
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-sm sm:text-base font-medium text-gray-800 text-center">
                        {curriculum.name}
                      </span>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
          
          <div className="mt-10 text-center">
            <p className="text-gray-500 text-sm">
              And many more educational boards and institutions
            </p>
          </div>
        </motion.div>
      </div>
      
      {/* Global styles for animations */}
      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        @keyframes border-pulse {
          0% { 
            border-color: rgba(99, 102, 241, 0.2);
            background-position: 0% 50%;
          }
          50% { 
            border-color: rgba(168, 85, 247, 0.4);
            background-position: 100% 50%;
          }
          100% { 
            border-color: rgba(236, 72, 153, 0.2);
            background-position: 0% 50%;
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animate-border-pulse {
          animation: border-pulse 8s ease-in-out infinite;
          background-size: 200% 200%;
        }
        
        /* Custom scrollbar for the carousel */
        .embla__container::-webkit-scrollbar {
          height: 6px;
        }
        
        .embla__container::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        
        .embla__container::-webkit-scrollbar-thumb {
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          border-radius: 10px;
        }
        
        .embla__container::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(90deg, #2563eb, #7c3aed);
        }
      `}</style>
    </section>
  );
}
