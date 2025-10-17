import Link from 'next/link';
import Image from 'next/image';
import { Globe, Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[#0a0a0a] via-[#0e0e0e] to-[#1a1a1a] text-gray-200 pt-24 pb-12 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          {/* Study Materials */}
          <div className="group">
            <h3 className="text-xl font-bold mb-6 text-white relative">
              Study Materials
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300"></div>
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/study-materials" className="text-gray-400 hover:text-blue-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  NCERT Textbooks
                </Link>
              </li>
              <li>
                <Link href="/study-materials" className="text-gray-400 hover:text-blue-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  NCERT Solutions
                </Link>
              </li>
              <li>
                <Link href="/study-materials" className="text-gray-400 hover:text-blue-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  CBSE Materials
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div className="group">
            <h3 className="text-xl font-bold mb-6 text-white relative">
              Community
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-green-500 to-teal-500 group-hover:w-full transition-all duration-300"></div>
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/learning-network" className="text-gray-400 hover:text-green-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  Learning Network
                </Link>
              </li>
              <li>
                <Link href="/discussion-forum" className="text-gray-400 hover:text-green-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  Discussion Forum
                </Link>
              </li>
              <li>
                <Link href="/study-groups" className="text-gray-400 hover:text-green-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  Study Groups
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-gray-400 hover:text-green-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="group">
            <h3 className="text-xl font-bold mb-6 text-white relative">
              Company
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-300"></div>
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-purple-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/what-makes-us-different" className="text-gray-400 hover:text-purple-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  What Makes Us Different?
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-400 hover:text-purple-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-gray-400 hover:text-purple-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  Partners
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="group">
            <h3 className="text-xl font-bold mb-6 text-white relative">
              Contact Us
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 group-hover:w-full transition-all duration-300"></div>
            </h3>
            
            {/* Address */}
            <div className="mb-6 p-4 bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm">
              <div className="flex items-start space-x-3 mb-3">
                <MapPin className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-300 leading-relaxed">
                  <p className="font-semibold text-white mb-1">Corporate Office:</p>
                  <p>Visdom waves Innovations Private Limited</p>
                  <p>Flat no : 102, A block</p>
                  <p>Prabhat Signature Apartment</p>
                  <p>Beside kalamandir, KPHB, kukatpally</p>
                  <p className="font-medium">500085</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 pt-3 border-t border-gray-700/50">
                <Mail className="w-4 h-4 text-orange-400" />
                <a href="mailto:info@visdomwavess.com" className="text-orange-400 hover:text-orange-300 transition-colors text-sm font-medium">
                  info@visdomwavess.com
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <ul className="space-y-3">
              <li>
                <Link href="/write-review" className="text-gray-400 hover:text-orange-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  Write Your Review
                </Link>
              </li>
              <li>
                <Link href="/support-center" className="text-gray-400 hover:text-orange-400 transition-all duration-200 flex items-center group/item">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-3 opacity-0 group-hover/item:opacity-100 transition-opacity"></span>
                  Support Center
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-700/20 to-transparent h-px"></div>
          <div className="pt-16 pb-8">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-8 lg:space-y-0">
              
              {/* Logo and Description */}
              <div className="flex flex-col items-center lg:items-start max-w-md">
                <Link href="/" className="group">
                  <div className="relative">
                    <Image
                      src="/images/Visdom Waves Logo.jpeg"
                      alt="Visdom Waves Logo"
                      width={320}
                      height={120}
                      className="h-20 w-auto object-contain mb-6 transition-transform group-hover:scale-105"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
                  </div>
                </Link>
                <p className="text-gray-300 text-sm text-center lg:text-left leading-relaxed">
                  Empowering the next generation with AI-powered education for a brighter future.
                </p>
              </div>

              {/* Social Media */}
              <div className="flex items-center space-x-6">
                <a href="#" className="group relative p-3 bg-gray-800/50 rounded-full border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300" aria-label="Facebook">
                  <Facebook className="h-5 w-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                  <div className="absolute inset-0 bg-blue-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-md"></div>
                </a>
                <a href="#" className="group relative p-3 bg-gray-800/50 rounded-full border border-gray-700/50 hover:border-sky-500/50 transition-all duration-300" aria-label="Twitter">
                  <Twitter className="h-5 w-5 text-gray-400 group-hover:text-sky-400 transition-colors" />
                  <div className="absolute inset-0 bg-sky-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-md"></div>
                </a>
                <a href="#" className="group relative p-3 bg-gray-800/50 rounded-full border border-gray-700/50 hover:border-pink-500/50 transition-all duration-300" aria-label="Instagram">
                  <Instagram className="h-5 w-5 text-gray-400 group-hover:text-pink-400 transition-colors" />
                  <div className="absolute inset-0 bg-pink-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-md"></div>
                </a>
                <a href="#" className="group relative p-3 bg-gray-800/50 rounded-full border border-gray-700/50 hover:border-blue-600/50 transition-all duration-300" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  <div className="absolute inset-0 bg-blue-600/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-md"></div>
                </a>
              </div>

              {/* Legal Links and Copyright */}
              <div className="flex flex-col items-center lg:items-end space-y-4">
                <div className="flex flex-wrap justify-center lg:justify-end gap-6">
                  <Link href="/privacy-policy" className="text-gray-400 hover:text-white text-sm transition-colors relative group">
                    Privacy Policy
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                  </Link>
                  <Link href="/terms-of-service" className="text-gray-400 hover:text-white text-sm transition-colors relative group">
                    Terms of Service
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                  </Link>
                  <Link href="/cookie-policy" className="text-gray-400 hover:text-white text-sm transition-colors relative group">
                    Cookie Policy
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                  </Link>
                </div>
                <p className="text-gray-500 text-xs font-medium">© 2025 Visdom waves. All rights reserved.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}