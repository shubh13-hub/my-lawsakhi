import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Users, BookOpen, Shield, MessageCircle, AlertTriangle } from 'lucide-react';

const Homepage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-24 px-4 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full opacity-20 blur-3xl"></div>
        </div>
        
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200 shadow-sm mb-6">
              <Scale className="h-5 w-5 text-[#081C30] mr-2" />
              <span className="text-sm font-medium text-[#081C30]">Legal Awareness Platform</span>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-[#081C30] via-[#1a365d] to-[#2d4a6b] bg-clip-text text-transparent mb-6 leading-tight">
            LawSakhi
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-8 leading-relaxed">
            Your Legal Guide & Safety Companion
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Empowering you with legal knowledge, women's safety resources, and instant emergency support. 
            Navigate the legal landscape with confidence and stay protected.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/explore"
              className="group bg-gradient-to-r from-[#081C30] to-[#1a365d] text-white px-10 py-4 rounded-2xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
            >
              <span className="flex items-center">
                Explore Laws
                <svg className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
            <Link
              to="/womens-corner"
              className="group bg-white/90 backdrop-blur-sm border-2 border-[#081C30] text-[#081C30] px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-[#081C30] hover:text-white transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg"
            >
              <span className="flex items-center">
                <Shield className="mr-2 h-5 w-5" />
                Women's Corner
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-[#081C30] to-[#1a365d] bg-clip-text text-transparent mb-6">
            Why Choose LawSakhi?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive legal support and safety features designed with you in mind
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-white p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                <Scale className="h-8 w-8 text-[#081C30]" />
              </div>
              <h3 className="text-2xl font-semibold text-[#081C30] mb-4">Legal Awareness</h3>
              <p className="text-gray-600 leading-relaxed">
                Comprehensive IPC sections explained in simple language. Understand your rights and legal remedies.
              </p>
            </div>
            
            <div className="group bg-white p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="bg-gradient-to-br from-pink-50 to-rose-100 p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8 text-[#081C30]" />
              </div>
              <h3 className="text-2xl font-semibold text-[#081C30] mb-4">Women's Safety</h3>
              <p className="text-gray-600 leading-relaxed">
                Dedicated section for women's safety with anonymous reporting and mental support resources.
              </p>
            </div>
            
            <div className="group bg-white p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="bg-gradient-to-br from-red-50 to-pink-100 p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                <AlertTriangle className="h-8 w-8 text-[#FF4C4C]" />
              </div>
              <h3 className="text-2xl font-semibold text-[#081C30] mb-4">Emergency SOS</h3>
              <p className="text-gray-600 leading-relaxed">
                Quick access emergency button that alerts police and emergency contacts in crisis situations.
              </p>
            </div>
            
            <div className="group bg-white p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="h-8 w-8 text-[#081C30]" />
              </div>
              <h3 className="text-2xl font-semibold text-[#081C30] mb-4">AI Legal Assistant</h3>
              <p className="text-gray-600 leading-relaxed">
                Get instant answers to your legal questions with our AI-powered chatbot assistant.
              </p>
            </div>
            
            <div className="group bg-white p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="bg-gradient-to-br from-purple-50 to-violet-100 p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-8 w-8 text-[#081C30]" />
              </div>
              <h3 className="text-2xl font-semibold text-[#081C30] mb-4">Simplified Laws</h3>
              <p className="text-gray-600 leading-relaxed">
                Complex legal jargon broken down into easy-to-understand explanations with video guides.
              </p>
            </div>
            
            <div className="group bg-white p-8 rounded-3xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="bg-gradient-to-br from-orange-50 to-amber-100 p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-8 w-8 text-[#081C30]" />
              </div>
              <h3 className="text-2xl font-semibold text-[#081C30] mb-4">Community Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect with others, share experiences, and get support through our community forum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-br from-[#081C30] via-[#1a365d] to-[#2d4a6b] py-24 px-4 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-8 leading-tight">
            Ready to Empower Yourself?
          </h2>
          <p className="text-2xl text-gray-300 mb-12 leading-relaxed">
            Join thousands of users who trust LawSakhi for legal guidance and safety support.
          </p>
          <Link
            to="/explore"
            className="group inline-flex items-center bg-white text-[#081C30] px-12 py-5 rounded-2xl font-semibold text-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-2xl"
          >
            Get Started Today
            <svg className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Homepage;