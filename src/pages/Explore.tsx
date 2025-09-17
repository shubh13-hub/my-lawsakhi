import React, { useState } from 'react';
import { BookOpen, Video, MessageCircle, Search, FileText, Scale } from 'lucide-react';

const Explore = () => {
  const [selectedSection, setSelectedSection] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const ipcSections = [
    {
      section: 'Section 354',
      title: 'Assault on Women',
      description: 'Covers assault or use of criminal force on women with intent to outrage her modesty.',
      simplified: 'Protects women from inappropriate touching or assault that violates their dignity.'
    },
    {
      section: 'Section 376',
      title: 'Rape',
      description: 'Defines rape and prescribes punishment for the offense.',
      simplified: 'Serious crime involving non-consensual sexual intercourse, punishable by law.'
    },
    {
      section: 'Section 498A',
      title: 'Cruelty by Husband',
      description: 'Addresses cruelty by husband or his relatives towards a married woman.',
      simplified: 'Protects married women from physical or mental harassment by husband or in-laws.'
    },
    {
      section: 'Section 304B',
      title: 'Dowry Death',
      description: 'Deals with death of women due to dowry demands.',
      simplified: 'Addresses deaths caused by dowry harassment and demands.'
    },
    {
      section: 'Section 509',
      title: 'Insulting Modesty',
      description: 'Covers words, gestures, or acts intended to insult the modesty of a woman.',
      simplified: 'Protects women from verbal or gestural harassment that affects their dignity.'
    },
  ];

  const categories = [
    { id: 'overview', name: 'Overview', icon: Scale },
    { id: 'ipc-sections', name: 'IPC Sections', icon: FileText },
    { id: 'simplified-laws', name: 'Simplified Laws', icon: BookOpen },
    { id: 'video-guides', name: 'Video Guides', icon: Video },
    { id: 'ai-chatbot', name: 'AI Legal Assistant', icon: MessageCircle },
  ];

  const filteredSections = ipcSections.filter(section =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    section.section.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderContent = () => {
    switch (selectedSection) {
      case 'overview':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-[#081C30] mb-4">Legal Knowledge Hub</h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Access comprehensive legal information, simplified explanations, and interactive resources 
                to better understand your rights and legal remedies.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <FileText className="h-10 w-10 text-[#081C30] mb-4" />
                <h3 className="text-xl font-semibold text-[#081C30] mb-3">500+ IPC Sections</h3>
                <p className="text-gray-600">Comprehensive coverage of Indian Penal Code sections with detailed explanations.</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <BookOpen className="h-10 w-10 text-[#081C30] mb-4" />
                <h3 className="text-xl font-semibold text-[#081C30] mb-3">Simplified Language</h3>
                <p className="text-gray-600">Complex legal terms broken down into easy-to-understand explanations.</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <Video className="h-10 w-10 text-[#081C30] mb-4" />
                <h3 className="text-xl font-semibold text-[#081C30] mb-3">Video Guides</h3>
                <p className="text-gray-600">Visual learning through expertly crafted video explanations.</p>
              </div>
            </div>
          </div>
        );

      case 'ipc-sections':
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <h2 className="text-2xl font-bold text-[#081C30]">IPC Sections</h2>
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search sections..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#081C30] focus:border-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-6">
              {filteredSections.map((section, index) => (
                <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <span className="bg-[#081C30] text-white px-3 py-1 rounded-full text-sm font-semibold">
                          {section.section}
                        </span>
                        <h3 className="text-xl font-semibold text-[#081C30]">{section.title}</h3>
                      </div>
                      <p className="text-gray-600 mb-3">{section.description}</p>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-[#081C30] mb-2">Simplified Explanation:</h4>
                        <p className="text-gray-700">{section.simplified}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'simplified-laws':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#081C30]">Simplified Legal Concepts</h2>
            <div className="grid gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="text-xl font-semibold text-[#081C30] mb-4">Understanding Your Rights</h3>
                <div className="space-y-4 text-gray-600">
                  <p><strong>Right to Equality:</strong> Every person is equal before the law, regardless of gender, religion, or social status.</p>
                  <p><strong>Right to Privacy:</strong> Your personal information and private life are protected by law.</p>
                  <p><strong>Right to Safety:</strong> You have the right to live without fear of violence or harassment.</p>
                  <p><strong>Right to Legal Representation:</strong> You can seek legal help and representation in court.</p>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="text-xl font-semibold text-[#081C30] mb-4">Legal Process Simplified</h3>
                <div className="space-y-4 text-gray-600">
                  <p><strong>Filing a Complaint:</strong> You can file a police complaint (FIR) for any criminal offense.</p>
                  <p><strong>Court Proceedings:</strong> Cases go through investigation, trial, and judgment phases.</p>
                  <p><strong>Evidence Matters:</strong> Collect and preserve evidence to support your case.</p>
                  <p><strong>Legal Aid:</strong> Free legal assistance is available for those who cannot afford it.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'video-guides':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#081C30]">Video Learning Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['Understanding Your Rights', 'Filing a Police Complaint', 'Domestic Violence Laws', 'Workplace Harassment'].map((title, index) => (
                <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                    <Video className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#081C30] mb-2">{title}</h3>
                  <p className="text-gray-600 text-sm mb-4">Learn about {title.toLowerCase()} through our comprehensive video guide.</p>
                  <button className="bg-[#081C30] text-white px-4 py-2 rounded-lg text-sm hover:bg-opacity-90 transition-colors duration-200">
                    Watch Video
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'ai-chatbot':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#081C30]">AI Legal Assistant</h2>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="text-center py-12">
                <MessageCircle className="h-16 w-16 text-[#081C30] mx-auto mb-6" />
                <h3 className="text-2xl font-semibold text-[#081C30] mb-4">AI Legal Assistant</h3>
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Get instant answers to your legal questions. Our AI assistant can help you understand 
                  legal concepts, find relevant laws, and guide you through legal procedures.
                </p>
                <button className="bg-[#081C30] text-white px-8 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-colors duration-200">
                  Start Conversation
                </button>
              </div>
              
              <div className="border-t border-gray-200 pt-6">
                <h4 className="font-semibold text-[#081C30] mb-4">Common Questions:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    "How do I file a police complaint?",
                    "What are my rights as a woman?",
                    "How to report workplace harassment?",
                    "What is the process for divorce?"
                  ].map((question, index) => (
                    <button
                      key={index}
                      className="text-left p-3 bg-gray-50 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#081C30] mb-4">Explore Legal Resources</h1>
          <p className="text-xl text-gray-600">
            Comprehensive legal information and resources at your fingertips
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-24">
              <h3 className="font-semibold text-[#081C30] mb-4">Categories</h3>
              <nav className="space-y-2">
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedSection(category.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                        selectedSection === category.id
                          ? 'bg-[#081C30] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <IconComponent className="h-5 w-5" />
                      <span>{category.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;