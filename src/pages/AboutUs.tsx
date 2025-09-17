import React from 'react';
import { Target, Eye, Heart, Users, Shield } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="min-h-screen py-16 px-4 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200 shadow-sm mb-8">
            <Scale className="h-5 w-5 text-[#081C30] mr-2" />
            <span className="text-sm font-medium text-[#081C30]">About Our Platform</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#081C30] to-[#1a365d] bg-clip-text text-transparent mb-8 leading-tight">About LawSakhi</h1>
          <p className="text-2xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
            Bridging the gap between legal complexity and public understanding, while ensuring 
            women's safety and empowerment through technology and community support.
          </p>
        </div>

        {/* Mission, Vision, Purpose Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="group bg-white p-10 rounded-3xl shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-5 rounded-2xl w-fit mx-auto mb-8 group-hover:scale-110 transition-transform duration-300">
              <Target className="h-12 w-12 text-[#081C30]" />
            </div>
            <h3 className="text-3xl font-bold text-[#081C30] mb-6">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              To democratize legal knowledge and provide accessible safety resources, 
              empowering every individual with the tools they need to navigate legal challenges confidently.
            </p>
          </div>

          <div className="group bg-white p-10 rounded-3xl shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-5 rounded-2xl w-fit mx-auto mb-8 group-hover:scale-110 transition-transform duration-300">
              <Eye className="h-12 w-12 text-[#081C30]" />
            </div>
            <h3 className="text-3xl font-bold text-[#081C30] mb-6">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              A society where legal awareness is universal, women feel secure, and everyone has 
              immediate access to emergency support and legal guidance when needed.
            </p>
          </div>

          <div className="group bg-white p-10 rounded-3xl shadow-lg border border-gray-100 text-center hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
            <div className="bg-gradient-to-br from-pink-50 to-rose-100 p-5 rounded-2xl w-fit mx-auto mb-8 group-hover:scale-110 transition-transform duration-300">
              <Heart className="h-12 w-12 text-[#081C30]" />
            </div>
            <h3 className="text-3xl font-bold text-[#081C30] mb-6">Our Purpose</h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              To break down complex legal barriers, create a safer environment for women, 
              and build a supportive community that stands together against injustice.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 md:p-16 mb-20 shadow-lg border border-gray-100">
          <h2 className="text-4xl font-bold text-[#081C30] mb-10 text-center">Our Story</h2>
          <div className="prose prose-xl max-w-none text-gray-700 space-y-8 leading-relaxed">
            <p>
              LawSakhi was born from a simple yet powerful observation: legal knowledge should not be a privilege 
              reserved for the few, but a fundamental right accessible to all. Too often, people find themselves 
              lost in the maze of legal procedures, unable to understand their rights or seek proper recourse.
            </p>
            <p>
              Our journey began when we recognized the urgent need for a platform that could bridge this gap, 
              particularly focusing on women's safety and empowerment. We realized that legal awareness combined 
              with immediate emergency support could transform how people navigate challenges and protect themselves.
            </p>
            <p>
              Today, LawSakhi stands as a comprehensive platform that not only educates but also empowers. 
              We've simplified complex IPC sections, created supportive communities, and integrated emergency 
              response systems to ensure that help is always within reach.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-[#081C30] mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="flex items-start space-x-6 group">
              <div className="bg-gradient-to-br from-[#081C30] to-[#1a365d] rounded-2xl p-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-semibold text-[#081C30] mb-4">Accessibility</h3>
                <p className="text-gray-600 text-lg leading-relaxed">Making legal knowledge accessible to everyone, regardless of their background or education level.</p>
              </div>
            </div>

            <div className="flex items-start space-x-6 group">
              <div className="bg-gradient-to-br from-[#081C30] to-[#1a365d] rounded-2xl p-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-semibold text-[#081C30] mb-4">Safety First</h3>
                <p className="text-gray-600 text-lg leading-relaxed">Prioritizing user safety through robust emergency systems and secure, anonymous reporting.</p>
              </div>
            </div>

            <div className="flex items-start space-x-6 group">
              <div className="bg-gradient-to-br from-[#081C30] to-[#1a365d] rounded-2xl p-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-semibold text-[#081C30] mb-4">Empathy</h3>
                <p className="text-gray-600 text-lg leading-relaxed">Understanding and addressing the real challenges people face in legal situations.</p>
              </div>
            </div>

            <div className="flex items-start space-x-6 group">
              <div className="bg-gradient-to-br from-[#081C30] to-[#1a365d] rounded-2xl p-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Target className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-semibold text-[#081C30] mb-4">Innovation</h3>
                <p className="text-gray-600 text-lg leading-relaxed">Leveraging technology to create better, more effective solutions for legal awareness and safety.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Team or Contact CTA */}
        <div className="relative bg-gradient-to-br from-[#081C30] via-[#1a365d] to-[#2d4a6b] rounded-3xl p-12 md:p-16 text-center text-white overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-8">Join Our Mission</h2>
            <p className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Be part of a community that believes in justice, safety, and empowerment. 
            Together, we can create a more informed and secure society.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="/contact"
                className="group bg-white text-[#081C30] px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg"
              >
                <span className="flex items-center justify-center">
                  Contact Us
                  <svg className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
              <a
                href="/explore"
                className="group border-2 border-white text-white px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-white hover:text-[#081C30] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
              >
                <span className="flex items-center justify-center">
                  Explore Platform
                  <BookOpen className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform duration-200" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;