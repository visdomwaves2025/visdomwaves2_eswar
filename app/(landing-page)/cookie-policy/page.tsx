import React from 'react';
import { Cookie, Settings, BarChart, Shield, Globe, Clock, Mail, CheckCircle } from 'lucide-react';

export default function CookiePolicy() {
  const lastUpdated = "January 15, 2025";

  const cookieTypes = [
    {
      id: "essential",
      title: "Essential Cookies",
      icon: Shield,
      color: "bg-red-100 text-red-600",
      description: "These cookies are necessary for the website to function and cannot be switched off in our systems.",
      examples: [
        "Authentication and security cookies",
        "Session management cookies", 
        "Load balancing cookies",
        "CSRF protection tokens"
      ],
      canDisable: false
    },
    {
      id: "functional",
      title: "Functional Cookies",
      icon: Settings,
      color: "bg-blue-100 text-blue-600", 
      description: "These cookies enable the website to provide enhanced functionality and personalisation.",
      examples: [
        "Language preference settings",
        "User interface customizations",
        "Accessibility settings",
        "Course progress tracking"
      ],
      canDisable: true
    },
    {
      id: "analytics",
      title: "Analytics Cookies",
      icon: BarChart,
      color: "bg-green-100 text-green-600",
      description: "These cookies allow us to count visits and traffic sources so we can measure and improve performance.",
      examples: [
        "Google Analytics cookies",
        "Page view tracking",
        "User behavior analysis",
        "Performance monitoring"
      ],
      canDisable: true
    },
    {
      id: "marketing",
      title: "Marketing Cookies",
      icon: Globe,
      color: "bg-purple-100 text-purple-600",
      description: "These cookies may be set through our site by our advertising partners to build a profile of your interests.",
      examples: [
        "Advertising preference cookies",
        "Social media integration",
        "Remarketing pixels",
        "Campaign tracking"
      ],
      canDisable: true
    }
  ];

  const thirdPartyServices = [
    {
      name: "Google Analytics",
      purpose: "Website analytics and user behavior tracking",
      cookies: "_ga, _gid, _gat",
      retention: "Up to 2 years",
      optOut: "https://tools.google.com/dlpage/gaoptout"
    },
    {
      name: "YouTube",
      purpose: "Video content delivery and analytics",
      cookies: "VISITOR_INFO1_LIVE, YSC, PREF",
      retention: "Up to 1 year",
      optOut: "Through Google Ad Settings"
    },
    {
      name: "Hotjar",
      purpose: "User experience analytics and heatmaps",
      cookies: "_hjid, _hjSessionUser, _hjSession",
      retention: "Up to 1 year",
      optOut: "https://www.hotjar.com/legal/compliance/opt-out"
    },
    {
      name: "Intercom",
      purpose: "Customer support chat functionality",
      cookies: "intercom-id, intercom-session",
      retention: "Up to 1 year",
      optOut: "Through browser settings"
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-800 via-gray-800 to-slate-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Cookie className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Cookie Policy</h1>
            <p className="text-xl text-gray-300 mb-8">
              Learn about how we use cookies and similar technologies to enhance your experience on our platform.
            </p>
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <Clock className="h-5 w-5" />
              <span>Last updated: {lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* What Are Cookies */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What Are Cookies?</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.
              </p>
              <p>
                Cookies allow websites to remember your preferences, login status, and other information that makes your browsing experience more convenient and personalized.
              </p>
              <p>
                We use cookies and similar technologies (such as web beacons, pixels, and local storage) to enhance your experience on our educational platform and provide you with relevant content and features.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Types of Cookies */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Types of Cookies We Use</h2>
          
          <div className="space-y-8">
            {cookieTypes.map((type, index) => (
              <div key={type.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className={`w-12 h-12 ${type.color} rounded-xl flex items-center justify-center`}>
                    {React.createElement(type.icon, { className: "h-6 w-6" })}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{type.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        type.canDisable 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {type.canDisable ? 'Optional' : 'Required'}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-4">{type.description}</p>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Examples:</h4>
                      <ul className="space-y-1">
                        {type.examples.map((example, exampleIndex) => (
                          <li key={exampleIndex} className="flex items-start space-x-2 text-gray-700">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span>{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Third-Party Services */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Third-Party Services</h2>
          <p className="text-gray-700 mb-8 text-center">
            We work with trusted third-party services that may also set cookies on your device. Here are the main services we use:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {thirdPartyServices.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{service.name}</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium text-gray-900">Purpose: </span>
                    <span className="text-gray-700">{service.purpose}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Cookies: </span>
                    <span className="text-gray-700 font-mono text-xs">{service.cookies}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Retention: </span>
                    <span className="text-gray-700">{service.retention}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-900">Opt-out: </span>
                    <a href={service.optOut} className="text-blue-600 hover:text-blue-700 underline" target="_blank" rel="noopener noreferrer">
                      {service.optOut.includes('http') ? 'Opt-out link' : service.optOut}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Managing Cookies */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Managing Your Cookie Preferences</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Settings className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cookie Settings</h3>
              <p className="text-gray-700 mb-6">
                You can manage your cookie preferences through our cookie consent banner or by accessing your account settings.
              </p>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors">
                Manage Cookie Settings
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Globe className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Browser Settings</h3>
              <p className="text-gray-700 mb-6">
                You can also control cookies through your browser settings. Most browsers allow you to block or delete cookies.
              </p>
              <div className="space-y-2">
                <a href="https://support.google.com/chrome/answer/95647" className="block text-blue-600 hover:text-blue-700 text-sm" target="_blank" rel="noopener noreferrer">
                  Chrome Cookie Settings
                </a>
                <a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" className="block text-blue-600 hover:text-blue-700 text-sm" target="_blank" rel="noopener noreferrer">
                  Firefox Cookie Settings
                </a>
                <a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" className="block text-blue-600 hover:text-blue-700 text-sm" target="_blank" rel="noopener noreferrer">
                  Safari Cookie Settings
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-yellow-50 rounded-2xl p-6">
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-yellow-600 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Important Note</h4>
                <p className="text-gray-700 text-sm">
                  Disabling certain cookies may affect the functionality of our platform. Essential cookies cannot be disabled as they are necessary for the website to function properly. If you disable functional or analytics cookies, some features may not work as expected.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Questions About Cookies?</h2>
            <p className="text-gray-700 mb-6">
              If you have any questions about our use of cookies or this Cookie Policy, please contact us:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-600 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <p className="text-gray-700">privacy@visdomwaves.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Globe className="h-5 w-5 text-blue-600 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Address</p>
                  <p className="text-gray-700">
                    Visdom Waves Innovations Private Limited<br />
                    KPHB, Kukatpally, Hyderabad, 500085
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Updates */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Updates to This Policy</h2>
            <p className="text-gray-700 mb-4">
              We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. When we make changes, we will:
            </p>
            
            <ul className="space-y-2 text-gray-700 mb-6">
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Update the "Last Updated" date at the top of this policy</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Notify you through our cookie consent banner if significant changes are made</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Provide you with the opportunity to review and update your cookie preferences</span>
              </li>
            </ul>
            
            <p className="text-gray-700">
              We recommend that you review this Cookie Policy periodically to stay informed about our use of cookies and related technologies.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
