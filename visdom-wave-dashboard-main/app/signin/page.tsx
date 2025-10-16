"use client";

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { Eye, EyeOff, Smartphone, Camera, Mic, Lock, ChevronRight, Info, CheckCircle2, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
// Note: Avoid importing global CSS here; keep styles within Tailwind or CSS modules.

const mobileSchema = z.object({
  mobile: z.string().min(10, 'Please enter a valid mobile number'),
  pin: z.string().min(4, 'PIN must be 4 digits').max(4, 'PIN must be 4 digits')
});

type MobileForm = z.infer<typeof mobileSchema>;

export default function SignIn() {
  const [activeTab, setActiveTab] = useState<'mobile' | 'face' | 'voice'>('mobile');
  const [showPin, setShowPin] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'listening' | 'processing' | 'success'>('idle');
  const [transcript, setTranscript] = useState('');
  const [typingIndex, setTypingIndex] = useState(0);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [eqBars, setEqBars] = useState<number[]>(new Array(24).fill(8));
  const [wavePath, setWavePath] = useState<string>('');
  const [volume, setVolume] = useState(0);
  const [toast, setToast] = useState<{show: boolean; message: string; type: 'success' | 'error'}>({show: false, message: '', type: 'success'});
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const holdStartRef = useRef<number | null>(null);
  const stopTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const minListenMs = 900;
  const releaseGraceMs = 220;

  const { register, handleSubmit, formState: { errors } } = useForm<MobileForm>({
    resolver: zodResolver(mobileSchema)
  });

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isRecording) {
      interval = setInterval(() => setRecordingTime((t) => t + 1), 1000);
    } else {
      setRecordingTime(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording]);

  useEffect(() => {
    if (phase !== 'listening') {
      setTypingIndex(0);
      setTranscript('');
      return;
    }
    const target = 'Visdom Wave unlocks possibilities';
    const id = setInterval(() => {
      setTypingIndex((i: number) => {
        const next = Math.min(i + 1, target.length);
        setTranscript(target.slice(0, next));
        return next;
      });
    }, 60);
    return () => clearInterval(id);
  }, [phase]);

  const startListening = () => {
    setTranscript('');
    setPhase('listening');
    setIsRecording(true);
    if (stopTimeoutRef.current) {
      clearTimeout(stopTimeoutRef.current);
      stopTimeoutRef.current = null;
    }
    if (!holdStartRef.current) holdStartRef.current = Date.now();
    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
        const audioCtx: AudioContext = audioCtxRef.current ?? new AudioCtx();
        audioCtxRef.current = audioCtx;
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyserRef.current = analyser;
        dataArrayRef.current = dataArray;
        source.connect(analyser);

        const toPath = (values: number[], width: number, height: number) => {
          const n = values.length;
          const stepX = width / (n - 1);
          const points = values.map((v, i) => {
            const x = i * stepX;
            const y = height / 2 - (v / 255) * (height * 0.35);
            return { x, y };
          });
          let d = `M ${points[0].x},${points[0].y}`;
          for (let i = 0; i < n - 1; i++) {
            const p0 = points[Math.max(0, i - 1)];
            const p1 = points[i];
            const p2 = points[i + 1];
            const p3 = points[Math.min(n - 1, i + 2)];
            const cp1x = p1.x + (p2.x - p0.x) / 6;
            const cp1y = p1.y + (p2.y - p0.y) / 6;
            const cp2x = p2.x - (p3.x - p1.x) / 6;
            const cp2y = p2.y - (p3.y - p1.y) / 6;
            d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
          }
          return d;
        };

        const animate = () => {
          if (!analyserRef.current || !dataArrayRef.current) return;
          analyserRef.current.getByteFrequencyData(dataArrayRef.current);
          const bins = Array.from(dataArrayRef.current);
          const groups = 24;
          const step = Math.max(1, Math.floor(bins.length / groups));
          const heights: number[] = [];
          for (let i = 0; i < groups; i++) {
            const slice = bins.slice(i * step, (i + 1) * step);
            const avg = slice.reduce((a, b) => a + b, 0) / Math.max(1, slice.length);
            const h = 6 + (avg / 255) * 40;
            heights.push(h);
          }
          setEqBars(heights);
          const avgVol = bins.reduce((a, b) => a + b, 0) / (bins.length * 255);
          setVolume(avgVol);
          const timeArray = new Uint8Array(analyserRef.current.fftSize);
          analyserRef.current.getByteTimeDomainData(timeArray);
          setWavePath(toPath(Array.from(timeArray), 320, 80));
          rafRef.current = requestAnimationFrame(animate);
        };
        rafRef.current = requestAnimationFrame(animate);
      } catch (err) {
        console.warn('Microphone permission denied or unavailable', err);
      }
    })();
  };

  const stopListening = () => {
    setIsRecording(false);
    setPhase('processing');
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const stream = mediaStreamRef.current;
    stream?.getTracks().forEach((t) => t.stop());
    mediaStreamRef.current = null;
    setTimeout(() => {
      setPhase('success');
      setTimeout(() => setPhase('idle'), 1800);
    }, 1200);
  };

  const startHold = () => {
    if (phase !== 'listening') {
      holdStartRef.current = Date.now();
      startListening();
    }
  };

  const stopHold = () => {
    const startedAt = holdStartRef.current ?? Date.now();
    const elapsed = Date.now() - startedAt;
    const wait = Math.max(minListenMs - elapsed, releaseGraceMs, 0);
    if (stopTimeoutRef.current) clearTimeout(stopTimeoutRef.current);
    stopTimeoutRef.current = setTimeout(() => {
      holdStartRef.current = null;
      stopTimeoutRef.current = null;
      if (phase === 'listening') stopListening();
    }, wait);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const stream = mediaStreamRef.current;
      stream?.getTracks().forEach((t) => t.stop());
      audioCtxRef.current?.close().catch(() => {});
      analyserRef.current = null;
      dataArrayRef.current = null;
    };
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (activeTab !== 'voice') return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (phase === 'idle') startListening();
      } else if (e.code === 'Enter') {
        e.preventDefault();
        if (phase === 'idle') startListening();
        else if (phase === 'listening') stopListening();
      }
    };
    const up = (e: KeyboardEvent) => {
      if (activeTab !== 'voice') return;
      if (e.code === 'Space' && phase === 'listening') {
        e.preventDefault();
        stopListening();
      }
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [activeTab, phase]);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  const onSubmit = async (data: MobileForm) => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (data.mobile === '9966988369' && data.pin === '9392') {
      showToast('Login successful! Redirecting...', 'success');
      setTimeout(() => {
        window.location.href = '/user-panel';
      }, 1500);
    } else {
      showToast('Invalid credentials. Please try again.', 'error');
    }
    setIsSubmitting(false);
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-white p-4 md:p-6">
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
            Welcome Back
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-[#e8e8e8] mt-2 relative z-10"
          >
            Sign in to continue your learning journey
          </motion.p>
        </div>
        <div className="p-8 bg-gradient-to-br from-[#145374] to-[#5588a3]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="bg-white rounded-xl p-1.5 mb-8 grid grid-cols-3 gap-2 border border-[#5588a3]/20 shadow-md"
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
                className={`flex flex-col items-center justify-center py-3 px-1 rounded-lg text-sm font-medium transition-all ${activeTab === (tab.id as any)
                  ? 'bg-[#145374] text-white shadow-lg'
                  : 'text-[#00334e] bg-white/90 hover:bg-white/100'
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
                    <label className="text-sm font-medium text-[#000000]">Mobile Number</label>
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
                        <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
                        {errors.mobile.message as string}
                      </motion.p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-[#000000]">PIN</label>
                      <button type="button" className="text-xs text-[#000000] hover:text-[#ffffff] transition-colors font-medium">
                        Forgot PIN?
                      </button>
                    </div>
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
                        aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                      >
                        {showPin ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    {errors.pin && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-xs mt-1 flex items-center"
                      >
                        <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
                        {errors.pin.message as string}
                      </motion.p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-[#145374] to-[#00334e] hover:from-[#1e6a94] hover:to-[#145374] text-white py-4 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#145374] focus:ring-opacity-50 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none relative overflow-hidden group"
                  >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#5588a3]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="relative z-10 flex items-center justify-center">
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Signing In...</span>
                        </>
                      ) : (
                        <>
                          <span>Sign In</span>
                          <ChevronRight className="ml-2 h-5 w-5 opacity-70" />
                        </>
                      )}
                    </span>
                  </motion.button>

                  {/* Divider */}
                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-[#5588a3]/20"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-3 bg-white text-[#5588a3] font-medium">Or continue with</span>
                    </div>
                  </div>

                  {/* Google Sign In */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-700 font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#5588a3] focus:ring-opacity-30 transition-all duration-300 shadow-sm"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Continue with Google
                  </motion.button>

                  <div className="mt-6 text-center">
                    <p className="text-white text-sm">
                      Don&apos;t have an account?{' '}
                      <Link href="/user-panel/signup" className="text-white font-semibold hover:text-[#e8e8e8] transition-colors">
                        Sign up here
                      </Link>
                    </p>
                  </div>
                </form>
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
                          animate={{ opacity: 1, scale: 1.2 }}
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
                  {isRecording && (
                    <motion.div
                      initial={{ top: 0 }}
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
                      className="absolute left-0 right-0 h-0.5 bg-[#5588a3] shadow-[0_0_8px_rgba(85,136,163,0.8)] z-10"
                    />
                  )}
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
                    }, 3000);
                  }}
                  disabled={isRecording}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-[#145374] to-[#00334e] text-white py-4 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#145374] focus:ring-opacity-50 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none relative overflow-hidden group"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#5588a3]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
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
                        <span>Start scan</span>
                      </>
                    )}
                  </span>
                </motion.button>

                <div className="mt-6 text-center">
                  <p className="text-white text-sm">
                    Don&apos;t have an account?{' '}
                    <Link href="/user-panel/signup" className="text-white font-semibold hover:text-[#e8e8e8] transition-colors">
                      Sign up here
                    </Link>
                  </p>
                </div>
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
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full max-w-md mx-auto mb-6 overflow-hidden rounded-2xl p-8 shadow-[0_25px_70px_-20px_rgba(0,51,78,0.55)]"
                  style={{
                    transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                    transformStyle: 'preserve-3d'
                  }}
                  onMouseMove={(e) => {
                    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
                    const px = (e.clientX - rect.left) / rect.width;
                    const py = (e.clientY - rect.top) / rect.height;
                    const rx = (px - 0.5) * 8;
                    const ry = -(py - 0.5) * 8;
                    setTilt({ x: rx, y: ry });
                  }}
                  onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                >
                  <motion.div
                    className="absolute inset-0"
                    style={{ backgroundImage: 'linear-gradient(135deg, #00334e, #0f4463 40%, #145374)', backgroundSize: '200% 200%' }}
                    animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
                    transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
                  />

                  <div className="absolute top-3 right-3">
                    <div title="Your voice is processed securely for authentication" className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center shadow-inner border border-white/20 hover:bg白/20 transition-colors">
                      <Info className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="relative flex flex-col items-center justify-center">
                    <motion.div
                      className="relative w-28 h-28 mb-6 rounded-full border border-white/20 bg-[#0f2f45] flex items-center justify-center shadow-inner"
                      animate={phase === 'listening' ? { scale: [1, 1.04, 1], boxShadow: ['0 0 0 0 rgba(20,83,116,0.0)', '0 0 0 12px rgba(20,83,116,0.25)', '0 0 0 0 rgba(20,83,116,0.0)'] } : { scale: 1, boxShadow: '0 0 0 0 rgba(0,0,0,0)' }}
                      transition={{ repeat: phase === 'listening' ? Infinity : 0, duration: 1.6, ease: 'easeInOut' }}
                    >
                      <Mic className="h-9 w-9 text-white" />
                    </motion.div>

                    <div className="relative w-[320px] h-20 mb-3">
                      <svg width="320" height="80" viewBox="0 0 320 80" className="absolute inset-0">
                        <defs>
                          <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#5588a3" />
                            <stop offset="50%" stopColor="#e8e8e8" />
                            <stop offset="100%" stopColor="#145374" />
                          </linearGradient>
                        </defs>
                        <path d={wavePath || 'M0,40 L320,40'} fill="none" stroke="#00334e" strokeOpacity={0.35} strokeWidth={4.5} />
                        <path d={wavePath || 'M0,40 L320,40'} fill="none" stroke="url(#waveGrad)" strokeWidth={2.5} opacity={phase === 'listening' ? 0.95 : 0.6} />
                      </svg>
                    </div>

                    <div className="min-h-6 mt-2">
                      {phase === 'processing' && (
                        <div className="inline-flex items-center text-white/90 text-sm">
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Verifying…
                        </div>
                      )}
                      {phase === 'success' && (
                        <div className="inline-flex items-center text-[#e8e8e8] text-sm">
                          <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-400" /> Verified
                        </div>
                      )}
                      {phase === 'idle' && (
                        <div className="text-[#e8e8e8] text-sm">Ready to speak</div>
                      )}
                      {phase === 'listening' && (
                        <div className="text-[#e8e8e8] text-sm">
                          {transcript || 'Listening…'}
                          <span className="ml-1 inline-block w-2 h-4 bg-[#e8e8e8] animate-pulse align-[-1px]"></span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>

                <div className="space-y-4 px-2 mt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full bg-gradient-to-r from-[#145374] to-[#00334e] text-white py-4 rounded-xl font-semibold transition-all duration-300 shadow-md hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#145374] focus:ring-opacity-50 relative overflow-hidden group ${phase === 'listening' ? 'ring-2 ring-red-400/50' : ''}`}
                    onPointerDown={(e) => { (e.currentTarget as any).setPointerCapture?.((e as any).pointerId); startHold(); }}
                    onPointerUp={() => stopHold()}
                    onPointerLeave={() => phase === 'listening' && stopHold()}
                    onContextMenu={(e) => e.preventDefault()}
                  >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#5588a3]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="relative z-10 flex items-center justify-center">
                      {phase === 'listening' ? (
                        <>
                          <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse mr-2"></span>
                          <span>Listening...</span>
                        </>
                      ) : phase === 'processing' ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          <span>Verifying...</span>
                        </>
                      ) : phase === 'success' ? (
                        <>
                          <CheckCircle2 className="mr-2 h-5 w-5 text-emerald-400" />
                          <span>Verified</span>
                        </>
                      ) : (
                        <>
                          <Mic className="mr-2 h-5 w-5 opacity-70" />
                          <span>Hold to Speak</span>
                        </>
                      )}
                    </span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white text-[#145374] border border-gray-200 py-3.5 rounded-xl font-medium transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-200 focus:ring-opacity-50"
                    onClick={() => setActiveTab('mobile')}
                  >
                    <span className="flex items-center justify-center">
                      <Smartphone className="mr-2 h-5 w-5 opacity-70" />
                      <span>Try Another Method</span>
                    </span>
                  </motion.button>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-white text-sm">
                    Don&apos;t have an account?{' '}
                    <Link href="/user-panel/signup" className="text-white font-semibold hover:text-[#e8e8e8] transition-colors">
                      Sign up here
                    </Link>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`fixed bottom-8 right-8 p-4 pr-6 rounded-xl shadow-lg z-50 flex items-center space-x-3 ${
              toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
            }`}
          >
            <div className={`p-1.5 rounded-full ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
              {toast.type === 'success' ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <XCircle className="w-5 h-5" />
              )}
            </div>
            <div className="text-sm font-medium">{toast.message}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
