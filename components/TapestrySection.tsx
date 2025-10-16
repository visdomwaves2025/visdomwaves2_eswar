import { BookOpen, Clock, FileText, Lightbulb, ArrowRight } from 'lucide-react';

const TapestrySection = () => {
  const features = [
    {
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      title: "Interactive Timelines",
      description: "Navigate through centuries with our dynamic, interactive timelines that make history engaging and easy to understand.",
      gradient: "from-blue-50 to-blue-100"
    },
    {
      icon: <FileText className="w-8 h-8 text-green-600" />,
      title: "Primary Sources",
      description: "Access authentic historical documents, artifacts, and media to experience history firsthand.",
      gradient: "from-green-50 to-green-100"
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-amber-600" />,
      title: "Expert Analysis",
      description: "Gain insights from historians and scholars who bring context and depth to historical events.",
      gradient: "from-amber-50 to-amber-100"
    }
  ];

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Pill label */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md">
            ACADEMIC CONCEPTS
          </span>
        </div>

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800">
            Explore the Tapestry of Time
          </h2>
          <p className="text-lg text-gray-600">
            Journey through history with our interactive modules that bring the past to life through immersive storytelling and AI-powered insights.
          </p>
        </div>

        {/* Grid of square cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-100 overflow-hidden aspect-square flex flex-col`}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-14 h-14 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed flex-grow">{feature.description}</p>
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <button className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 group-hover:translate-x-1 transition-transform">
                    Learn more
                    <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -left-2 -top-2 w-8 h-8 bg-blue-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-16 text-center">
          <button className="group relative inline-flex items-center px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-100 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
            <span className="relative z-10">Start Your Historical Journey</span>
            <ArrowRight className="ml-3 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TapestrySection;
