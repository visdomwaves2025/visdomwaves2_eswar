import { GraduationCap, Globe, Heart, HandHeart } from 'lucide-react';
import Image from 'next/image';

export default function CSRPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative h-96 w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/csr-hero.jpg"
            alt="Students learning together"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-green-700/80"></div>
        </div>
        <div className="relative max-w-7xl mx-auto h-full flex items-center px-4 sm:px-6 lg:px-8">
          <div className="text-white max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Corporate Social Responsibility</h1>
            <p className="text-xl md:text-2xl">Building a better future through education and community engagement</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-4xl mx-auto">
          {/* Diversity and Equal Opportunities */}
          <section className="mb-16 relative pl-12">
            <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">1. Diversity and Equal Opportunities</h2>
            <div className="space-y-4">
              <p>At Visdom waves, we believe in creating an inclusive learning environment where everyone has equal access to quality education.</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Scholarship programs for underprivileged students</li>
                <li>Accessibility features for differently-abled learners</li>
                <li>Gender-inclusive learning materials and policies</li>
                <li>Multilingual support for diverse linguistic backgrounds</li>
              </ul>
            </div>
          </section>

          {/* Social and Environment Policy */}
          <section className="mb-16 relative pl-12">
            <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">2. Social and Environment Policy</h2>
            <div className="space-y-4">
              <p>We are committed to sustainable practices that minimize our environmental impact while maximizing social value.</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Paperless learning initiatives</li>
                <li>Carbon-neutral server infrastructure</li>
                <li>E-waste management and recycling programs</li>
                <li>Partnerships with eco-conscious suppliers</li>
              </ul>
            </div>
          </section>

          {/* Health Policy */}
          <section className="mb-16 relative pl-12">
            <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">3. Health and Wellbeing</h2>
            <div className="space-y-4">
              <p>We prioritize the physical and mental wellbeing of our learners and team members.</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Mental health resources and counseling services</li>
                <li>Ergonomic study/work environment guidelines</li>
                <li>Regular digital detox and screen time management tools</li>
                <li>Health and wellness webinars and workshops</li>
              </ul>
            </div>
          </section>

          {/* Giving Back to the Community */}
          <section className="mb-16 relative pl-12">
            <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
              <HandHeart className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">4. Community Engagement</h2>
            <div className="space-y-4">
              <p>We actively contribute to the communities we serve through various initiatives.</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Free skill development programs in rural areas</li>
                <li>Teacher training and educator support</li>
                <li>Digital literacy campaigns</li>
                <li>Volunteer time-off policy for employees</li>
              </ul>
            </div>
          </section>

          {/* Call to Action */}
          <div className="bg-gray-50 p-8 rounded-xl text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Join Us in Making a Difference</h3>
            <p className="mb-6 text-gray-600">Learn more about our CSR initiatives or partner with us to create positive change through education.</p>
            <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
              Get Involved
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
