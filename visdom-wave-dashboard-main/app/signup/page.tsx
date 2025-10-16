'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Eye, EyeOff, Calendar, Camera, Mic, Check, User, Mail, Phone, MapPin, School, Book, Globe, Home } from 'lucide-react';
import './animations.css';


// Step schemas
const step1Schema = z.object({
  mobile: z.string().min(10, 'Please enter a valid mobile number')
});

const step2Schema = z.object({
  pin: z.string().min(4, 'PIN must be 4 digits').max(4, 'PIN must be 4 digits'),
  confirmPin: z.string()
}).refine((data) => data.pin === data.confirmPin, {
  message: "PINs don't match",
  path: ["confirmPin"]
});

const step3Schema = z.object({
  parentName: z.string().min(1, 'Name is required'),
  parentSurname: z.string().min(1, 'Surname is required'),
  alternateMobile: z.string().optional(),
  email: z.string().email('Please enter a valid email'),
  address: z.string().min(1, 'Address is required'),
  country: z.string().min(1, 'Country is required'),
  state: z.string().min(1, 'State is required'),
  city: z.string().min(1, 'City is required'),
  district: z.string().min(1, 'District is required'),
  motherTongue: z.string().min(1, 'Mother tongue is required')
});

const step6Schema = z.object({
  childName: z.string().min(1, 'Child name is required'),
  dob: z.string().min(1, 'Date of birth is required'),
  gender: z.string().min(1, 'Gender is required'),
  class: z.string().min(1, 'Class is required'),
  syllabus: z.string().min(1, 'Syllabus is required'),
  schoolName: z.string().min(1, 'School name is required'),
  medium: z.string().min(1, 'Medium of instruction is required'),
  firstLanguage: z.string().min(1, 'First language is required'),
  secondLanguage: z.string().optional(),
  thirdLanguage: z.string().optional(),
  childPin: z.string().min(4, 'PIN must be 4 digits').max(4, 'PIN must be 4 digits'),
  confirmChildPin: z.string(),
  agreeToTerms: z.boolean().refine(val => val === true, 'You must agree to terms and conditions')
}).refine((data) => data.childPin === data.confirmChildPin, {
  message: "PINs don't match",
  path: ["confirmChildPin"]
});

type Step1Form = z.infer<typeof step1Schema>;
type Step2Form = z.infer<typeof step2Schema>;
type Step3Form = z.infer<typeof step3Schema>;
type Step6Form = z.infer<typeof step6Schema>;

