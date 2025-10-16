import { GraduationCap, Cpu, CheckCircle, Users, BookOpen, Headphones } from 'lucide-react';
import Image from 'next/image';

export default function OurPeoplePage() {
  return (
    <main className="flex-1">
      {/* Banner Image with Overlay */}
      <div className="relative w-full h-64 md:h-96">
        <Image
          src="/images/our-people.jpg"
          alt="Our People"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our People</h1>
            <p className="text-xl opacity-90">Passionate educators, technologists, and innovators shaping the future of learning</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#00334e] mb-8 text-center">OUR PEOPLE</h2>
          <p className="text-gray-700 text-lg mb-12 text-center">
            At Visdom waves, we are a diverse team of passionate individuals united by a common goal: to transform education through innovation and technology. Our collective expertise drives us to create meaningful learning experiences that make a difference.
          </p>

          {/* Team Sections */}
          <div className="space-y-16">
            {/* Educators & Curriculum Experts */}
            <section className="relative pl-16">
              <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-[#145374] flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#145374] mb-4">Educators & Curriculum Experts</h3>
              <p className="text-gray-700">
                Our team of experienced educators and subject matter experts design engaging, standards-aligned curriculum that inspires and challenges students. They bring academic rigor and pedagogical expertise to every lesson we create.
              </p>
            </section>

            {/* Technology Team */}
            <section className="relative pl-16">
              <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-[#145374] flex items-center justify-center">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#145374] mb-4">Technology Team</h3>
              <p className="text-gray-700">
                Our engineers and developers build robust, scalable platforms that make learning accessible anytime, anywhere. They ensure our technology infrastructure supports millions of learners with speed, security, and reliability.
              </p>
            </section>

            {/* Quality Controllers */}
            <section className="relative pl-16">
              <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-[#145374] flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#145374] mb-4">Quality Controllers</h3>
              <p className="text-gray-700">
                Our quality assurance team meticulously reviews every piece of content to ensure accuracy, clarity, and educational value. They maintain our high standards and ensure every resource meets our commitment to excellence.
              </p>
            </section>

            {/* Project Managers */}
            <section className="relative pl-16">
              <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-[#145374] flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#145374] mb-4">Project Managers</h3>
              <p className="text-gray-700">
                Our project management team coordinates cross-functional initiatives, ensuring timely delivery of educational resources and features. They keep our projects on track and aligned with our educational mission.
              </p>
            </section>

            {/* Instructional & Multimedia Designers */}
            <section className="relative pl-16">
              <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-[#145374] flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#145374] mb-4">Instructional & Multimedia Designers</h3>
              <p className="text-gray-700">
                Our creative team transforms complex concepts into engaging, interactive learning experiences. They combine educational theory with innovative design to create visually compelling and pedagogically sound content.
              </p>
            </section>

            {/* Sound Engineers */}
            <section className="relative pl-16">
              <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-[#145374] flex items-center justify-center">
                <Headphones className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#145374] mb-4">Sound Engineers</h3>
              <p className="text-gray-700">
                Our audio specialists ensure crystal-clear voiceovers and sound effects that enhance the learning experience. They create immersive audio content that makes learning more engaging and accessible.
              </p>
            </section>
          </div>

          {/* Join Our Team CTA */}
          <div className="mt-20 bg-[#e8e8e8] p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold text-[#00334e] mb-4">Join Our Team</h3>
            <p className="mb-6 text-gray-700">
              Passionate about education and technology? We&apos;re always looking for talented individuals to join our mission.
            </p>
            <a 
              href="/careers" 
              className="inline-block bg-[#145374] hover:bg-[#00334e] text-white font-semibold py-3 px-8 rounded-full transition-colors"
            >
              View Open Positions
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
