import Image from 'next/image';

const processStages = [
  { id: 1, name: 'Analysis', icon: '🔍' },
  { id: 2, name: 'Design', icon: '🎨' },
  { id: 3, name: 'Development', icon: '💻' },
  { id: 4, name: 'Implementation', icon: '🚀' },
  { id: 5, name: 'Evaluation', icon: '📊' },
];

export default function HowWeWorkPage() {
  return (
    <main className="flex-1">
      {/* Banner Image */}
      <div className="relative w-full h-64 md:h-96">
        <Image
          src="/images/how-we-works.jpg"
          alt="How We Work"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">How We Work</h1>
            <p className="text-xl opacity-90">Our proven process for delivering exceptional results</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#145374] mb-6 text-center">
            HOW WE WORK
          </h2>
          
          <p className="text-gray-700 text-lg mb-12 text-center">
            Our structured approach ensures that every project is delivered with the highest quality standards, 
            meeting both technical requirements and business objectives through a collaborative and transparent process.
          </p>

          {/* Project Life Cycle */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-[#00334e] mb-6 flex items-center">
              <span className="h-8 w-8 rounded-full bg-[#145374] text-white flex items-center justify-center mr-3">1</span>
              Project Life Cycle
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {processStages.map((stage) => (
                <div key={stage.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
                  <div className="h-16 w-16 rounded-full bg-[#e8e8e8] flex items-center justify-center text-2xl mx-auto mb-4">
                    {stage.icon}
                  </div>
                  <h4 className="font-semibold text-[#145374] mb-2">{stage.name}</h4>
                  <p className="text-sm text-gray-600">
                    {stage.name === 'Analysis' && 'Understanding requirements and defining project scope'}
                    {stage.name === 'Design' && 'Creating detailed specifications and system architecture'}
                    {stage.name === 'Development' && 'Building features with clean, maintainable code'}
                    {stage.name === 'Implementation' && 'Deploying and integrating the solution'}
                    {stage.name === 'Evaluation' && 'Assessing performance and gathering feedback'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quality Assurance */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-[#00334e] mb-6 flex items-center">
              <span className="h-8 w-8 rounded-full bg-[#145374] text-white flex items-center justify-center mr-3">2</span>
              Quality Assurance
            </h3>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <p className="text-gray-700 mb-4">
                Our comprehensive QA process ensures that every product meets the highest standards of quality and reliability.
              </p>
              <ul className="space-y-3">
                {[
                  'Rigorous testing at every development stage',
                  'Automated and manual testing methodologies',
                  'Performance and security testing',
                  'Cross-browser and cross-device compatibility checks',
                  'Continuous integration and delivery'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-[#145374] mr-2">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Information Security */}
          <div>
            <h3 className="text-2xl font-bold text-[#00334e] mb-6 flex items-center">
              <span className="h-8 w-8 rounded-full bg-[#145374] text-white flex items-center justify-center mr-3">3</span>
              Information Security
            </h3>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <p className="text-gray-700 mb-4">
                We prioritize the security of your data with industry-leading practices and protocols.
              </p>
              <ul className="space-y-3">
                {[
                  'End-to-end data encryption',
                  'Regular security audits and vulnerability assessments',
                  'Compliance with industry standards (GDPR, ISO 27001)',
                  'Secure coding practices',
                  'Regular staff security training'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-[#145374] mr-2">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
