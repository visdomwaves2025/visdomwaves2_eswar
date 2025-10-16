import Image from 'next/image';

export default function VisionMissionPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Banner */}
      <div className="relative w-full h-64 md:h-96">
        <Image
          src="/images/vision-mission-hero.jpg"
          alt="Vision and Mission"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Vision and Mission</h1>
            <p className="text-xl opacity-90">Our guiding principles and aspirations for the future</p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#00334e] mb-12 text-center">
            VISION AND MISSION
          </h2>
          
          {/* Vision Section */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-[#145374] mb-6">VISION</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              To be the global leader in educational innovation, transforming lives through accessible, engaging, and effective learning experiences that empower individuals and organizations to reach their full potential in an ever-evolving world.
            </p>
          </div>
          
          {/* Mission Section */}
          <div>
            <h3 className="text-2xl font-bold text-[#145374] mb-6">MISSION</h3>
            <ul className="space-y-6">
              {[
                "To develop cutting-edge educational technologies that make learning more engaging, accessible, and effective for everyone, everywhere.",
                "To create personalized learning experiences that adapt to individual needs, learning styles, and paces, ensuring no learner is left behind.",
                "To empower educators with powerful tools and resources that enhance their teaching effectiveness and expand their impact.",
                "To foster a culture of continuous innovation, research, and development in educational methodologies and technologies.",
                "To build inclusive learning environments that celebrate diversity and provide equal opportunities for all learners.",
                "To establish strategic partnerships with educational institutions, governments, and organizations to expand access to quality education globally.",
                "To measure and maximize the impact of our solutions on learning outcomes and personal growth."
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-[#145374] text-white font-bold mr-4 mt-1">
                    {index + 1}
                  </span>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
