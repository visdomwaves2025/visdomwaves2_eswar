import React from 'react';
import { Shield, Eye, Lock, Users, Globe, FileText, Clock, Mail } from 'lucide-react';

export default function PrivacyPolicy() {
  const lastUpdated = "January 15, 2025";

  const sections = [
    {
      id: "information-collection",
      title: "Information We Collect",
      icon: Eye,
      content: [
        {
          subtitle: "Personal Information",
          text: "We collect information you provide directly to us, such as when you create an account, enroll in courses, or contact us for support. This may include your name, email address, phone number, educational background, and payment information."
        },
        {
          subtitle: "Usage Information", 
          text: "We automatically collect information about your use of our platform, including your learning progress, course interactions, time spent on lessons, quiz results, and device information."
        },
        {
          subtitle: "Technical Information",
          text: "We collect technical data such as your IP address, browser type, operating system, device identifiers, and cookies to improve our services and ensure platform security."
        }
      ]
    },
    {
      id: "information-use",
      title: "How We Use Your Information",
      icon: Users,
      content: [
        {
          subtitle: "Educational Services",
          text: "We use your information to provide personalized learning experiences, track your progress, recommend relevant content, and facilitate communication with instructors and peers."
        },
        {
          subtitle: "Platform Improvement",
          text: "Your usage data helps us improve our AI algorithms, develop new features, enhance user experience, and optimize our educational content and delivery methods."
        },
        {
          subtitle: "Communication",
          text: "We may use your contact information to send you course updates, educational content, platform notifications, and important service announcements."
        },
        {
          subtitle: "Legal Compliance",
          text: "We may use your information to comply with legal obligations, resolve disputes, enforce our agreements, and protect the rights and safety of our users."
        }
      ]
    },
    {
      id: "information-sharing",
      title: "Information Sharing and Disclosure",
      icon: Globe,
      content: [
        {
          subtitle: "Educational Partners",
          text: "We may share your academic progress and achievements with educational institutions or employers who have enrolled you in our courses, subject to your consent and applicable privacy laws."
        },
        {
          subtitle: "Service Providers",
          text: "We work with trusted third-party service providers who assist us in operating our platform, processing payments, sending communications, and analyzing data. These providers are bound by confidentiality agreements."
        },
        {
          subtitle: "Legal Requirements",
          text: "We may disclose your information if required by law, court order, or government regulation, or if we believe disclosure is necessary to protect our rights, your safety, or the safety of others."
        },
        {
          subtitle: "Business Transfers",
          text: "In the event of a merger, acquisition, or sale of assets, your information may be transferred to the new entity, subject to the same privacy protections outlined in this policy."
        }
      ]
    },
    {
      id: "data-security",
      title: "Data Security and Protection",
      icon: Lock,
      content: [
        {
          subtitle: "Security Measures",
          text: "We implement industry-standard security measures including encryption, secure servers, firewalls, and access controls to protect your personal information from unauthorized access, alteration, or destruction."
        },
        {
          subtitle: "Data Retention",
          text: "We retain your personal information for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements. You may request deletion of your account and associated data at any time."
        },
        {
          subtitle: "International Transfers",
          text: "Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your data in accordance with applicable privacy laws."
        }
      ]
    },
    {
      id: "your-rights",
      title: "Your Privacy Rights",
      icon: Shield,
      content: [
        {
          subtitle: "Access and Portability",
          text: "You have the right to access, review, and obtain a copy of your personal information. You can export your learning data and course progress at any time through your account settings."
        },
        {
          subtitle: "Correction and Updates",
          text: "You can update or correct your personal information through your account profile. We encourage you to keep your information accurate and up-to-date for the best learning experience."
        },
        {
          subtitle: "Deletion and Opt-out",
          text: "You may request deletion of your account and personal data, subject to legal and contractual obligations. You can also opt-out of marketing communications while continuing to receive essential service notifications."
        },
        {
          subtitle: "Data Processing Objection",
          text: "You have the right to object to certain types of data processing, including automated decision-making and profiling, where applicable under local privacy laws."
        }
      ]
    },
    {
      id: "cookies-tracking",
      title: "Cookies and Tracking Technologies",
      icon: FileText,
      content: [
        {
          subtitle: "Cookie Usage",
          text: "We use cookies and similar technologies to enhance your browsing experience, remember your preferences, analyze platform usage, and provide personalized content recommendations."
        },
        {
          subtitle: "Cookie Types",
          text: "We use essential cookies for platform functionality, performance cookies for analytics, and preference cookies for personalization. You can manage cookie settings through your browser preferences."
        },
        {
          subtitle: "Third-party Analytics",
          text: "We may use third-party analytics services to understand how users interact with our platform. These services may collect information about your usage patterns and preferences."
        }
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-800 via-gray-800 to-slate-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-xl text-gray-300 mb-8">
              Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
            </p>
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <Clock className="h-5 w-5" />
              <span>Last updated: {lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Table of Contents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  {React.createElement(section.icon, { className: "h-4 w-4 text-blue-600" })}
                </div>
                <span className="font-medium text-gray-900">{section.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {sections.map((section, index) => (
              <div key={section.id} id={section.id} className="scroll-mt-20">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      {React.createElement(section.icon, { className: "h-6 w-6 text-blue-600" })}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                  </div>
                  
                  <div className="space-y-6">
                    {section.content.map((item, itemIndex) => (
                      <div key={itemIndex}>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.subtitle}</h3>
                        <p className="text-gray-700 leading-relaxed">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Us About Privacy</h2>
            <p className="text-gray-700 mb-6">
              If you have any questions about this Privacy Policy, your personal data, or would like to exercise your privacy rights, please contact us:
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
                    Flat no: 102, A block, Prabhat Signature Apartment<br />
                    Beside Kalamandir, KPHB, Kukatpally<br />
                    Hyderabad, 500085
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
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Changes to This Privacy Policy</h2>
            <p className="text-gray-700 mb-4">
              We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we make changes, we will:
            </p>
            
            <ul className="space-y-2 text-gray-700 mb-6">
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Update the "Last Updated" date at the top of this policy</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Notify you via email or platform notification for significant changes</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Provide a summary of key changes when applicable</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Maintain previous versions for your reference</span>
              </li>
            </ul>
            
            <p className="text-gray-700">
              Your continued use of our platform after any changes indicates your acceptance of the updated Privacy Policy. If you do not agree with the changes, you may discontinue using our services and request deletion of your account.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
