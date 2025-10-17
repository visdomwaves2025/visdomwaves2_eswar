"use client";
import React, { useState } from 'react';
import { Handshake, Users, Globe, Award, Target, CheckCircle, ArrowRight, Mail, Phone, Building, BookOpen, Briefcase, GraduationCap, Zap, Heart } from 'lucide-react';

export default function Partners() {
  const [activePartnerType, setActivePartnerType] = useState('all');

  const partnershipStats = [
    { icon: Handshake, number: "150+", label: "Active Partners" },
    { icon: Globe, number: "25+", label: "Countries" },
    { icon: Users, number: "500K+", label: "Students Reached" },
    { icon: Award, number: "95%", label: "Partner Satisfaction" }
  ];

  const partnerTypes = [
    {
      id: 'educational',
      title: 'Educational Institutions',
      description: 'Schools, colleges, and universities partnering to enhance their curriculum',
      icon: GraduationCap,
      color: 'from-blue-500 to-cyan-400',
      benefits: ['Curriculum integration', 'Teacher training', 'Student analytics', 'Custom content']
    },
    {
      id: 'corporate',
      title: 'Corporate Partners',
      description: 'Companies providing employee training and skill development programs',
      icon: Briefcase,
      color: 'from-purple-500 to-pink-500',
      benefits: ['Employee upskilling', 'Custom training modules', 'Progress tracking', 'Certification programs']
    },
    {
      id: 'technology',
      title: 'Technology Partners',
      description: 'Tech companies integrating our platform with their solutions',
      icon: Zap,
      color: 'from-green-500 to-teal-400',
      benefits: ['API integration', 'White-label solutions', 'Technical support', 'Co-development']
    },
    {
      id: 'content',
      title: 'Content Partners',
      description: 'Publishers and content creators enriching our educational library',
      icon: BookOpen,
      color: 'from-orange-500 to-red-500',
      benefits: ['Content licensing', 'Revenue sharing', 'Global distribution', 'Quality assurance']
    }
  ];

  const featuredPartners = [
    {
      name: "Delhi Public School",
      type: "educational",
      logo: "/images/partners/dps-logo.jpg",
      description: "Implementing AI-powered learning across 200+ schools nationwide",
      students: "50,000+",
      since: "2022",
      testimonial: "Visdom Waves has transformed how our students learn science and mathematics."
    },
    {
      name: "Infosys Limited",
      type: "corporate",
      logo: "/images/partners/infosys-logo.jpg",
      description: "Employee skill development and certification programs",
      employees: "25,000+",
      since: "2023",
      testimonial: "The platform has significantly improved our employee training efficiency."
    },
    {
      name: "CBSE Board",
      type: "educational",
      logo: "/images/partners/cbse-logo.jpg",
      description: "Official curriculum alignment and teacher training programs",
      schools: "1,000+",
      since: "2021",
      testimonial: "A valuable partner in modernizing education delivery across India."
    },
    {
      name: "Microsoft Education",
      type: "technology",
      logo: "/images/partners/microsoft-logo.jpg",
      description: "Cloud infrastructure and AI technology integration",
      integration: "Azure AI",
      since: "2022",
      testimonial: "Excellent collaboration on bringing AI to educational technology."
    },
    {
      name: "Pearson Education",
      type: "content",
      logo: "/images/partners/pearson-logo.jpg",
      description: "Digital textbook content and assessment tools",
      content: "500+ titles",
      since: "2023",
      testimonial: "Great partnership in creating engaging digital learning experiences."
    },
    {
      name: "IIT Hyderabad",
      type: "educational",
      logo: "/images/partners/iit-logo.jpg",
      description: "Research collaboration and advanced course development",
      programs: "15+",
      since: "2021",
      testimonial: "Innovative approach to engineering education and research."
    }
  ];

  const partnershipBenefits = [
    {
      icon: Target,
      title: "Reach More Students",
      description: "Expand your impact to millions of learners worldwide through our platform"
    },
    {
      icon: Zap,
      title: "Advanced Technology",
      description: "Leverage cutting-edge AI and simulation technology for better outcomes"
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Get dedicated support from our partnership and technical teams"
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "Join partners who have seen significant improvements in learning outcomes"
    }
  ];

  const partnershipProcess = [
    {
      step: 1,
      title: "Initial Discussion",
      description: "We understand your goals and explore partnership opportunities"
    },
    {
      step: 2,
      title: "Proposal & Planning",
      description: "Develop a customized partnership plan that meets your needs"
    },
    {
      step: 3,
      title: "Pilot Program",
      description: "Start with a small-scale implementation to validate the approach"
    },
    {
      step: 4,
      title: "Full Implementation",
      description: "Scale up the partnership with ongoing support and optimization"
    }
  ];

  const filteredPartners = activePartnerType === 'all' 
    ? featuredPartners 
    : featuredPartners.filter(partner => partner.type === activePartnerType);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Partners</h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto mb-8">
              Together, we're transforming education and empowering learners worldwide through strategic partnerships and collaborative innovation
            </p>
            
            <button className="bg-white text-purple-600 hover:bg-purple-50 px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center space-x-2">
              <Handshake className="h-5 w-5" />
              <span>Become a Partner</span>
            </button>
          </div>

          {/* Partnership Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {partnershipStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                  {React.createElement(stat.icon, { className: "h-8 w-8 text-white" })}
                </div>
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-purple-200 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Partnership Opportunities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how we can work together to create meaningful impact in education
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partnerTypes.map((type, index) => (
              <div key={index} className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-purple-300 hover:shadow-lg transition-all duration-300">
                <div className={`w-16 h-16 bg-gradient-to-br ${type.color} rounded-2xl flex items-center justify-center mb-6`}>
                  {React.createElement(type.icon, { className: "h-8 w-8 text-white" })}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{type.title}</h3>
                <p className="text-gray-600 mb-6">{type.description}</p>
                
                <div className="space-y-3 mb-6">
                  {type.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full bg-gray-100 hover:bg-purple-100 text-gray-800 hover:text-purple-800 py-3 px-6 rounded-lg font-semibold transition-colors">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Partners */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Featured Partners</h2>
            <p className="text-xl text-gray-600 mb-8">
              Meet some of the organizations we're proud to work with
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setActivePartnerType('all')}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  activePartnerType === 'all'
                    ? 'bg-purple-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-purple-100'
                }`}
              >
                All Partners
              </button>
              {partnerTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setActivePartnerType(type.id)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    activePartnerType === type.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-white text-gray-600 hover:bg-purple-100'
                  }`}
                >
                  {type.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPartners.map((partner, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Building className="h-8 w-8 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{partner.name}</h3>
                    <p className="text-sm text-gray-500 capitalize">
                      {partner.type.replace('-', ' ')} Partner • Since {partner.since}
                    </p>
                  </div>
                </div>

                <p className="text-gray-600 mb-6">{partner.description}</p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                  {partner.students && <span>{partner.students} students</span>}
                  {partner.employees && <span>{partner.employees} employees</span>}
                  {partner.schools && <span>{partner.schools} schools</span>}
                  {partner.integration && <span>{partner.integration}</span>}
                  {partner.content && <span>{partner.content}</span>}
                  {partner.programs && <span>{partner.programs} programs</span>}
                </div>

                <blockquote className="text-gray-700 italic border-l-4 border-purple-500 pl-4 mb-6">
                  "{partner.testimonial}"
                </blockquote>

                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                  View Case Study
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Why Partner With Us</h2>
            <p className="text-xl text-gray-600">
              The advantages of joining our growing ecosystem of educational partners
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnershipBenefits.map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {React.createElement(benefit.icon, { className: "h-8 w-8 text-white" })}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">How We Partner</h2>
            <p className="text-xl text-gray-600">
              Our proven process for building successful, long-term partnerships
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnershipProcess.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < partnershipProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-8 w-8 text-purple-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Start a Partnership</h2>
            <p className="text-xl text-gray-600">
              Ready to explore how we can work together? Let's start the conversation.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Organization Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Your organization name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact Person</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Your full name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="your.email@organization.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Partnership Type</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                    <option>Select partnership type</option>
                    <option>Educational Institution</option>
                    <option>Corporate Training</option>
                    <option>Technology Integration</option>
                    <option>Content Partnership</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tell us about your goals</label>
                <textarea
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Describe your organization, goals, and how you envision our partnership..."
                ></textarea>
              </div>

              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
                <Mail className="h-5 w-5" />
                <span>Send Partnership Inquiry</span>
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <Mail className="h-8 w-8 text-purple-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Email Partnerships Team</h4>
              <p className="text-gray-600">partnerships@visdomwaves.com</p>
            </div>
            <div className="text-center">
              <Phone className="h-8 w-8 text-purple-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Call Our Team</h4>
              <p className="text-gray-600">+91-9966988369</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Let's Transform Education Together
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
            Join our mission to make quality education accessible to learners everywhere. Together, we can create lasting impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 hover:bg-purple-50 px-8 py-3 rounded-lg font-semibold transition-colors">
              Explore Partnerships
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-purple-600 px-8 py-3 rounded-lg font-semibold transition-colors">
              Download Partnership Guide
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
