import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Linkedin, Twitter, Mail } from 'lucide-react';

// This function tells Next.js which paths to pre-render at build time
export async function generateStaticParams() {
  return [
    { id: 'gopi' },
    { id: 'viswanath-sir' },
    { id: 'srinivas-sivaratri' },
    { id: 'S.Ramachandran' },
    { id: 'Dr.Rakesh-sharma' },
    { id: 'Nambi-narayanan' }
  ];
}

// Leader data included directly in the file
const leaders = {
  'gopi': {
    name: 'Gopi',
    title: 'Chief Executive Officer',
    image: '/images/Gopi.avif',
    bio: [
      'Gopi is a visionary leader with extensive experience in the edtech industry. His passion for transforming education through technology has been the driving force behind Visdom waves\' innovative learning solutions.',
      'Under his leadership, the company has focused on creating AI-powered educational tools that make learning more accessible and effective for students across various educational boards.'
    ],
    education: [
      'Advanced studies in Educational Technology',
      'Leadership in Technology Innovation'
    ],
    experience: [
      'Chief Executive Officer, Visdom waves (Present)',
      'Educational Technology Consultant',
      'Product Development in EdTech'
    ],
    linkedin: 'https://linkedin.com/in/gopi-visdomwavess',
    email: 'gopi@visdomwavess.com'
  },
  'viswanath-sir': {
    name: 'Viswanath Sir',
    title: 'Chief Technology Officer',
    image: '/images/Viswanath sir.enc',
    bio: [
      'Viswanath Sir brings deep technical expertise and educational insight to Visdom waves. His extensive background in both technology and education makes him uniquely qualified to lead our technical initiatives.',
      'He is responsible for architecting and implementing the AI-powered learning systems that form the core of our educational platform.'
    ],
    education: [
      'Advanced Degree in Computer Science',
      'Specialization in Artificial Intelligence',
      'Educational Technology Certification'
    ],
    experience: [
      'Chief Technology Officer, Visdom waves (Present)',
      'Senior Software Architect',
      'AI/ML Engineering Lead',
      'Educational Software Development'
    ],
    linkedin: 'https://linkedin.com/in/viswanath-visdomwavess',
    email: 'viswanath@visdomwavess.com'
  },
  'srinivas-sivaratri': {
    name: 'Srinivas Sivarathri',
    title: 'Managing Director',
    image: '/images/Srinivas sivarathri.jpg',
    bio: [
      'Srinivas Sivarathri started his professional career in 1998 at CBIT, one of the top listed engineering institutes in India. As an Assistant Professor, he was responsible for teaching engineering graduates and post-graduates on various subjects. He has 14+ years of experience in teaching globally, guiding IT projects in several technologies and managed different educational events.',
      'He has a deep commitment to making a difference in education sector. Presently, as a Managing Director of Al-Bridgesoft Global Technologies, he focuses on providing strategic and operational excellence to the company to build innovative education solutions. His experience encompasses creation of strategic alliances, business development, and planning.'
    ],
    education: [
      'Graduation in Computer Science from Osmania University',
      'Post-graduation in Computer Applications from Osmania University', 
      'Post-graduation in Computer Technology from Osmania University (a five star rated University in India)',
      'Prince2 certified professional in project management (APMG group, UK)'
    ],
    experience: [
      'Managing Director, Al-Bridgesoft Global Technologies (Present)',
      'Assistant Professor at CBIT (1998-2012)',
      '14+ years of experience in teaching globally',
      'Member of Computer Society of India CSI, IETE, ISTE and APMG (UK)',
      'Authored many research papers and journals in data mining and cloud computing',
      'Wrote textbook "Look @ \'C\'" for engineering graduates',
      'Guided IT projects in several technologies and managed educational events'
    ],
    linkedin: 'https://linkedin.com/in/srinivas-sivarathri',
    email: 'srinivas@visdomwavess.com'
  },
  'priya-patel': {
    name: 'Priya Patel',
    title: 'Head of Product',
    image: '/images/team/placeholder.jpg',
    bio: ['Priya leads our product development, translating educational needs into innovative digital learning solutions.'],
    education: ['Product Management Certification', 'MBA in Technology Management'],
    experience: ['Head of Product, Visdom waves (Present)', 'Senior Product Manager', 'Product Development Lead'],
    linkedin: 'https://linkedin.com/in/priya-patel-visdomwavess',
    email: 'priya@visdomwavess.com'
  },
  'david-kim': {
    name: 'David Kim',
    title: 'Chief Operations Officer',
    image: '/images/team/placeholder.jpg',
    bio: ['David ensures operational excellence across all departments, driving efficiency and growth.'],
    education: ['MBA in Operations Management', 'Bachelor in Business Administration'],
    experience: ['Chief Operations Officer, Visdom waves (Present)', 'Operations Director', 'Business Operations Manager'],
    linkedin: 'https://linkedin.com/in/david-kim-visdomwavess',
    email: 'david@visdomwavess.com'
  },
  'emily-rodriguez': {
    name: 'Emily Rodriguez',
    title: 'Chief Marketing Officer',
    image: '/images/team/placeholder.jpg',
    bio: ['Emily leads our marketing strategy, connecting educators and institutions with our transformative solutions.'],
    education: ['Master in Marketing Communications', 'Bachelor in Digital Marketing'],
    experience: ['Chief Marketing Officer, Visdom waves (Present)', 'Marketing Director', 'Digital Marketing Lead'],
    linkedin: 'https://linkedin.com/in/emily-rodriguez-visdomwavess',
    email: 'emily@visdomwavess.com'
  }
};