export default function SignUp() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPin, setShowPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);
  const [showChildPin, setShowChildPin] = useState(false);
  const [showConfirmChildPin, setShowConfirmChildPin] = useState(false);
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [animationDirection, setAnimationDirection] = useState('forward');

  // Forms for different steps
  const step1Form = useForm<Step1Form>({
    resolver: zodResolver(step1Schema),
    mode: 'onChange'
  });
  const step2Form = useForm<Step2Form>({
    resolver: zodResolver(step2Schema),
    mode: 'onChange'
  });
  const step3Form = useForm<Step3Form>({
    resolver: zodResolver(step3Schema),
    mode: 'onChange'
  });
  const step6Form = useForm<Step6Form>({
    resolver: zodResolver(step6Schema),
    mode: 'onChange'
  });

  const totalSteps = 4; // Reduced from 6 to 4 steps

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setAnimationDirection('forward');
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 50);
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setAnimationDirection('backward');
      setTimeout(() => {
        setCurrentStep(currentStep - 1);
      }, 50);
    }
  };

  const onStep1Submit = async (data: Step1Form) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    setFormData(prev => ({ ...prev, ...data }));
    setIsSubmitting(false);
    nextStep();
  };

  const onStep2Submit = async (data: Step2Form) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    setFormData(prev => ({ ...prev, ...data }));
    setIsSubmitting(false);
    nextStep();
  };

  const onStep3Submit = async (data: Step3Form) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    setFormData(prev => ({ ...prev, ...data }));
    setIsSubmitting(false);
    // Skip to step 6 (which is now step 4 in the UI)
    setCurrentStep(4);
  };

  const onStep6Submit = async (data: Step6Form) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1200));
    const finalData = { ...formData, ...data };
    console.log('Registration completed:', finalData);
    setIsSubmitting(false);
    // Handle final submission
  };

  // Focus first input on step change
  useEffect(() => {
    const focusableElements = document.querySelectorAll('input, select, textarea');
    if (focusableElements.length > 0) {
      setTimeout(() => {
        (focusableElements[0] as HTMLElement).focus();
      }, 300);
    }
  }, [currentStep]);

  function ProgressStepper({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) {
    const stepTitles = ['Mobile', 'Security', 'Parent Info', 'Child Info'];

    return (
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4 px-2">
          {[...Array(totalSteps)].map((_, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 progress-step ${index + 1 < currentStep
                  ? 'bg-[#00334e] text-white shadow-lg border-2 border-[#e8e8e8]/50 progress-step-complete'
                  : index + 1 === currentStep
                    ? 'bg-gradient-to-r from-[#145374] to-[#5588a3] text-white shadow-lg border-2 border-[#e8e8e8]/50 progress-step-active'
                    : 'bg-[#e8e8e8] text-[#00334e] border-2 border-[#5588a3]/30'
                  }`}
              >
                {index + 1 < currentStep ? (
                  <Check className="h-5 w-5 text-white" />
                ) : (
                  <span className="font-semibold">{index + 1}</span>
                )}
              </div>
              <span
                className="text-xs mt-2 font-medium text-white"
              >
                {stepTitles[index]}
              </span>
            </div>
          ))}
        </div>

        <div className="relative mt-2">
          <div className="absolute top-1/2 left-0 right-0 h-2 bg-[#e8e8e8] rounded-full -translate-y-1/2"></div>
          <div
            className="absolute top-1/2 left-0 h-2 rounded-full bg-gradient-to-r from-[#00334e] to-[#5588a3] -translate-y-1/2 transition-all duration-500 shadow-md"
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          ></div>

          {/* Progress dots */}
          {[...Array(totalSteps)].map((_, index) => (
            <div
              key={index}
              className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-all duration-300 ${index + 1 <= currentStep
                ? 'bg-[#00334e] border-2 border-white shadow-md'
                : 'bg-white border-2 border-[#5588a3]/30'
                }`}
              style={{ left: `calc(${(index / (totalSteps - 1)) * 100}% - ${index === 0 ? '0px' : index === totalSteps - 1 ? '16px' : '8px'})` }}
            ></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-b from-white to-[#e8e8e8]/30 p-4 sm:p-6">
      {/* Main container with max width and centered content */}
      <div className="w-full max-w-md mx-auto">
        {/* Background decorative elements */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-r from-[#00334e]/10 to-[#145374]/10 -skew-y-6 transform-gpu"></div>
          <div className="absolute bottom-0 right-0 w-full h-64 bg-gradient-to-l from-[#00334e]/10 to-[#145374]/10 skew-y-6 transform-gpu"></div>
          <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-[#5588a3]/10 blur-2xl"></div>
          <div className="absolute bottom-20 left-20 w-40 h-40 rounded-full bg-[#00334e]/10 blur-3xl"></div>
        </div>

        {/* Signup Card */}
        <div className="w-full bg-gradient-to-br from-[#00334e] to-[#39718f] rounded-2xl shadow-xl overflow-hidden border border-[#5588a3]/10 transform transition-all duration-300 hover:shadow-2xl">
          {/* Header */}
          <div className="bg-gradient-to-br from-[#00334e] to-[#0c4664] p-6 sm:p-8 text-center relative overflow-hidden">
            {/* Animated header background */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-white/10 blur-xl"></div>
                <div className="absolute bottom-10 right-10 w-24 h-24 rounded-full bg-white/10 blur-xl"></div>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-white">Create Your Account</h1>
            <p className="text-[#e8e8e8] text-sm mt-2 max-w-xs mx-auto">Join Visdom Wave today and start your learning journey</p>
          </div>

          <div className="px-8 pt-8 bg-transparent">
            <ProgressStepper currentStep={currentStep} totalSteps={totalSteps} />
          </div>

          {/* Lower body with subtle theme gradient */}
          <div className="px-8 pb-8 pt-6 bg-transparent">

            {/* Step 1: Mobile Number */}
            <div className={`${currentStep === 1 ? 'block' : 'hidden'}`}>
              <div className="form-group space-y-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#00334e] to-[#145374] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Phone className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#ffffff]">Get Started</h2>
                  <p className="text-[#e8e8e8] text-sm mt-1 max-w-xs mx-auto">We&apos;ll send you a verification code to your mobile number</p>
                </div>

                <form onSubmit={step1Form.handleSubmit(onStep1Submit)} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#ffffff] flex items-center gap-2">
                      <Phone className="h-4 w-4" /> Mobile Number
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 w-14 flex items-center justify-center bg-[#00334e] text-white rounded-l-xl border-r border-[#5588a3]/30 group-focus-within:bg-[#145374] transition-colors duration-300">
                        <span className="text-sm font-medium">+91</span>
                      </div>
                      <input
                        {...step1Form.register('mobile')}
                        type="tel"
                        placeholder="Enter your mobile number"
                        className="w-full pl-16 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field"
                        maxLength={10}
                      />
                      <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                    </div>
                    {step1Form.formState.errors.mobile && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {step1Form.formState.errors.mobile.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#00334e] to-[#145374] hover:from-[#145374] hover:to-[#5588a3] text-white py-4 rounded-xl font-semibold transition-all duration-300 transform hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[#5588a3] focus:ring-opacity-50 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none flex items-center justify-center space-x-2 btn-primary"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <span>Continue</span>
                        <ChevronRight className="h-5 w-5 animate-pulse" />
                      </>
                    )}
                  </button>
                </form>

                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#e8e8e8]"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500 font-medium">Or sign up with</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-3 px-4 py-3.5 border border-[#e8e8e8] rounded-xl bg-white text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#145374] transition-all duration-300 transform hover:shadow-md hover:scale-[1.01] active:scale-[0.99]"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  Continue with Google
                </button>
              </div>
            </div>

            {/* Step 2: Parent PIN Setup */}
            <div className={`${currentStep === 2 ? 'block' : 'hidden'}`}>
              <div className="form-group space-y-6">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#00334e] to-[#145374] rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shine_2s_ease-in-out_infinite] -skew-x-12"></div>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-[#ffffff]">Secure Your Account</h2>
                  <p className="text-[#ffffff] text-sm mt-2 max-w-xs mx-auto">Create a 4-digit PIN to protect your account and keep your information safe</p>
                </div>

                <form onSubmit={step2Form.handleSubmit(onStep2Submit)} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#ffffff] flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      Create PIN
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 w-12 flex items-center justify-center bg-[#00334e] text-white rounded-l-xl border-r border-[#5588a3]/30 group-focus-within:bg-[#145374] transition-colors duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <input
                        {...step2Form.register('pin')}
                        type={showPin ? 'text' : 'password'}
                        placeholder="Enter 4-digit PIN"
                        maxLength={4}
                        className="w-full pl-14 pr-12 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPin(!showPin)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full text-gray-400 hover:text-[#00334e] hover:bg-gray-100 transition-all duration-200"
                        aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                      >
                        {showPin ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                      <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                    </div>
                    {step2Form.formState.errors.pin && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {step2Form.formState.errors.pin.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#ffffff] flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      Confirm PIN
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 w-12 flex items-center justify-center bg-[#00334e] text-white rounded-l-xl border-r border-[#5588a3]/30 group-focus-within:bg-[#145374] transition-colors duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <input
                        {...step2Form.register('confirmPin')}
                        type={showConfirmPin ? 'text' : 'password'}
                        placeholder="Re-enter 4-digit PIN"
                        maxLength={4}
                        className="w-full pl-14 pr-12 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPin(!showConfirmPin)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full text-gray-400 hover:text-[#00334e] hover:bg-gray-100 transition-all duration-200"
                        aria-label={showConfirmPin ? 'Hide PIN' : 'Show PIN'}
                      >
                        {showConfirmPin ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                      <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                    </div>
                    {step2Form.formState.errors.confirmPin && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {step2Form.formState.errors.confirmPin.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 mt-6 flex flex-col sm:flex-row justify-between gap-4">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex items-center justify-center gap-2 text-[#145374] hover:text-[#00334e] font-medium py-3 px-6 rounded-xl border-2 border-[#5588a3]/30 hover:border-[#5588a3] bg-white hover:bg-[#e8e8e8]/30 transition-all duration-300 transform hover:shadow-md active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#5588a3]/50"
                    >
                      <ChevronLeft className="h-5 w-5" /> Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-to-r from-[#00334e] to-[#145374] hover:from-[#145374] hover:to-[#5588a3] text-white py-4 rounded-xl font-semibold transition-all duration-300 transform hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[#5588a3] focus:ring-opacity-50 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none flex items-center justify-center space-x-2 btn-primary"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <span>Continue</span>
                          <ChevronRight className="h-5 w-5 animate-pulse" />
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* PIN Security Tips */}
                <div className="mt-6 p-4 bg-[#e8e8e8]/50 rounded-xl border border-[#5588a3]/20">
                  <h3 className="text-sm font-semibold text-[#00334e] flex items-center gap-2 mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    PIN Security Tips
                  </h3>
                  <ul className="text-xs text-gray-600 space-y-1 ml-6 list-disc">
                    <li>Use a PIN that&apos;s easy for you to remember but hard for others to guess</li>
                    <li>Don&apos;t use sequential numbers like 1234 or repeated digits like 1111</li>
                    <li>Never share your PIN with anyone outside your family</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Step 3: Parent Details */}
            {currentStep === 3 && (
              <form onSubmit={step3Form.handleSubmit(onStep3Submit)} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#ffffff] flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      First Name
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 w-12 flex items-center justify-center bg-[#00334e] text-white rounded-l-xl border-r border-[#5588a3]/30 group-focus-within:bg-[#145374] transition-colors duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                      </div>
                      <input
                        {...step3Form.register('parentName')}
                        type="text"
                        placeholder="Enter your first name"
                        className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field"
                      />
                      <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                    </div>
                    {step3Form.formState.errors.parentName && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {step3Form.formState.errors.parentName.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[#ffffff] flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      Last Name
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 w-12 flex items-center justify-center bg-[#00334e] text-white rounded-l-xl border-r border-[#5588a3]/30 group-focus-within:bg-[#145374] transition-colors duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <input
                        {...step3Form.register('parentSurname')}
                        type="text"
                        placeholder="Enter your last name"
                        className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field"
                      />
                      <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                    </div>
                    {step3Form.formState.errors.parentSurname && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {step3Form.formState.errors.parentSurname.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#ffffff] flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Email Address
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 w-12 flex items-center justify-center bg-[#00334e] text-white rounded-l-xl border-r border-[#5588a3]/30 group-focus-within:bg-[#145374] transition-colors duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <input
                      {...step3Form.register('email')}
                      type="email"
                      placeholder="Enter your email address"
                      className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field"
                    />
                    <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                  </div>
                  {step3Form.formState.errors.email && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {step3Form.formState.errors.email.message}
                    </p>
                  )}
                  {/* Address */}
                  <div className="mt-4">
                    <label htmlFor="address" className="text-sm font-medium text-[#ffffff] flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Address
                    </label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 w-12 flex items-center justify-center bg-[#00334e] text-white rounded-l-xl border-r border-[#5588a3]/30 group-focus-within:bg-[#145374] transition-colors duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <textarea
                        id="address"
                        {...step3Form.register('address')}
                        rows={3}
                        placeholder="Enter your full address"
                        className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field"
                      />
                      <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                    </div>
                  </div>
                  {step3Form.formState.errors.address && (
                    <p className="text-red-500 text-xs mt-1">{step3Form.formState.errors.address.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#ffffff]">Country</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <select
                        {...step3Form.register('country')}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                      >
                        <option value="">Select Country</option>
                        <option value="India">India</option>
                        <option value="USA">USA</option>
                        <option value="UK">UK</option>
                        <option value="Canada">Canada</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                    {step3Form.formState.errors.country && (
                      <p className="text-red-500 text-xs mt-1">{step3Form.formState.errors.country.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#ffffff]">State</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <input
                        {...step3Form.register('state')}
                        type="text"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="State"
                      />
                    </div>
                    {step3Form.formState.errors.state && (
                      <p className="text-red-500 text-xs mt-1">{step3Form.formState.errors.state.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#ffffff]">City</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <input
                        {...step3Form.register('city')}
                        type="text"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="City"
                      />
                    </div>
                    {step3Form.formState.errors.city && (
                      <p className="text-red-500 text-xs mt-1">{step3Form.formState.errors.city.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#ffffff]">District</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <input
                        {...step3Form.register('district')}
                        type="text"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="District"
                      />
                    </div>
                    {step3Form.formState.errors.district && (
                      <p className="text-red-500 text-xs mt-1">{step3Form.formState.errors.district.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#ffffff]">Mother Tongue</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <select
                        {...step3Form.register('motherTongue')}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                      >
                        <option value="">Select Mother Tongue</option>
                        <option value="Hindi">Hindi</option>
                        <option value="English">English</option>
                        <option value="Bengali">Bengali</option>
                        <option value="Tamil">Tamil</option>
                        <option value="Telugu">Telugu</option>
                        <option value="Marathi">Marathi</option>
                        <option value="Gujarati">Gujarati</option>
                        <option value="Kannada">Kannada</option>
                        <option value="Malayalam">Malayalam</option>
                        <option value="Punjabi">Punjabi</option>
                        <option value="Other">Other</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                    {step3Form.formState.errors.motherTongue && (
                      <p className="text-red-500 text-xs mt-1">{step3Form.formState.errors.motherTongue.message}</p>
                    )}
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                  >
                    <ChevronLeft className="h-5 w-5" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-[#00334e] hover:bg-[#145374] text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </form>
            )}

            {/* Step 4: Child Details */}
            {currentStep === 4 && (
              <div className="max-w-md w-full mx-auto">
                <div className="flex items-center justify-center mb-6">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#00334e] to-[#5588a3] flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    {/* Animated shine effect */}
                    <div className="absolute inset-0 rounded-full overflow-hidden">
                      <div className="absolute -inset-[100%] animate-[shine_2s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                    </div>
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-[#ffffff] mb-2 text-center">Child Details</h2>
                <p className="text-[#ffffff] text-center mb-6">Please provide your child&apos;s information</p>
                <form onSubmit={step6Form.handleSubmit(onStep6Submit)} className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="childName" className="block text-sm font-medium text-[#ffffff]">Child&apos;s Name</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#5588a3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <input
                        id="childName"
                        {...step6Form.register('childName')}
                        type="text"
                        placeholder="Enter child's full name"
                        className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field"
                      />
                      <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                    </div>
                    {step6Form.formState.errors.childName && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {step6Form.formState.errors.childName.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="dob" className="block text-sm font-medium text-[#ffffff]">Date of Birth</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#5588a3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <input
                          id="dob"
                          {...step6Form.register('dob')}
                          type="date"
                          className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field"
                        />
                        <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                      </div>
                      {step6Form.formState.errors.dob && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          {step6Form.formState.errors.dob.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="gender" className="block text-sm font-medium text-[#ffffff]">Gender</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#5588a3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <select
                          id="gender"
                          {...step6Form.register('gender')}
                          className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field appearance-none"
                        >
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                      </div>
                      {step6Form.formState.errors.gender && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          {step6Form.formState.errors.gender.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="class" className="block text-sm font-medium text-[#ffffff]">Class</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#5588a3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        </div>
                        <select
                          id="class"
                          {...step6Form.register('class')}
                          className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field appearance-none"
                        >
                          <option value="">Select Class</option>
                          <option value="1">Class 1</option>
                          <option value="2">Class 2</option>
                          <option value="3">Class 3</option>
                          <option value="4">Class 4</option>
                          <option value="5">Class 5</option>
                          <option value="6">Class 6</option>
                          <option value="7">Class 7</option>
                          <option value="8">Class 8</option>
                          <option value="9">Class 9</option>
                          <option value="10">Class 10</option>
                          <option value="11">Class 11</option>
                          <option value="12">Class 12</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                      </div>
                      {step6Form.formState.errors.class && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          {step6Form.formState.errors.class.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="syllabus" className="block text-sm font-medium text-[#ffffff]">Syllabus</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#5588a3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <select
                          id="syllabus"
                          {...step6Form.register('syllabus')}
                          className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field appearance-none"
                        >
                          <option value="">Select Syllabus</option>
                          <option value="CBSE">CBSE</option>
                          <option value="ICSE">ICSE</option>
                          <option value="State Board">State Board</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                      </div>
                      {step6Form.formState.errors.syllabus && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          {step6Form.formState.errors.syllabus.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="schoolName" className="block text-sm font-medium text-[#ffffff]">School Name</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#5588a3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <input
                        id="schoolName"
                        {...step6Form.register('schoolName')}
                        type="text"
                        placeholder="Enter school name"
                        className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field"
                      />
                      <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                    </div>
                    {step6Form.formState.errors.schoolName && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {step6Form.formState.errors.schoolName.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="medium" className="block text-sm font-medium text-[#ffffff]">Medium of Instruction</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#5588a3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                        </svg>
                      </div>
                      <select
                        id="medium"
                        {...step6Form.register('medium')}
                        className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field appearance-none"
                      >
                        <option value="">Select Medium of Instruction</option>
                        <option value="English">English</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Regional">Regional Language</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                      <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                    </div>
                    {step6Form.formState.errors.medium && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {step6Form.formState.errors.medium.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstLanguage" className="block text-sm font-medium text-[#ffffff]">First Language</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#5588a3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                          </svg>
                        </div>
                        <select
                          id="firstLanguage"
                          {...step6Form.register('firstLanguage')}
                          className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field appearance-none"
                        >
                          <option value="">Select First Language</option>
                          <option value="English">English</option>
                          <option value="Hindi">Hindi</option>
                          <option value="Regional">Regional</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                      </div>
                      {step6Form.formState.errors.firstLanguage && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          {step6Form.formState.errors.firstLanguage.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="secondLanguage" className="block text-sm font-medium text-[#ffffff]">Second Language</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#5588a3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                          </svg>
                        </div>
                        <select
                          id="secondLanguage"
                          {...step6Form.register('secondLanguage')}
                          className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field appearance-none"
                        >
                          <option value="">Select Second Language</option>
                          <option value="English">English</option>
                          <option value="Hindi">Hindi</option>
                          <option value="Regional">Regional</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="thirdLanguage" className="block text-sm font-medium text-[#ffffff]">Third Language</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#5588a3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                          </svg>
                        </div>
                        <select
                          id="thirdLanguage"
                          {...step6Form.register('thirdLanguage')}
                          className="w-full pl-14 pr-4 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field appearance-none"
                        >
                          <option value="">Select Third Language</option>
                          <option value="English">English</option>
                          <option value="Hindi">Hindi</option>
                          <option value="Regional">Regional</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                      </div>
                      {step6Form.formState.errors.thirdLanguage && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          {step6Form.formState.errors.thirdLanguage.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="confirmChildPin" className="block text-sm font-medium text-[#ffffff]">Confirm Child PIN</label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#5588a3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <input
                          id="confirmChildPin"
                          {...step6Form.register('confirmChildPin')}
                          type={showConfirmPin ? 'text' : 'password'}
                          placeholder="Confirm 4-digit PIN"
                          maxLength={4}
                          className="w-full pl-14 pr-12 py-4 border-2 border-[#e8e8e8] rounded-xl bg-white text-[#00334e] placeholder-gray-400 focus:outline-none focus:border-[#5588a3] focus:ring-2 focus:ring-[#5588a3]/30 transition-all duration-300 input-field"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPin(!showConfirmPin)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#5588a3] transition-colors"
                          aria-label={showConfirmPin ? 'Hide PIN' : 'Show PIN'}
                        >
                          {showConfirmPin ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                        <div className="absolute inset-0 rounded-xl pointer-events-none border-2 border-transparent group-focus-within:border-[#5588a3]/50 group-focus-within:shadow-lg transition-all duration-300"></div>
                      </div>
                      {step6Form.formState.errors.confirmChildPin && (
                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1 error-message">
                          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          {step6Form.formState.errors.confirmChildPin.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Photo and Voice Capture */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-[#ffffff]">Child&apos;s Photo</label>
                      <div className="bg-white border-2 border-dashed border-[#e8e8e8] rounded-xl p-6 text-center hover:border-[#5588a3] transition-colors group relative overflow-hidden">
                        <div className="w-32 h-32 bg-[#e8e8e8] rounded-xl mx-auto mb-4 flex items-center justify-center group-hover:bg-[#e8e8e8]/80 transition-colors">
                          <Camera className="h-12 w-12 text-[#5588a3]" />
                        </div>
                        <button
                          type="button"
                          className="bg-[#5588a3] hover:bg-[#145374] text-white px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center mx-auto space-x-2"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span>Capture Photo</span>
                        </button>
                        <div className="absolute inset-0 bg-gradient-to-r from-[#00334e]/5 to-[#5588a3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-[#ffffff]">Child&apos;s Voice</label>
                      <div className="bg-white border-2 border-dashed border-[#e8e8e8] rounded-xl p-6 text-center hover:border-[#5588a3] transition-colors group relative overflow-hidden">
                        <div className="w-32 h-32 bg-[#e8e8e8] rounded-xl mx-auto mb-4 flex items-center justify-center group-hover:bg-[#e8e8e8]/80 transition-colors">
                          <Mic className="h-12 w-12 text-[#5588a3]" />
                        </div>
                        <button
                          type="button"
                          className="bg-[#5588a3] hover:bg-[#145374] text-white px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center mx-auto space-x-2"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                          </svg>
                          <span>Record Voice</span>
                        </button>
                        <div className="absolute inset-0 bg-gradient-to-r from-[#00334e]/5 to-[#5588a3]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                    </div>
                  </div>

                  {/* Terms and Conditions */}
                  <div className="mt-2">
                    <div className="bg-white border-2 border-[#e8e8e8] rounded-xl p-5 transition-all duration-300 hover:shadow-md group">
                      <div className="flex items-start space-x-3">
                        <div className="relative">
                          <input
                            {...step6Form.register('agreeToTerms')}
                            id="agreeToTerms"
                            type="checkbox"
                            className="peer sr-only"
                          />
                          <div className="h-6 w-6 border-2 border-[#e8e8e8] rounded bg-white peer-checked:bg-[#5588a3] peer-checked:border-[#5588a3] transition-all duration-300 flex items-center justify-center">
                            <svg className="h-4 w-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <label htmlFor="agreeToTerms" className="absolute inset-0 cursor-pointer"></label>
                        </div>
                        <label htmlFor="agreeToTerms" className="text-sm text-[#00334e] cursor-pointer group-hover:text-[#145374] transition-colors duration-300">
                          I agree to the{' '}
                          <Link href="#" className="text-[#5588a3] hover:text-[#00334e] font-medium underline underline-offset-2">
                            Terms & Conditions
                          </Link>{' '}
                          and{' '}
                          <Link href="#" className="text-[#5588a3] hover:text-[#00334e] font-medium underline underline-offset-2">
                            Privacy Policy
                          </Link>
                        </label>
                      </div>
                    </div>
                    {step6Form.formState.errors.agreeToTerms && (
                      <p className="text-red-500 text-xs mt-2 flex items-center gap-1 error-message">
                        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {step6Form.formState.errors.agreeToTerms.message}
                      </p>
                    )}
                  </div>

                  <div className="flex space-x-4 mt-8">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 bg-[#e8e8e8] hover:bg-gray-300 text-[#00334e] py-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm hover:shadow group"
                    >
                      <ChevronLeft className="h-5 w-5 text-[#5588a3] group-hover:text-[#00334e] transition-colors duration-300" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-[#00334e] hover:bg-[#145374] text-white py-4 rounded-xl font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
                    >
                      <span>Complete Registration</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Sign In Link */}
          </div>
        </div>
        
        {/* Bottom Links */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Already have an account?{' '}
            <Link href="/signin" className="font-medium text-[#145374] hover:text-[#00334e] transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
