import React, { useState } from 'react';
import { Shield, MessageSquare, Heart, Users, Phone, AlertTriangle, Lock } from 'lucide-react';

const WomensCorner = () => {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [reportForm, setReportForm] = useState({
    type: '',
    description: '',
    location: '',
    anonymous: true
  });

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Shield },
    { id: 'anonymous-reporting', name: 'Anonymous Reporting', icon: Lock },
    { id: 'women-laws', name: 'Women-Specific Laws', icon: Shield },
    { id: 'mental-support', name: 'Mental Support', icon: Heart },
    { id: 'community', name: 'Community Forum', icon: Users },
  ];

  const womenSpecificLaws = [
    {
      title: 'Protection of Women from Domestic Violence Act, 2005',
      description: 'Provides protection to women from domestic violence and ensures their right to live in a violence-free home.',
      keyPoints: ['Right to residence', 'Protection orders', 'Monetary relief', 'Custody of children']
    },
    {
      title: 'Sexual Harassment at Workplace Act, 2013',
      description: 'Prevents and redresses sexual harassment of women at workplace and ensures safe working environment.',
      keyPoints: ['Internal Complaints Committee', 'Inquiry process', 'Interim relief', 'Punishment provisions']
    },
    {
      title: 'Dowry Prohibition Act, 1961',
      description: 'Prohibits the giving or taking of dowry and prescribes punishment for dowry-related offenses.',
      keyPoints: ['Dowry definition', 'Punishment for dowry', 'Burden of proof', 'Dowry death provisions']
    }
  ];

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate report submission
    alert('Your report has been submitted securely. Reference ID: WC' + Date.now().toString().slice(-6));
    setReportForm({ type: '', description: '', location: '', anonymous: true });
  };

  const renderTabContent = () => {
    switch (selectedTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-[#081C30] mb-4">Women's Safety & Support Hub</h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                A dedicated space for women's safety, legal support, and community connection. 
                Access resources, report incidents anonymously, and connect with a supportive community.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-pink-50 p-6 rounded-xl border border-pink-200">
                <Lock className="h-10 w-10 text-pink-600 mb-4" />
                <h3 className="text-xl font-semibold text-[#081C30] mb-3">Anonymous Reporting</h3>
                <p className="text-gray-600 mb-4">
                  Report incidents safely and anonymously. Your identity is protected while authorities are notified.
                </p>
                <button
                  onClick={() => setSelectedTab('anonymous-reporting')}
                  className="bg-pink-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-pink-700 transition-colors duration-200"
                >
                  File Report
                </button>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                <Shield className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold text-[#081C30] mb-3">Legal Protection</h3>
                <p className="text-gray-600 mb-4">
                  Learn about laws specifically designed to protect women's rights and ensure their safety.
                </p>
                <button
                  onClick={() => setSelectedTab('women-laws')}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors duration-200"
                >
                  Explore Laws
                </button>
              </div>

              <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                <Heart className="h-10 w-10 text-green-600 mb-4" />
                <h3 className="text-xl font-semibold text-[#081C30] mb-3">Mental Health Support</h3>
                <p className="text-gray-600 mb-4">
                  Access mental health resources, counseling services, and emotional support systems.
                </p>
                <button
                  onClick={() => setSelectedTab('mental-support')}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors duration-200"
                >
                  Get Support
                </button>
              </div>

              <div className="bg-purple-50 p-6 rounded-xl border border-purple-200">
                <Users className="h-10 w-10 text-purple-600 mb-4" />
                <h3 className="text-xl font-semibold text-[#081C30] mb-3">Community Forum</h3>
                <p className="text-gray-600 mb-4">
                  Connect with other women, share experiences, and build a supportive community network.
                </p>
                <button
                  onClick={() => setSelectedTab('community')}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700 transition-colors duration-200"
                >
                  Join Community
                </button>
              </div>
            </div>

            {/* Emergency Contacts */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Phone className="h-6 w-6 text-red-600" />
                <h3 className="text-xl font-semibold text-[#081C30]">Emergency Helplines</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="font-bold text-red-600 text-xl">100</div>
                  <div className="text-sm text-gray-600">Police Emergency</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="font-bold text-red-600 text-xl">1091</div>
                  <div className="text-sm text-gray-600">Women's Helpline</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="font-bold text-red-600 text-xl">181</div>
                  <div className="text-sm text-gray-600">Women in Distress</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'anonymous-reporting':
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center">
              <Lock className="h-16 w-16 text-[#081C30] mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-[#081C30] mb-2">Anonymous Reporting</h2>
              <p className="text-gray-600">
                Your safety and privacy are our priorities. This form is completely anonymous and secure.
              </p>
            </div>

            <form onSubmit={handleReportSubmit} className="bg-white p-6 rounded-xl border border-gray-200 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type of Incident</label>
                <select
                  value={reportForm.type}
                  onChange={(e) => setReportForm({...reportForm, type: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#081C30] focus:border-transparent"
                  required
                >
                  <option value="">Select incident type</option>
                  <option value="harassment">Harassment</option>
                  <option value="domestic-violence">Domestic Violence</option>
                  <option value="workplace-harassment">Workplace Harassment</option>
                  <option value="stalking">Stalking</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={reportForm.description}
                  onChange={(e) => setReportForm({...reportForm, description: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg h-32 focus:ring-2 focus:ring-[#081C30] focus:border-transparent"
                  placeholder="Describe the incident (optional details you're comfortable sharing)"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location (General Area)</label>
                <input
                  type="text"
                  value={reportForm.location}
                  onChange={(e) => setReportForm({...reportForm, location: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#081C30] focus:border-transparent"
                  placeholder="City, neighborhood (no specific addresses needed)"
                />
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="anonymous"
                  checked={reportForm.anonymous}
                  onChange={(e) => setReportForm({...reportForm, anonymous: e.target.checked})}
                  className="h-4 w-4 text-[#081C30] focus:ring-[#081C30] border-gray-300 rounded"
                />
                <label htmlFor="anonymous" className="text-sm text-gray-700">
                  Keep this report completely anonymous
                </label>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium mb-1">Your Privacy is Protected:</p>
                    <p>No personal information is collected. Reports are encrypted and securely transmitted to relevant authorities.</p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#081C30] text-white py-3 px-4 rounded-lg font-semibold hover:bg-opacity-90 transition-colors duration-200"
              >
                Submit Anonymous Report
              </button>
            </form>
          </div>
        );

      case 'women-laws':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[#081C30] mb-4">Women-Specific Legal Protections</h2>
              <p className="text-gray-600">
                Understanding the laws designed specifically to protect women's rights and ensure their safety.
              </p>
            </div>

            <div className="space-y-6">
              {womenSpecificLaws.map((law, index) => (
                <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl font-semibold text-[#081C30] mb-3">{law.title}</h3>
                  <p className="text-gray-600 mb-4">{law.description}</p>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Key Provisions:</h4>
                    <ul className="space-y-1">
                      {law.keyPoints.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-center space-x-2 text-gray-600">
                          <div className="w-2 h-2 bg-[#081C30] rounded-full flex-shrink-0"></div>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'mental-support':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <Heart className="h-16 w-16 text-[#081C30] mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-[#081C30] mb-4">Mental Health & Emotional Support</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Your mental health matters. Access resources, support groups, and professional help when you need it.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="text-xl font-semibold text-[#081C30] mb-4">Crisis Support Hotlines</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">National Suicide Prevention</span>
                    <span className="font-bold text-green-600">9152987821</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Women's Crisis Line</span>
                    <span className="font-bold text-green-600">1091</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Mental Health Helpline</span>
                    <span className="font-bold text-green-600">1800-599-0019</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="text-xl font-semibold text-[#081C30] mb-4">Self-Care Resources</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Guided meditation sessions</li>
                  <li>• Stress management techniques</li>
                  <li>• Breathing exercises</li>
                  <li>• Journal prompts for healing</li>
                  <li>• Sleep improvement tips</li>
                  <li>• Anxiety management tools</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200 md:col-span-2">
                <h3 className="text-xl font-semibold text-[#081C30] mb-4">Professional Counseling</h3>
                <p className="text-gray-600 mb-4">
                  Connect with licensed therapists and counselors who specialize in women's mental health, trauma recovery, and crisis intervention.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="bg-[#081C30] text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors duration-200">
                    Find a Therapist
                  </button>
                  <button className="border-2 border-[#081C30] text-[#081C30] px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    Join Support Group
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'community':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <Users className="h-16 w-16 text-[#081C30] mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-[#081C30] mb-4">Community Support Forum</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Connect with other women, share experiences, and build lasting support networks in a safe, moderated environment.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h3 className="text-lg font-semibold text-[#081C30] mb-4">Recent Discussions</h3>
                  <div className="space-y-4">
                    {[
                      { title: "Workplace Rights - Know Your Options", replies: 23, time: "2 hours ago" },
                      { title: "Support for Single Mothers", replies: 18, time: "4 hours ago" },
                      { title: "Legal Aid Resources in Mumbai", replies: 12, time: "1 day ago" },
                      { title: "Self-Defense Classes Recommendations", replies: 31, time: "2 days ago" }
                    ].map((discussion, index) => (
                      <div key={index} className="border-l-4 border-[#081C30] pl-4 py-2">
                        <h4 className="font-medium text-gray-800">{discussion.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <span>{discussion.replies} replies</span>
                          <span>{discussion.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h3 className="text-lg font-semibold text-[#081C30] mb-4">Start a New Discussion</h3>
                  <textarea
                    placeholder="Share your thoughts, ask questions, or offer support to the community..."
                    className="w-full p-3 border border-gray-300 rounded-lg h-24 focus:ring-2 focus:ring-[#081C30] focus:border-transparent"
                  />
                  <div className="mt-3 flex justify-end">
                    <button className="bg-[#081C30] text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors duration-200">
                      Post
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h3 className="text-lg font-semibold text-[#081C30] mb-4">Community Guidelines</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Be respectful and supportive</li>
                    <li>• No personal information sharing</li>
                    <li>• Report inappropriate content</li>
                    <li>• Help create a safe space</li>
                    <li>• Follow confidentiality rules</li>
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200">
                  <h3 className="text-lg font-semibold text-[#081C30] mb-4">Popular Topics</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Legal Rights', 'Mental Health', 'Career Support', 'Safety Tips', 'Family Law', 'Self Care'].map((topic, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {topic}
                      </span>
                    ))}
                  </div>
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
    <div className="min-h-screen py-12 px-4 bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#081C30] mb-4">Women's Corner</h1>
          <p className="text-xl text-gray-600">
            Your dedicated space for safety, support, and empowerment
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 bg-white p-2 rounded-xl shadow-sm border border-gray-200">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
                    selectedTab === tab.id
                      ? 'bg-[#081C30] text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  <span className="text-sm font-medium">{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default WomensCorner;