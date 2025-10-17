'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { Eye, EyeOff, Smartphone, Camera, Mic, Lock, ChevronRight, User, Mail, Phone } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const signupSchema = z.object({
  mobile: z.string().min(10, 'Please enter a valid mobile number'),
  pin: z.string().min(4, 'PIN must be 4 digits').max(4, 'PIN must be 4 digits'),
  confirmPin: z.string().min(4, 'Please confirm your PIN'),
  parentName: z.string().min(1, 'Parent name is required'),
  email: z.string().email('Please enter a valid email')
});

type SignupForm = z.infer<typeof signupSchema>;

export default function SignUp() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'mobile' | 'face' | 'voice'>('mobile');
  const [showPin, setShowPin] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema)
  });

  const onSubmit = async (data: SignupForm) => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    router.push('/dashboard');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#e8e8e8] to-white flex items-center justify-center p-4 md:p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,51,78,0.3)] overflow-hidden"
      >
        <div className="bg-gradient-to-r from-[#00334e] to-[#145374] p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB4PSIwIiB5PSIwIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSgzMCkiPjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIyIiBoZWlnaHQ9IjIiIGZpbGw9IiNmZmZmZmYiPjwvcmVjdD48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjcGF0dGVybikiPjwvcmVjdD48L3N2Zz4=')]"></div>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-3xl font-bold text-white relative z-10"
          >
            Create Account
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-[#e8e8e8] mt-2 relative z-10"
          >
            Join Visdom Waves with advanced authentication
          </motion.p>
        </div>
        
        <div className="p-8 bg-white">
          {/* Tab Navigation */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="bg-[#e8e8e8]/50 rounded-xl p-1.5 mb-8 grid grid-cols-3 gap-2 border border-[#5588a3]/10 shadow-inner"
          >
            {[
              { id: 'mobile', icon: <Smartphone className="h-4 w-4" />, label: 'Mobile + PIN' },
              { id: 'face', icon: <Camera className="h-4 w-4" />, label: 'Face ID' },
              { id: 'voice', icon: <Mic className="h-4 w-4" />, label: 'Voice ID' }
            ].map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`flex flex-col items-center justify-center py-3 px-1 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#145374] text-white shadow-lg'
                    : 'text-[#00334e] hover:bg-[#5588a3]/20'
                }`}
              >
                <span className="mb-1">{tab.icon}</span>
                <span className="text-xs">{tab.label}</span>
              </motion.button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            {activeTab === 'mobile' && (
              <motion.div 
                key="mobile-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="px-2 pb-6"
              >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#00334e]">Mobile Number</label>
                    <div className="relative group">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 text-[#5588a3] group-focus-within:text-[#145374] transition-colors duration-300">
                        <Smartphone className="h-5 w-5" />
                      </div>
                      <input
                        {...register('mobile')}
                        type="tel"
                        placeholder="Enter your mobile number"
                        className="w-full pl-14 pr-4 py-3.5 border border-[#5588a3]/20 rounded-xl bg-white text-[#00334e] placeholder-[#5588a3]/60 focus:outline-none focus:ring-2 focus:ring-[#145374] focus:border-[#145374] shadow-sm transition-all duration-300 hover:border-[#5588a3]/50"
                      />
                    </div>
                    {errors.mobile && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-xs mt-1 flex items-center"
                      >
                        {errors.mobile.message}
                      </motion.p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#00334e]">PIN</label>
                    <div className="relative group">
                      <input
                        {...register('pin')}
                        type={showPin ? 'text' : 'password'}
                        placeholder="Enter your 4-digit PIN"
                        maxLength={4}
                        className="w-full pl-14 pr-14 py-3.5 border border-[#5588a3]/20 rounded-xl bg-white text-[#00334e] placeholder-[#5588a3]/60 focus:outline-none focus:ring-2 focus:ring-[#145374] focus:border-[#145374] shadow-sm transition-all duration-300 hover:border-[#5588a3]/50"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 text-[#5588a3] group-focus-within:text-[#145374] transition-colors duration-300">
                        <Lock className="h-5 w-5" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowPin(!showPin)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 text-[#5588a3] hover:text-[#145374] transition-colors duration-300"
                      >
                        {showPin ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    {errors.pin && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-xs mt-1"
                      >
                        {errors.pin.message}
                      </motion.p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#00334e]">Parent Name</label>
                    <div className="relative group">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 text-[#5588a3]">
                        <User className="h-5 w-5" />
                      </div>
                      <input
                        {...register('parentName')}
                        type="text"
                        placeholder="Enter parent name"
                        className="w-full pl-14 pr-4 py-3.5 border border-[#5588a3]/20 rounded-xl bg-white text-[#00334e] placeholder-[#5588a3]/60 focus:outline-none focus:ring-2 focus:ring-[#145374] focus:border-[#145374] shadow-sm transition-all duration-300 hover:border-[#5588a3]/50"
                      />
                    </div>
                    {errors.parentName && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-xs mt-1"
                      >
                        {errors.parentName.message}
                      </motion.p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#00334e]">Email</label>
                    <div className="relative group">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center h-10 w-10 text-[#5588a3]">
                        <Mail className="h-5 w-5" />
                      </div>
                      <input
                        {...register('email')}
                        type="email"
                        placeholder="Enter email address"
                        className="w-full pl-14 pr-4 py-3.5 border border-[#5588a3]/20 rounded-xl bg-white text-[#00334e] placeholder-[#5588a3]/60 focus:outline-none focus:ring-2 focus:ring-[#145374] focus:border-[#145374] shadow-sm transition-all duration-300 hover:border-[#5588a3]/50"
                      />
                    </div>
                    {errors.email && (
                      <motion.p 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-xs mt-1"
                      >
                        {errors.email.message}
                      </motion.p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-[#145374] to-[#00334e] hover:from-[#1e6a94] hover:to-[#145374] text-white py-4 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#145374] focus:ring-opacity-50 disabled:opacity-70 disabled:cursor-not-allowed relative overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Creating Account...</span>
                        </>
                      ) : (
                        <>
                          <span>Create Account</span>
                          <ChevronRight className="ml-2 h-5 w-5 opacity-70" />
                        </>
                      )}
                    </span>
                  </motion.button>
                </form>

                <div className="mt-6 text-center">
                  <p className="text-[#00334e] text-sm">
                    Already have an account?{' '}
                    <Link 
                      href="/signin" 
                      className="text-[#145374] hover:text-[#5588a3] font-medium transition-colors"
                    >
                      Sign in here
                    </Link>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Face ID Tab */}
          <AnimatePresence mode="wait">
            {activeTab === 'face' && (
              <motion.div 
                key="face-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="px-2 pb-6"
              >
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="relative w-72 h-72 mx-auto mb-12 bg-gradient-to-br from-[#e8e8e8]/50 to-white rounded-3xl shadow-inner p-4"
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-48 h-48 rounded-full bg-white shadow-lg flex items-center justify-center border-4 border-[#e8e8e8]">
                      <div className="w-3 h-3 rounded-full bg-[#145374] animate-pulse"></div>
                      
                      {isRecording && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1.2, opacity: [0, 0.5, 0] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                          className="absolute inset-0 rounded-full border-2 border-[#5588a3]"
                        />
                      )}
                    </div>
                    
                    <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-[#145374] rounded-tl-2xl"></div>
                    <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-[#145374] rounded-tr-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-[#145374] rounded-bl-2xl"></div>
                    <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-[#145374] rounded-br-2xl"></div>
                  </div>
                  
                  <motion.p 
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -bottom-8 left-0 right-0 text-center text-sm text-[#00334e] font-medium"
                  >
                    {isRecording ? 'Scanning...' : 'Position your face within the frame'}
                  </motion.p>
                </motion.div>
              
                <motion.button
                  type="button"
                  onClick={() => {
                    setIsRecording(true);
                    setTimeout(() => {
                      setIsRecording(false);
                      router.push('/dashboard');
                    }, 3000);
                  }}
                  disabled={isRecording}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-[#145374] to-[#00334e] text-white py-4 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#145374] focus:ring-opacity-50 disabled:opacity-70 disabled:cursor-not-allowed relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {isRecording ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Scanning...</span>
                      </>
                    ) : (
                      <>
                        <Camera className="mr-2 h-5 w-5 opacity-70" />
                        <span>Start Face Scan</span>
                      </>
                    )}
                  </span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Voice ID Tab */}
          <AnimatePresence mode="wait">
            {activeTab === 'voice' && (
              <motion.div 
                key="voice-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="text-center px-2 pb-6"
              >
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="relative w-72 h-72 bg-gradient-to-br from-[#e8e8e8]/50 to-white rounded-3xl mx-auto mb-8 p-6 shadow-lg overflow-hidden border border-[#5588a3]/10"
                >
                  <div className="relative h-full flex flex-col items-center justify-center">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#145374] to-[#00334e] shadow-lg flex items-center justify-center mb-6"
                    >
                      {isRecording && (
                        <>
                          <motion.div 
                            initial={{ scale: 0.8, opacity: 0.8 }}
                            animate={{ scale: 1.5, opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
                            className="absolute inset-0 rounded-full border-2 border-[#5588a3]"
                          />
                          <motion.div 
                            initial={{ scale: 0.8, opacity: 0.8 }}
                            animate={{ scale: 1.8, opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 2, ease: "easeOut", delay: 0.3 }}
                            className="absolute inset-0 rounded-full border border-[#5588a3]"
                          />
                        </>
                      )}
                      
                      <motion.div
                        animate={isRecording ? { scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] } : {}}
                        transition={{ repeat: isRecording ? Infinity : 0, duration: 1 }}
                      >
                        <Mic className="h-10 w-10 text-white" />
                      </motion.div>
                    </motion.div>
                    
                    <div className="flex items-end justify-center space-x-1 h-16 w-full px-4">
                      {[1, 2, 3, 4, 5, 6, 7].map((bar) => (
                        <motion.div
                          key={bar}
                          className="w-2 bg-[#5588a3] rounded-t opacity-70"
                          animate={isRecording ? {
                            height: [
                              `${Math.random() * 20 + 10}%`,
                              `${Math.random() * 30 + 40}%`,
                              `${Math.random() * 20 + 10}%`
                            ]
                          } : { height: '10%' }}
                          transition={{
                            repeat: isRecording ? Infinity : 0,
                            duration: 0.5 + Math.random() * 0.5,
                            repeatType: "reverse"
                          }}
                        />
                      ))}
                    </div>
                    
                    <motion.p 
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="text-sm text-[#00334e] font-medium mt-6"
                    >
                      {isRecording ? 'Listening...' : 'Press and hold to speak'}
                    </motion.p>
                  </div>
                </motion.div>
                
                <motion.button
                  type="button"
                  onPointerDown={() => setIsRecording(true)}
                  onPointerUp={() => {
                    setIsRecording(false);
                    setTimeout(() => router.push('/dashboard'), 1000);
                  }}
                  onPointerLeave={() => setIsRecording(false)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-opacity-50 relative overflow-hidden group ${
                    isRecording 
                      ? 'bg-gradient-to-r from-red-500 to-red-600 text-white' 
                      : 'bg-gradient-to-r from-[#145374] to-[#00334e] text-white hover:shadow-xl'
                  }`}
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {isRecording ? (
                      <span>Release to stop</span>
                    ) : (
                      <>
                        <Mic className="mr-2 h-5 w-5 opacity-70" />
                        <span>Hold to Record Voice</span>
                      </>
                    )}
                  </span>
                </motion.button>
                
                <div className="mt-6 text-center">
                  <p className="text-[#00334e] text-sm">
                    Already have an account?{' '}
                    <Link 
                      href="/signin" 
                      className="text-[#145374] hover:text-[#5588a3] font-medium transition-colors"
                    >
                      Sign in here
                    </Link>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </main>
  );
}
