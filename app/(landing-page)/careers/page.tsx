"use client";
import React, { useState } from 'react';
import { MapPin, Clock, Users, Briefcase, Heart, Star, Search, Filter, ChevronRight, Send, Globe, Code, Palette, BarChart, Headphones, Shield } from 'lucide-react';

export default function Careers() {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const companyValues = [
    {
      icon: Heart,
      title: "Passion for Education",
      description: "We believe in the transformative power of education and are committed to making learning accessible to all."
    },
    {
      icon: Users,
      title: "Collaborative Culture",
      description: "We work together as one team, supporting each other and celebrating collective achievements."
    },
    {
      icon: Star,
      title: "Innovation First",
      description: "We embrace new technologies and creative solutions to solve complex educational challenges."
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Our work touches lives across the world, creating opportunities for learners everywhere."
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      items: ["Comprehensive health insurance", "Mental health support", "Fitness membership", "Annual health checkups"]
    },
    {
      icon: Clock,
      title: "Work-Life Balance",
      items: ["Flexible working hours", "Remote work options", "Unlimited PTO policy", "Sabbatical opportunities"]
    },
    {
      icon: Star,
      title: "Growth & Development",
      items: ["Learning stipend", "Conference attendance", "Skill development programs", "Career mentorship"]
    },
    {
      icon: Users,
      title: "Team & Culture",
      items: ["Team building events", "Diversity & inclusion programs", "Open communication culture", "Recognition programs"]
    }
  ];

  const departments = [
    { id: 'all', name: 'All Departments', count: 24 },
    { id: 'engineering', name: 'Engineering', count: 8 },
    { id: 'design', name: 'Design', count: 4 },
    { id: 'education', name: 'Education', count: 6 },
    { id: 'marketing', name: 'Marketing', count: 3 },
    { id: 'sales', name: 'Sales', count: 2 },
    { id: 'operations', name: 'Operations', count: 1 }
  ];

  const jobOpenings = [
    {
      title: "Senior Full Stack Developer",
      department: "engineering",
      location: "Hyderabad",
      type: "Full-time",
      experience: "3-5 years",
      description: "Join our engineering team to build scalable educational platforms using React, Node.js, and AI technologies.",
      skills: ["React", "Node.js", "Python", "AWS", "MongoDB"],
      posted: "2 days ago"
    },
    {
      title: "AI/ML Engineer",
      department: "engineering",
      location: "Remote",
      type: "Full-time",
      experience: "2-4 years",
      description: "Develop AI-powered learning algorithms and personalization engines for our educational platform.",
      skills: ["Python", "TensorFlow", "PyTorch", "Machine Learning", "Data Science"],
      posted: "1 week ago"
    },
    {
      title: "UX/UI Designer",
      department: "design",
      location: "Hyderabad",
      type: "Full-time",
      experience: "2-3 years",
      description: "Design intuitive and engaging user experiences for students and educators on our platform.",
      skills: ["Figma", "Adobe Creative Suite", "User Research", "Prototyping", "Design Systems"],
      posted: "3 days ago"
    },
    {
      title: "Content Creator - Science",
      department: "education",
      location: "Remote",
      type: "Full-time",
      experience: "1-3 years",
      description: "Create engaging educational content for science subjects, including videos, simulations, and assessments.",
      skills: ["Subject Matter Expertise", "Content Writing", "Video Production", "Educational Design"],
      posted: "1 week ago"
    },
    {
      title: "DevOps Engineer",
      department: "engineering",
      location: "Hyderabad",
      type: "Full-time",
      experience: "3-5 years",
      description: "Manage and scale our cloud infrastructure to support millions of learners worldwide.",
      skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
      posted: "5 days ago"
    },
    {
      title: "Product Marketing Manager",
      department: "marketing",
      location: "Remote",
      type: "Full-time",
      experience: "3-5 years",
      description: "Drive product marketing strategy and go-to-market execution for our educational products.",
      skills: ["Product Marketing", "Market Research", "Content Strategy", "Analytics", "B2B Marketing"],
      posted: "1 week ago"
    }
  ];

  const teamMembers = [
    {
      name: "Dr. Rajesh Kumar",
      role: "Chief Technology Officer",
      department: "Engineering",
      image: "/images/team-cto.jpg",
      quote: "We're building the future of education with cutting-edge technology."
    },
    {
      name: "Priya Sharma",
      role: "Head of Design",
      department: "Design",
      image: "/images/team-design.jpg",
      quote: "Every design decision we make is centered around the learner's experience."
    },
    {
      name: "Amit Verma",
      role: "VP of Education",
      department: "Education",
      image: "/images/team-education.jpg",
      quote: "Our mission is to make quality education accessible to every student."
    }
  ];

  const filteredJobs = jobOpenings.filter(job => {
    const departmentMatch = selectedDepartment === 'all' || job.department === selectedDepartment;
    const locationMatch = selectedLocation === 'all' || job.location === selectedLocation;
    return departmentMatch && locationMatch;
  });

  const getDepartmentIcon = (department: string) => {
    switch (department) {
      case 'engineering': return Code;
      case 'design': return Palette;
      case 'education': return Users;
      case 'marketing': return BarChart;
      case 'sales': return Briefcase;
      case 'operations': return Shield;
      default: return Briefcase;
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Join Our Mission</h1>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto mb-8">
              Help us revolutionize education and empower the next generation of learners with innovative technology and passionate teaching
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 hover:bg-purple-50 px-8 py-3 rounded-lg font-semibold transition-colors">
                View Open Positions
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-purple-600 px-8 py-3 rounded-lg font-semibold transition-colors">
                Learn About Our Culture
              </button>
            </div>
          </div>

          {/* Company Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "200+", label: "Team Members" },
              { number: "15+", label: "Countries" },
              { number: "50K+", label: "Students Impacted" },
              { number: "4.8/5", label: "Employee Rating" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-purple-200 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our company culture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {React.createElement(value.icon, { className: "h-8 w-8 text-white" })}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Why Work With Us</h2>
            <p className="text-xl text-gray-600">
              We invest in our people because they are our greatest asset
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
                    {React.createElement(benefit.icon, { className: "h-6 w-6 text-white" })}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{benefit.title}</h3>
                </div>
                <ul className="space-y-3">
                  {benefit.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Open Positions</h2>
            <p className="text-xl text-gray-600">
              Find your next opportunity to make a difference in education
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Filters Sidebar */}
            <div className="lg:w-1/4">
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
                
                {/* Search */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Job title, skills..."
                      className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  </div>
                </div>

                {/* Department Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                  <div className="space-y-2">
                    {departments.map((dept) => (
                      <button
                        key={dept.id}
                        onClick={() => setSelectedDepartment(dept.id)}
                        className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors ${
                          selectedDepartment === dept.id
                            ? 'bg-purple-100 text-purple-700'
                            : 'hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        <span>{dept.name}</span>
                        <span className="text-sm text-gray-500">{dept.count}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <select 
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="all">All Locations</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Remote">Remote</option>
                    <option value="Bangalore">Bangalore</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Job Listings */}
            <div className="lg:w-3/4">
              <div className="space-y-6">
                {filteredJobs.map((job, index) => {
                  const DepartmentIcon = getDepartmentIcon(job.department);
                  return (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                            <DepartmentIcon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <span className="flex items-center space-x-1">
                                <Briefcase className="h-4 w-4" />
                                <span className="capitalize">{job.department}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <MapPin className="h-4 w-4" />
                                <span>{job.location}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Clock className="h-4 w-4" />
                                <span>{job.type}</span>
                              </span>
                            </div>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{job.posted}</span>
                      </div>

                      <p className="text-gray-700 mb-4">{job.description}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {job.skills.slice(0, 3).map((skill, skillIndex) => (
                            <span key={skillIndex} className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                              {skill}
                            </span>
                          ))}
                          {job.skills.length > 3 && (
                            <span className="text-xs text-gray-500">+{job.skills.length - 3} more</span>
                          )}
                        </div>
                        <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
                          <span>Apply Now</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredJobs.length === 0 && (
                <div className="text-center py-12">
                  <Briefcase className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No positions found matching your criteria.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Team Spotlight */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Meet Our Team</h2>
            <p className="text-xl text-gray-600">
              Hear from the people who make our mission possible
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-2xl">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-purple-600 font-medium mb-2">{member.role}</p>
                <p className="text-sm text-gray-500 mb-4">{member.department}</p>
                <p className="text-gray-700 italic">"{member.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
            Don't see the perfect role? We're always looking for talented individuals who share our passion for education.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 hover:bg-purple-50 px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center space-x-2">
              <Send className="h-5 w-5" />
              <span>Send Your Resume</span>
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-purple-600 px-8 py-3 rounded-lg font-semibold transition-colors">
              Learn More About Us
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
