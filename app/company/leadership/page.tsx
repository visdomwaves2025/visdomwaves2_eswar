import Image from 'next/image';
import Link from 'next/link';

type Leader = {
  id: string;
  name: string;
  title: string;
  description: string;
  image: string;
};

const leaders: Leader[] = [
  {
    id: 'gopi',
    name: 'Gopi',
    title: 'Chief Executive Officer',
    description: 'With extensive experience in educational technology, Gopi leads our vision to transform education through innovative technology solutions.',
    image: '/images/Gopi.avif'
  },
  {
    id: 'viswanath-sir',
    name: 'Viswanath Sir',
    title: 'Chief Technology Officer',
    description: 'Viswanath Sir oversees all technical aspects of our platform, ensuring cutting-edge solutions that enhance learning experiences.',
    image: '/images/Viswanath sir.enc'
  },
  {
    id: 'srinivas-sivaratri',
    name: 'Srinivas Sivarathri',
    title: 'Managing Director',
    description: 'Srinivas brings extensive experience in education and technology, leading strategic initiatives and operational excellence in innovative education solutions.',
    image: '/images/Srinivas sivarathri.jpg'
  },
  {
    id: 'priya-patel',
    name: 'Priya Patel',
    title: 'Head of Product',
    description: 'Priya leads our product development, translating educational needs into innovative digital learning solutions.',
    image: '/images/team/placeholder.jpg'
  },
  {
    id: 'david-kim',
    name: 'David Kim',
    title: 'Chief Operations Officer',
    description: 'David ensures operational excellence across all departments, driving efficiency and growth.',
    image: '/images/team/placeholder.jpg'
  },
  {
    id: 'emily-rodriguez',
    name: 'Emily Rodriguez',
    title: 'Chief Marketing Officer',
    description: 'Emily leads our marketing strategy, connecting educators and institutions with our transformative solutions.',
    image: '/images/team/placeholder.jpg'
  }
];

export default function LeadershipPage() {
  return (
    <main className="flex-1">
      {/* Banner Image with Overlay */}
      <div className="relative w-full h-64 md:h-96">
        <Image
          src="/images/leadership-team.jpg"
          alt="Our Leadership Team"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Leadership</h1>
            <p className="text-xl opacity-90">Meet the visionary leaders driving innovation and excellence</p>
          </div>
        </div>
      </div>

      {/* Leadership Team */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {leaders.map((leader) => (
            <div key={leader.id} className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="h-64 bg-gray-200 relative">
                {leader.image.includes('placeholder') ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="h-32 w-32 text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                ) : (
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900">{leader.name}</h3>
                <p className="text-[#145374] font-medium mb-4">{leader.title}</p>
                <p className="text-gray-600 mb-4">{leader.description}</p>
                <Link 
                  href={`/company/leadership/${leader.id}`} 
                  className="text-[#145374] hover:text-[#00334e] font-medium inline-flex items-center"
                >
                  Read more
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#f8f9fa] py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-[#00334e] mb-6">Join Our Leadership Team</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            We&apos;re always looking for talented individuals to join our leadership team and help shape the future of education technology.
          </p>
          <a 
            href="/careers" 
            className="inline-block bg-[#145374] hover:bg-[#00334e] text-white font-semibold py-3 px-8 rounded-full transition-colors"
          >
            View Open Positions
          </a>
        </div>
      </div>
    </main>
  );
}
