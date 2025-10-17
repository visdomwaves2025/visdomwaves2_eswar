import React from 'react';
import { FileText, Users, Shield, AlertTriangle, Scale, Globe, Clock, Mail } from 'lucide-react';

export default function TermsOfService() {
  const lastUpdated = "January 15, 2025";

  const sections = [
    {
      id: "acceptance-terms",
      title: "Acceptance of Terms",
      icon: FileText,
      content: [
        {
          subtitle: "Agreement to Terms",
          text: "By accessing or using the Visdom Waves platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing our services."
        },
        {
          subtitle: "Eligibility",
          text: "You must be at least 13 years old to use our services. If you are under 18, you must have parental or guardian consent. By using our platform, you represent that you meet these age requirements and have the authority to enter into this agreement."
        },
        {
          subtitle: "Account Registration",
          text: "To access certain features, you must create an account with accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account."
        }
      ]
    },
    {
      id: "platform-usage",
      title: "Platform Usage and Conduct",
      icon: Users,
      content: [
        {
          subtitle: "Permitted Use",
          text: "You may use our platform for lawful educational purposes only. This includes accessing courses, participating in discussions, completing assessments, and engaging with educational content in accordance with our community guidelines."
        },
        {
          subtitle: "Prohibited Activities",
          text: "You may not use our platform to: share inappropriate content, harass other users, attempt to gain unauthorized access, distribute malware, violate intellectual property rights, or engage in any illegal activities."
        },
        {
          subtitle: "Content Standards",
          text: "All user-generated content must be respectful, educational, and appropriate for a learning environment. We reserve the right to remove content that violates our community standards or these terms."
        },
        {
          subtitle: "Academic Integrity",
          text: "You must maintain academic honesty and integrity. Cheating, plagiarism, sharing answers inappropriately, or helping others cheat is strictly prohibited and may result in account suspension or termination."
        }
      ]
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property Rights",
      icon: Shield,
      content: [
        {
          subtitle: "Our Content",
          text: "All content on our platform, including courses, videos, text, graphics, logos, and software, is owned by Visdom Waves or our licensors and is protected by copyright, trademark, and other intellectual property laws."
        },
        {
          subtitle: "Limited License",
          text: "We grant you a limited, non-exclusive, non-transferable license to access and use our platform for personal, educational purposes. You may not copy, distribute, modify, or create derivative works from our content without permission."
        },
        {
          subtitle: "User Content",
          text: "You retain ownership of content you create and submit to our platform. By submitting content, you grant us a worldwide, royalty-free license to use, display, and distribute your content in connection with our services."
        },
        {
          subtitle: "Copyright Infringement",
          text: "We respect intellectual property rights and expect our users to do the same. If you believe your copyright has been infringed, please contact us with a detailed notice as outlined in our Copyright Policy."
        }
      ]
    },
    {
      id: "payments-subscriptions",
      title: "Payments and Subscriptions",
      icon: Scale,
      content: [
        {
          subtitle: "Pricing and Fees",
          text: "Course prices and subscription fees are clearly displayed on our platform. All prices are subject to change with notice. You agree to pay all applicable fees and taxes associated with your use of our services."
        },
        {
          subtitle: "Payment Processing",
          text: "Payments are processed through secure third-party payment processors. You must provide accurate payment information and authorize us to charge your chosen payment method for all applicable fees."
        },
        {
          subtitle: "Refund Policy",
          text: "We offer a 7-day money-back guarantee for most courses. Refund requests must be submitted within the specified period and meet our refund criteria. Some courses or services may have different refund terms."
        },
        {
          subtitle: "Subscription Terms",
          text: "Subscription services automatically renew unless cancelled before the renewal date. You can cancel your subscription at any time through your account settings. Cancellation takes effect at the end of the current billing period."
        }
      ]
    },
    {
      id: "disclaimers-limitations",
      title: "Disclaimers and Limitations",
      icon: AlertTriangle,
      content: [
        {
          subtitle: "Service Availability",
          text: "We strive to maintain platform availability but cannot guarantee uninterrupted service. We may temporarily suspend or restrict access for maintenance, updates, or other operational reasons."
        },
        {
          subtitle: "Educational Outcomes",
          text: "While we provide high-quality educational content, we cannot guarantee specific learning outcomes, exam results, or career advancement. Your success depends on various factors including effort, prior knowledge, and external circumstances."
        },
        {
          subtitle: "Third-Party Content",
          text: "Our platform may include content from third-party providers or links to external websites. We are not responsible for the accuracy, availability, or content of third-party materials."
        },
        {
          subtitle: "Limitation of Liability",
          text: "To the maximum extent permitted by law, Visdom Waves shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our platform or services."
        }
      ]
    },
    {
      id: "termination-suspension",
      title: "Account Termination and Suspension",
      icon: Globe,
      content: [
        {
          subtitle: "Termination by You",
          text: "You may terminate your account at any time by contacting our support team or using the account deletion feature in your settings. Upon termination, your access to paid content will continue until the end of your billing period."
        },
        {
          subtitle: "Termination by Us",
          text: "We may suspend or terminate your account if you violate these terms, engage in prohibited activities, or for other legitimate business reasons. We will provide notice when possible, except in cases of serious violations."
        },
        {
          subtitle: "Effect of Termination",
          text: "Upon termination, your right to access our platform ceases immediately. We may retain certain information as required by law or for legitimate business purposes, as outlined in our Privacy Policy."
        },
        {
          subtitle: "Data Retention",
          text: "After account termination, we may retain your data for a reasonable period to comply with legal obligations, resolve disputes, and enforce our agreements. You may request data deletion subject to applicable laws."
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
              <FileText className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Terms of Service</h1>
            <p className="text-xl text-gray-300 mb-8">
              These terms govern your use of our platform and services. Please read them carefully before using Visdom Waves.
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

      {/* Terms Content */}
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

      {/* Governing Law */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-yellow-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Governing Law and Jurisdiction</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                These Terms of Service are governed by and construed in accordance with the laws of India, without regard to conflict of law principles.
              </p>
              <p>
                Any disputes arising from or relating to these terms or your use of our platform shall be subject to the exclusive jurisdiction of the courts in Hyderabad, Telangana, India.
              </p>
              <p>
                If any provision of these terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary so that the remaining terms remain in full force and effect.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            <p className="text-gray-700 mb-6">
              If you have any questions about these Terms of Service or need clarification on any provisions, please contact us:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-600 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <p className="text-gray-700">legal@visdomwaves.com</p>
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
                    Hyderabad, 500085, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Changes to Terms */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Changes to These Terms</h2>
            <p className="text-gray-700 mb-4">
              We reserve the right to modify these Terms of Service at any time. When we make changes, we will:
            </p>
            
            <ul className="space-y-2 text-gray-700 mb-6">
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Update the "Last Updated" date at the top of this document</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Notify you via email or platform notification for material changes</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Provide a reasonable notice period before changes take effect</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <span>Highlight significant changes in our communications</span>
              </li>
            </ul>
            
            <p className="text-gray-700">
              Your continued use of our platform after the effective date of any changes constitutes acceptance of the revised terms. If you do not agree to the modified terms, you must stop using our services and may terminate your account.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
