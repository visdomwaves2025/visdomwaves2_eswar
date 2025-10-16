import Image from 'next/image';

export default function GoalsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Banner */}
      <div className="relative w-full h-64 md:h-96">
        <Image
          src="/images/goals-hero.jpg"
          alt="Our Goals"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Goals</h1>
            <p className="text-xl opacity-90">Driving excellence through clear objectives and measurable outcomes</p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#145374] mb-12 text-center">
            GOALS
          </h2>
          
          <div className="space-y-8 mb-12">
            {[
              "To empower 10 million learners worldwide with accessible, high-quality education by 2030 through our innovative learning platforms.",
              "To achieve a 95% satisfaction rate among our users by continuously improving our educational content and user experience based on feedback and data-driven insights.",
              "To expand our course offerings to cover 100% of K-12 and higher education subjects, ensuring comprehensive learning resources for students at all academic levels."
            ].map((goal, index) => (
              <div key={index} className="flex items-start">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-[#145374] flex items-center justify-center mr-4 mt-1">
                  <svg 
                    className="h-6 w-6 text-white" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M5 13l4 4L19 7" 
                    />
                  </svg>
                </div>
                <p className="text-gray-700 text-lg">{goal}</p>
              </div>
            ))}
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <p className="text-gray-700 text-center italic">
              Our goals reflect our commitment to educational excellence and our belief in the transformative power of learning. We are dedicated to making a meaningful impact in the lives of learners around the world through innovation, quality, and accessibility in education.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
