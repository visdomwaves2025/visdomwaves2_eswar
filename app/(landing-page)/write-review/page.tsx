"use client";
import React, { useState } from 'react';
import { Star, Send, User, MessageCircle, ThumbsUp, Award, TrendingUp, CheckCircle, Heart, Globe } from 'lucide-react';

export default function WriteReview() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [reviewType, setReviewType] = useState('general');

  const reviewStats = [
    { icon: Star, number: "4.8/5", label: "Average Rating" },
    { icon: MessageCircle, number: "2,500+", label: "Total Reviews" },
    { icon: ThumbsUp, number: "96%", label: "Positive Reviews" },
    { icon: Award, number: "500+", label: "5-Star Reviews" }
  ];

  const reviewCategories = [
    { id: 'general', name: 'General Experience', icon: Globe },
    { id: 'course', name: 'Course Content', icon: MessageCircle },
    { id: 'platform', name: 'Platform & Technology', icon: TrendingUp },
    { id: 'support', name: 'Customer Support', icon: Heart }
  ];

  const recentReviews = [
    {
      name: "Priya Sharma",
      role: "NEET Student",
      rating: 5,
      date: "2 days ago",
      title: "Excellent platform for competitive exam preparation",
      content: "The AI-powered study plans and simulation-based learning have significantly improved my understanding of complex topics. The mentors are very supportive and the content quality is outstanding.",
      helpful: 24,
      verified: true
    },
    {
      name: "Rahul Kumar",
      role: "JEE Aspirant",
      rating: 5,
      date: "1 week ago",
      title: "Game-changer for physics learning",
      content: "The 3D simulations made physics concepts so much easier to understand. I went from struggling with mechanics to scoring 95% in my mock tests. Highly recommend!",
      helpful: 18,
      verified: true
    },
    {
      name: "Ananya Patel",
      role: "Class 12 Student",
      rating: 4,
      date: "2 weeks ago",
      title: "Great content, could use more practice questions",
      content: "The video lectures are excellent and the interactive elements keep me engaged. Would love to see more practice questions for each topic. Overall, very satisfied with the platform.",
      helpful: 12,
      verified: true
    },
    {
      name: "Vikash Singh",
      role: "Parent",
      rating: 5,
      date: "3 weeks ago",
      title: "Amazing progress tracking for parents",
      content: "As a parent, I love being able to track my child's progress in real-time. The detailed analytics help me understand where my child needs more support. Excellent platform!",
      helpful: 31,
      verified: true
    }
  ];

  const ratingLabels: Record<number, string> = {
    1: "Poor",
    2: "Fair", 
    3: "Good",
    4: "Very Good",
    5: "Excellent"
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 via-teal-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Write Your Review</h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto mb-8">
              Share your experience and help other learners make informed decisions about their educational journey
            </p>
          </div>

          {/* Review Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {reviewStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                  {React.createElement(stat.icon, { className: "h-8 w-8 text-white" })}
                </div>
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-green-200 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Review Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Share Your Experience</h2>
              
              <form className="space-y-8">
                {/* Review Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">What would you like to review?</label>
                  <div className="grid grid-cols-2 gap-4">
                    {reviewCategories.map((category) => (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => setReviewType(category.id)}
                        className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors ${
                          reviewType === category.id
                            ? 'border-green-500 bg-green-50 text-green-700'
                            : 'border-gray-200 hover:border-gray-300 text-gray-700'
                        }`}
                      >
                        {React.createElement(category.icon, { className: "h-5 w-5" })}
                        <span className="font-medium">{category.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">Overall Rating</label>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoveredRating(star)}
                          onMouseLeave={() => setHoveredRating(0)}
                          className="focus:outline-none"
                        >
                          <Star
                            className={`h-8 w-8 transition-colors ${
                              star <= (hoveredRating || rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    {(hoveredRating || rating) > 0 && (
                      <span className="text-lg font-medium text-gray-700">
                        {ratingLabels[hoveredRating || rating]}
                      </span>
                    )}
                  </div>
                </div>

                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Role</label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                      <option>Select your role</option>
                      <option>Student</option>
                      <option>Parent</option>
                      <option>Teacher</option>
                      <option>Educational Institution</option>
                      <option>Corporate User</option>
                    </select>
                  </div>
                </div>

                {/* Review Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Review Title</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Summarize your experience in a few words"
                  />
                </div>

                {/* Review Content */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                  <textarea
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Share your detailed experience, what you liked, what could be improved, and any recommendations for other users..."
                  ></textarea>
                  <p className="text-sm text-gray-500 mt-2">Minimum 50 characters required</p>
                </div>

                {/* Specific Aspects */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">Rate Specific Aspects</label>
                  <div className="space-y-4">
                    {[
                      { aspect: 'Content Quality', key: 'content' },
                      { aspect: 'User Interface', key: 'ui' },
                      { aspect: 'Customer Support', key: 'support' },
                      { aspect: 'Value for Money', key: 'value' }
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between">
                        <span className="text-gray-700 font-medium">{item.aspect}</span>
                        <div className="flex items-center space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className="h-5 w-5 text-gray-300 hover:text-yellow-400 cursor-pointer"
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">Would you recommend us?</label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input type="radio" name="recommend" value="yes" className="mr-2" />
                      <span>Yes, definitely</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="recommend" value="maybe" className="mr-2" />
                      <span>Maybe</span>
                    </label>
                    <label className="flex items-center">
                      <input type="radio" name="recommend" value="no" className="mr-2" />
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Terms and Privacy */}
                <div className="flex items-start space-x-3">
                  <input type="checkbox" className="mt-1" />
                  <p className="text-sm text-gray-600">
                    I agree to the <a href="/terms-of-service" className="text-green-600 hover:underline">Terms of Service</a> and 
                    <a href="/privacy-policy" className="text-green-600 hover:underline ml-1">Privacy Policy</a>. 
                    I understand that my review may be published publicly.
                  </p>
                </div>

                {/* Submit Button */}
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
                  <Send className="h-5 w-5" />
                  <span>Submit Review</span>
                </button>
              </form>
            </div>
          </div>

          {/* Recent Reviews Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Reviews</h3>
              
              <div className="space-y-6">
                {recentReviews.map((review, index) => (
                  <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                    <div className="flex items-start space-x-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {review.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-semibold text-gray-900 text-sm">{review.name}</h4>
                          {review.verified && (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{review.role} • {review.date}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    
                    <h5 className="font-medium text-gray-900 text-sm mb-2">{review.title}</h5>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-3">{review.content}</p>
                    
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <ThumbsUp className="h-3 w-3" />
                      <span>{review.helpful} found helpful</span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors">
                View All Reviews
              </button>
            </div>

            {/* Review Guidelines */}
            <div className="bg-blue-50 rounded-2xl p-6 mt-6">
              <h4 className="font-semibold text-blue-900 mb-4">Review Guidelines</h4>
              <ul className="space-y-2 text-sm text-blue-800">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Be honest and specific about your experience</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Focus on the product or service quality</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Avoid personal attacks or inappropriate language</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Include both positives and areas for improvement</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Your Voice Matters
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            Every review helps us improve and helps other learners make better decisions. Thank you for taking the time to share your experience.
          </p>
          <button className="bg-white text-green-600 hover:bg-green-50 px-8 py-3 rounded-lg font-semibold transition-colors">
            View All Reviews
          </button>
        </div>
      </section>
    </main>
  );
}