type Leader = {
  name: string;
  title: string;
  image?: string;
  bio: string[];
  education: string[];
  experience: string[];
  linkedin?: string;
  twitter?: string;
  email?: string;
};

export default function LeaderProfile({ params }: { params: { id: string } }) {
  const leader = leaders[params.id as keyof typeof leaders] as Leader;

  if (!leader) {
    notFound();
  }

  return (
    <div className="bg-white">
      {/* Back to Leadership */}
      <div className="bg-[#f8f9fa] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            href="/company/leadership" 
            className="inline-flex items-center text-[#145374] hover:text-[#00334e] font-medium transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Leadership
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#00334e] to-[#145374] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/3 lg:w-1/4 mb-8 md:mb-0 md:mr-12">
              <div className="bg-gray-200 rounded-lg overflow-hidden aspect-square">
                {leader.image ? (
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg className="h-48 w-48 text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                )}
              </div>
            </div>
            <div className="md:w-2/3 lg:w-3/4">
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{leader.name}</h1>
              <p className="text-xl md:text-2xl text-[#a3c4d9] mb-6">{leader.title}</p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {leader.linkedin && (
                  <a 
                    href={leader.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#a3c4d9] transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                )}
                {leader.twitter && (
                  <a 
                    href={leader.twitter} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#a3c4d9] transition-colors"
                    aria-label="Twitter Profile"
                  >
                    <Twitter className="h-6 w-6" />
                  </a>
                )}
                {leader.email && (
                  <a 
                    href={`mailto:${leader.email}`}
                    className="text-white hover:text-[#a3c4d9] transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="h-6 w-6" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bio Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="prose prose-lg text-gray-700">
          <h2 className="text-2xl font-bold text-[#00334e] mb-6">Biography</h2>
          {leader.bio.map((paragraph: string, index: number) => (
            <p key={index} className="mb-4">{paragraph}</p>
          ))}

          <h2 className="text-2xl font-bold text-[#00334e] mt-12 mb-6">Education</h2>
          <ul className="list-disc pl-6 mb-8">
            {leader.education.map((item: string, index: number) => (
              <li key={index} className="mb-2">{item}</li>
            ))}
          </ul>

          <h2 className="text-2xl font-bold text-[#00334e] mt-12 mb-6">Professional Experience</h2>
          <ul className="list-disc pl-6">
            {leader.experience.map((item: string, index: number) => (
              <li key={index} className="mb-2">{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#f8f9fa] py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-[#00334e] mb-6">Connect With Us</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Interested in learning more about our leadership team or exploring career opportunities?
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/company/leadership" 
              className="inline-block bg-white hover:bg-gray-100 text-[#145374] border border-[#145374] font-semibold py-3 px-8 rounded-full transition-colors"
            >
              View All Leaders
            </a>
            <a 
              href="/careers" 
              className="inline-block bg-[#145374] hover:bg-[#00334e] text-white font-semibold py-3 px-8 rounded-full transition-colors"
            >
              Explore Careers
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
