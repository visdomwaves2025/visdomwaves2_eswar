'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const companyRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const hoverOpenTimeoutRef = useRef<number | null>(null);
  const hoverCloseTimeoutRef = useRef<number | null>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close Company dropdown on route changes
  useEffect(() => {
    setIsCompanyOpen(false);
  }, [pathname]);

  // Helpers for hover with small delay to avoid flicker
  const handleCompanyMouseEnter = () => {
    if (hoverCloseTimeoutRef.current) {
      window.clearTimeout(hoverCloseTimeoutRef.current);
      hoverCloseTimeoutRef.current = null;
    }
    if (!isCompanyOpen) {
      hoverOpenTimeoutRef.current = window.setTimeout(() => {
        setIsCompanyOpen(true);
      }, 120);
    }
  };

  const handleCompanyMouseLeave = () => {
    if (hoverOpenTimeoutRef.current) {
      window.clearTimeout(hoverOpenTimeoutRef.current);
      hoverOpenTimeoutRef.current = null;
    }
    hoverCloseTimeoutRef.current = window.setTimeout(() => {
      setIsCompanyOpen(false);
    }, 150);
  };

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (hoverOpenTimeoutRef.current) window.clearTimeout(hoverOpenTimeoutRef.current);
      if (hoverCloseTimeoutRef.current) window.clearTimeout(hoverCloseTimeoutRef.current);
    };
  }, []);

  return (
    <nav className="bg-white border-b border-gray-300 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                width={200}
                height={80}
                src="/images/Visdom Waves Logo.jpeg"
                alt="Visdom Waves Logo"
                className="h-8 sm:h-10 md:h-12 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link href="/" className="text-gray-700 hover:text-gray-900 transition-colors font-medium text-sm lg:text-base">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-gray-900 transition-colors font-medium text-sm lg:text-base">
              About
            </Link>
            {/* Company Dropdown */}
            <div
              className="relative"
              ref={companyRef}
              onMouseEnter={handleCompanyMouseEnter}
              onMouseLeave={handleCompanyMouseLeave}
            >
              <button
                type="button"
                onClick={() => {
                  if (hoverOpenTimeoutRef.current) window.clearTimeout(hoverOpenTimeoutRef.current);
                  if (hoverCloseTimeoutRef.current) window.clearTimeout(hoverCloseTimeoutRef.current);
                  setIsCompanyOpen(true);
                }}
                className="text-gray-700 hover:text-gray-900 transition-colors flex items-center gap-1 font-medium text-sm lg:text-base"
                aria-haspopup="menu"
                aria-expanded={isCompanyOpen}
              >
                Company
                <ChevronDown className="h-3 w-3 lg:h-4 lg:w-4" />
              </button>
              {isCompanyOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-lg shadow-lg bg-white border border-gray-200 py-2 z-50">
                  <Link href="/company/company-profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-gray-900" onClick={() => setIsCompanyOpen(false)}>Company Profile</Link>
                  <Link href="/company/vision-mission" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-gray-900" onClick={() => setIsCompanyOpen(false)}>Vision and Mission</Link>
                  <Link href="/company/goals" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-gray-900" onClick={() => setIsCompanyOpen(false)}>Goals</Link>
                  <Link href="/company/how-we-work" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-gray-900" onClick={() => setIsCompanyOpen(false)}>How we Work</Link>
                  <Link href="/company/csr" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-gray-900" onClick={() => setIsCompanyOpen(false)}>CSR</Link>
                  <Link href="/company/our-people" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-gray-900" onClick={() => setIsCompanyOpen(false)}>Our People</Link>
                  <Link href="/company/leadership" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-gray-900" onClick={() => setIsCompanyOpen(false)}>Leadership</Link>
                </div>
              )}
            </div>
            <Link href="/patents" className="text-gray-700 hover:text-gray-900 transition-colors font-medium text-sm lg:text-base">
              Patents
            </Link>
            <Link href="/parents" className="text-gray-700 hover:text-gray-900 transition-colors font-medium text-sm lg:text-base">
              Parents
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-gray-900 transition-colors font-medium text-sm lg:text-base">
              Contact
            </Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
            <Link 
              href="/signin" 
              className="text-gray-700 hover:text-gray-900 transition-colors font-medium text-sm lg:text-base"
            >
              Login
            </Link>
            <Link 
              href="/signup" 
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 lg:px-4 lg:py-2 rounded-lg transition-colors font-medium text-sm lg:text-base"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-gray-900 transition-colors p-2 -mr-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 max-h-screen overflow-y-auto">
              <Link 
                href="/" 
                className="block px-3 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors font-medium text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/about" 
                className="block px-3 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors font-medium text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              {/* Company accordion */}
              <button
                type="button"
                onClick={() => setIsCompanyOpen((o) => !o)}
                className="w-full text-left px-3 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors font-medium flex items-center justify-between text-base"
                aria-expanded={isCompanyOpen}
              >
                Company
                <ChevronDown className={`h-4 w-4 transition-transform ${isCompanyOpen ? 'rotate-180' : ''}`} />
              </button>
              {isCompanyOpen && (
                <div className="ml-4 space-y-1 bg-gray-50 rounded-lg">
                  <Link href="/company/company-profile" className="block px-3 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg" onClick={() => { setIsMenuOpen(false); setIsCompanyOpen(false); }}>Company Profile</Link>
                  <Link href="/company/vision-mission" className="block px-3 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg" onClick={() => { setIsMenuOpen(false); setIsCompanyOpen(false); }}>Vision and Mission</Link>
                  <Link href="/company/goals" className="block px-3 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg" onClick={() => { setIsMenuOpen(false); setIsCompanyOpen(false); }}>Goals</Link>
                  <Link href="/company/how-we-work" className="block px-3 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg" onClick={() => { setIsMenuOpen(false); setIsCompanyOpen(false); }}>How we Work</Link>
                  <Link href="/company/csr" className="block px-3 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg" onClick={() => { setIsMenuOpen(false); setIsCompanyOpen(false); }}>CSR</Link>
                  <Link href="/company/our-people" className="block px-3 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg" onClick={() => { setIsMenuOpen(false); setIsCompanyOpen(false); }}>Our People</Link>
                  <Link href="/company/leadership" className="block px-3 py-2.5 text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg" onClick={() => { setIsMenuOpen(false); setIsCompanyOpen(false); }}>Leadership</Link>
                </div>
              )}
              <Link 
                href="/patents" 
                className="block px-3 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors font-medium text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                Patents
              </Link>
              <Link 
                href="/parents" 
                className="block px-3 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors font-medium text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                Parents
              </Link>
              <Link 
                href="/contact" 
                className="block px-3 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors font-medium text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="border-t border-gray-200 my-2"></div>
              <Link 
                href="/signin" 
                className="block px-3 py-3 text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors font-medium text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <Link 
                href="/signup" 
                className="block px-3 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg mx-3 text-center transition-colors font-medium text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}