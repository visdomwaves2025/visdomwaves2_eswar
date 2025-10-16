import Image from 'next/image';

export default function CompanyProfilePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Banner */}
      <div className="relative w-full h-64 md:h-96">
        <Image
          src="/images/company-hero.jpg"
          alt="Company Profile"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Company Profile</h1>
            <p className="text-xl opacity-90">Learn about who we are and what we stand for</p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#00334e] mb-8 text-center">
            COMPANY <span className="text-[#145374]">PROFILE</span>
          </h2>
          
          <div className="prose max-w-none text-justify text-gray-700">
            <p className="mb-6">
              Visdom waves is a leading educational technology company committed to transforming the learning experience through innovative digital solutions. Established with a vision to make quality education accessible to all, we have been at the forefront of educational technology for over a decade.
            </p>
            <p className="mb-6">
              Our comprehensive suite of products includes interactive learning platforms, assessment tools, and personalized learning solutions that cater to students, educators, and institutions worldwide. We pride ourselves on creating intuitive, engaging, and effective learning experiences that drive measurable outcomes.
            </p>
            <p className="mb-6">
              With a team of passionate educators, technologists, and designers, we continuously push the boundaries of what's possible in education technology. Our commitment to excellence, innovation, and impact has earned us recognition as a trusted partner for educational institutions and learners globally.
            </p>
            <p>
              At Visdom waves, we believe in the power of education to change lives and are dedicated to building the future of learning, one innovative solution at a time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
