import React, { useState } from 'react';
import { Download, Palette, Type, Layout, Eye, Zap, Check, Globe, Lock, Shield, BarChart3, Users } from 'lucide-react';
import { downloadStyleGuide } from './utils/styleGuideGenerator';

function App() {
  const [activeSection, setActiveSection] = useState('overview');

  const handleDownloadStyleGuide = () => {
    downloadStyleGuide();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src="/Veridaq Logo.png" alt="Veridaq Logo" className="w-8 h-8" />
              <span className="text-2xl font-semibold text-gray-900">Veridaq</span>
            </div>
            <div className="flex items-center space-x-4">
              <nav className="hidden md:flex items-center space-x-8">
                <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Solutions</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Industries</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Blog</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Why Us</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">Contact</a>
              </nav>
              <div className="flex items-center space-x-3">
                <button className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Secure CMS
                </button>
                <button 
                  onClick={handleDownloadStyleGuide}
                  className="bg-slate-900 hover:bg-black text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Download Style Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Navigation */}
        <nav className="mb-12">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'overview', label: 'Overview', icon: Eye },
              { id: 'logo', label: 'Logo', icon: Zap },
              { id: 'colors', label: 'Colors', icon: Palette },
              { id: 'typography', label: 'Typography', icon: Type },
              { id: 'components', label: 'Components', icon: Layout }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id)}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 text-sm font-medium transition-all ${
                  activeSection === id
                    ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white hover:shadow-sm'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Overview Section */}
        {activeSection === 'overview' && (
          <div className="space-y-16">
            {/* Hero Section */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center bg-slate-900 text-white px-3 py-1 rounded-full text-sm font-medium mb-6">
                  <Check className="w-4 h-4 mr-2" />
                  EU AMLR 2027 Ready
                </div>
                <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Advanced KYC & AML Solutions for EU AMLR 2027 Compliance
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  Veridaq offers a comprehensive suite of tools designed to streamline your compliance efforts, 
                  reduce risk, and protect your business in today's complex regulatory landscape.
                </p>
                
                {/* Feature badges */}
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <div className="w-6 h-6 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Shield className="w-4 h-4 text-purple-600" />
                    </div>
                    <span className="text-sm font-medium">EU AMLR 2027 Ready</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <div className="w-6 h-6 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Shield className="w-4 h-4 text-orange-600" />
                    </div>
                    <span className="text-sm font-medium">GDPR Compliant</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <div className="w-6 h-6 bg-teal-100 rounded-lg flex items-center justify-center">
                      <Globe className="w-4 h-4 text-teal-600" />
                    </div>
                    <span className="text-sm font-medium">Global Coverage</span>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-slate-900 hover:bg-black text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center">
                    Book Demo Now
                    <span className="ml-2">→</span>
                  </button>
                  <div className="flex gap-4">
                    <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                      <div className="w-6 h-6 bg-red-50 rounded-lg flex items-center justify-center">
                        <span className="text-red-600 text-xs">📋</span>
                      </div>
                      <span className="text-sm font-medium">Get Compliance Checklist</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                      <div className="w-6 h-6 bg-red-50 rounded-lg flex items-center justify-center">
                        <span className="text-red-600 text-xs">📊</span>
                      </div>
                      <span className="text-sm font-medium">Calculate ROI</span>
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Dashboard Preview */}
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                  <div className="bg-slate-900 p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white font-medium">ComplianceAI</span>
                    </div>
                    <span className="text-slate-300 text-sm">Dashboard</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance Dashboard</h3>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-yellow-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-gray-900">28</div>
                        <div className="text-sm text-gray-600">Pending Reviews</div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-gray-900">14</div>
                        <div className="text-sm text-gray-600">Active Cases</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Risk Assessment</span>
                        <span className="text-green-600 font-medium">Compliant</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">KYC Screening</span>
                        <span className="text-green-600 font-medium">Compliant</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">AML Monitoring</span>
                        <span className="text-green-600 font-medium">Active</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  99.9%
                </div>
              </div>
            </div>

            {/* Technology Stack Section */}
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-12">Advanced Technology Stack</h2>
              <div className="grid md:grid-cols-4 gap-6 mb-16">
                <div className="bg-white p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <Zap className="w-6 h-6 text-gray-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Real-time Processing</h3>
                  <p className="text-gray-600 text-sm">Instant verification & monitoring</p>
                </div>

                <div className="bg-white p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <Lock className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Bank-grade Security</h3>
                  <p className="text-gray-600 text-sm">End-to-end encryption</p>
                </div>

                <div className="bg-white p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <Globe className="w-6 h-6 text-teal-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Global Coverage</h3>
                  <p className="text-gray-600 text-sm">200+ countries supported</p>
                </div>

                <div className="bg-white p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <Layout className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">API-first Design</h3>
                  <p className="text-gray-600 text-sm">Seamless system integration</p>
                </div>
              </div>
            </div>

            {/* Regulatory Excellence Section */}
            <div className="text-center bg-gray-50 rounded-2xl p-12">
              <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-8">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Regulatory Excellence by Design</h2>
              <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
                Our platform is built from the ground up with EU regulatory requirements in mind, ensuring 
                your business stays compliant as regulations evolve.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">2027</div>
                  <div className="text-gray-600 font-medium">EU AMLR Ready</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-teal-600 mb-2">200+</div>
                  <div className="text-gray-600 font-medium">Countries Supported</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-emerald-600 mb-2">24/7</div>
                  <div className="text-gray-600 font-medium">Real-time Monitoring</div>
                </div>
              </div>
            </div>

            {/* CMS Dashboard Preview */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                      <Layout className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Content Management Dashboard</h3>
                      <p className="text-sm text-gray-600">Manage your blog content with advanced SEO tools and AI-powered translations across 11 languages</p>
                    </div>
                  </div>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Demo Mode</span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-4 gap-4 mb-8">
                  <div className="bg-gray-50 p-4 rounded-xl text-center">
                    <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Type className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">6</div>
                    <div className="text-sm text-gray-600">Total Posts</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-xl text-center">
                    <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">6</div>
                    <div className="text-sm text-gray-600">Published</div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-xl text-center">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">11</div>
                    <div className="text-sm text-gray-600">Languages</div>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-xl text-center">
                    <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">28</div>
                    <div className="text-sm text-gray-600">AI Translations</div>
                  </div>
                </div>
                
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h4>
                    <p className="text-gray-600 text-sm mb-6">Get started with common content management tasks</p>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
                          <Type className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900">Create New Post</h5>
                          <p className="text-sm text-gray-600">Write and publish a new blog post with SEO optimization</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                          <Globe className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900">Manage Translations</h5>
                          <p className="text-sm text-gray-600">Review and create multilingual content versions</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h4>
                    <p className="text-gray-600 text-sm mb-6">Latest updates and changes to your content</p>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                        <div>
                          <p className="font-medium text-gray-900">Published: What CASPs Need to Know About Crypto Compliance?</p>
                          <p className="text-sm text-gray-500">9/23/2025</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-gray-900 rounded-full mt-2"></div>
                        <div>
                          <p className="font-medium text-gray-900">Published: What Counts as an Ultimate Beneficial Owner Under AMLD-6?</p>
                          <p className="text-sm text-gray-500">9/22/2025</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Final CTA */}
            <div className="bg-slate-900 rounded-2xl p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to get started?</h2>
              <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                Book a demo to see how Veridaq can streamline your compliance processes.
              </p>
              <button className="bg-white text-slate-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Book Demo Now →
              </button>
            </div>
          </div>
        )}

        {/* Logo Section */}
        {activeSection === 'logo' && (
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Logo System</h2>
              
              <div className="grid lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="bg-white p-12 rounded-xl border border-gray-100 text-center">
                    <div className="inline-flex items-center space-x-3">
                      <img src="/Veridaq Logo.png" alt="Veridaq Logo" className="w-12 h-12" />
                      <span className="text-3xl font-semibold text-gray-900">Veridaq</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-4">Primary Logo - Light Background</p>
                  </div>

                  <div className="bg-slate-900 p-12 rounded-xl text-center">
                    <div className="inline-flex items-center space-x-3">
                      <img src="/Veridaq Logo.png" alt="Veridaq Logo" className="w-12 h-12" />
                      <span className="text-3xl font-semibold text-white">Veridaq</span>
                    </div>
                    <p className="text-sm text-slate-400 mt-4">Primary Logo - Dark Background</p>
                  </div>

                  <div className="bg-gray-100 p-12 rounded-xl text-center">
                    <img src="/Veridaq Logo.png" alt="Veridaq Logo" className="w-16 h-16 mx-auto" />
                    <p className="text-sm text-gray-500 mt-4">Logo Mark Only</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900">Usage Guidelines</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">Maintain minimum clear space equal to the height of the logo mark</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">Minimum size: 24px height for digital, 0.5" for print</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">Use on backgrounds with sufficient contrast</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">Never modify colors, proportions, or add effects</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">Do not place on busy backgrounds or low contrast surfaces</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Colors Section */}
        {activeSection === 'colors' && (
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Color System</h2>
              
              <div className="space-y-12">
                {/* Primary Colors */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Primary Colors</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-slate-900 h-32 rounded-xl flex items-end p-4">
                      <div className="text-white">
                        <p className="font-semibold">Slate 900</p>
                        <p className="text-sm opacity-90">#0F172A</p>
                        <p className="text-xs opacity-75 mt-1">Primary Dark</p>
                      </div>
                    </div>
                    <div className="bg-slate-700 h-32 rounded-xl flex items-end p-4">
                      <div className="text-white">
                        <p className="font-semibold">Slate 700</p>
                        <p className="text-sm opacity-90">#334155</p>
                        <p className="text-xs opacity-75 mt-1">Secondary Dark</p>
                      </div>
                    </div>
                    <div className="bg-orange-500 h-32 rounded-xl flex items-end p-4">
                      <div className="text-white">
                        <p className="font-semibold">Orange 500</p>
                        <p className="text-sm opacity-90">#F97316</p>
                        <p className="text-xs opacity-75 mt-1">Accent</p>
                      </div>
                    </div>
                    <div className="bg-orange-400 h-32 rounded-xl flex items-end p-4">
                      <div className="text-white">
                        <p className="font-semibold">Orange 400</p>
                        <p className="text-sm opacity-90">#FB923C</p>
                        <p className="text-xs opacity-75 mt-1">Accent Light</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Neutral Colors */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Neutral Colors</h3>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                    <div className="bg-gray-900 h-24 rounded-xl flex items-end p-3">
                      <div className="text-white">
                        <p className="text-sm font-medium">Gray 900</p>
                        <p className="text-xs opacity-75">#111827</p>
                      </div>
                    </div>
                    <div className="bg-gray-700 h-24 rounded-xl flex items-end p-3">
                      <div className="text-white">
                        <p className="text-sm font-medium">Gray 700</p>
                        <p className="text-xs opacity-75">#374151</p>
                      </div>
                    </div>
                    <div className="bg-gray-500 h-24 rounded-xl flex items-end p-3">
                      <div className="text-white">
                        <p className="text-sm font-medium">Gray 500</p>
                        <p className="text-xs opacity-75">#6B7280</p>
                      </div>
                    </div>
                    <div className="bg-gray-300 h-24 rounded-xl flex items-end p-3">
                      <div className="text-gray-700">
                        <p className="text-sm font-medium">Gray 300</p>
                        <p className="text-xs opacity-75">#D1D5DB</p>
                      </div>
                    </div>
                    <div className="bg-gray-100 h-24 rounded-xl flex items-end p-3 border">
                      <div className="text-gray-700">
                        <p className="text-sm font-medium">Gray 100</p>
                        <p className="text-xs opacity-75">#F3F4F6</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 h-24 rounded-xl flex items-end p-3 border">
                      <div className="text-gray-700">
                        <p className="text-sm font-medium">Gray 50</p>
                        <p className="text-xs opacity-75">#F9FAFB</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Colors */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Status & Accent Colors</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-blue-600 h-24 rounded-xl flex items-end p-4">
                      <div className="text-white">
                        <p className="font-medium">Blue 600</p>
                        <p className="text-sm opacity-90">#2563EB</p>
                        <p className="text-xs opacity-75 mt-1">Info</p>
                      </div>
                    </div>
                    <div className="bg-emerald-600 h-24 rounded-xl flex items-end p-4">
                      <div className="text-white">
                        <p className="font-medium">Emerald 600</p>
                        <p className="text-sm opacity-90">#059669</p>
                        <p className="text-xs opacity-75 mt-1">Success</p>
                      </div>
                    </div>
                    <div className="bg-amber-500 h-24 rounded-xl flex items-end p-4">
                      <div className="text-white">
                        <p className="font-medium">Amber 500</p>
                        <p className="text-sm opacity-90">#F59E0B</p>
                        <p className="text-xs opacity-75 mt-1">Warning</p>
                      </div>
                    </div>
                    <div className="bg-red-600 h-24 rounded-xl flex items-end p-4">
                      <div className="text-white">
                        <p className="font-medium">Red 600</p>
                        <p className="text-sm opacity-90">#DC2626</p>
                        <p className="text-xs opacity-75 mt-1">Error</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Typography Section */}
        {activeSection === 'typography' && (
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Typography System</h2>
              
              <div className="space-y-12">
                <div className="grid lg:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-8">Display & Headings</h3>
                    <div className="space-y-6">
                      <div>
                        <h1 className="text-5xl font-bold text-gray-900 mb-2">Display Large</h1>
                        <p className="text-sm text-gray-500">48px / Bold / Line height 1.1 / -0.02em</p>
                      </div>
                      <div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">Heading 1</h1>
                        <p className="text-sm text-gray-500">36px / Bold / Line height 1.2</p>
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Heading 2</h2>
                        <p className="text-sm text-gray-500">30px / Bold / Line height 1.2</p>
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold text-gray-900 mb-2">Heading 3</h3>
                        <p className="text-sm text-gray-500">24px / Semibold / Line height 1.3</p>
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-gray-900 mb-2">Heading 4</h4>
                        <p className="text-sm text-gray-500">20px / Semibold / Line height 1.4</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-8">Body Text</h3>
                    <div className="space-y-6">
                      <div>
                        <p className="text-xl text-gray-900 mb-2 leading-relaxed">Large body text for important introductory content and key messaging that needs emphasis.</p>
                        <p className="text-sm text-gray-500">20px / Regular / Line height 1.6</p>
                      </div>
                      <div>
                        <p className="text-lg text-gray-700 mb-2 leading-relaxed">Medium body text for secondary content and descriptions that support the main messaging.</p>
                        <p className="text-sm text-gray-500">18px / Regular / Line height 1.6</p>
                      </div>
                      <div>
                        <p className="text-base text-gray-600 mb-2 leading-relaxed">Regular body text for most content, descriptions, and general information throughout the application interface.</p>
                        <p className="text-sm text-gray-500">16px / Regular / Line height 1.5</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Small text for captions, labels, and secondary information that supports the main content without competing for attention.</p>
                        <p className="text-sm text-gray-500">14px / Regular / Line height 1.4</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-xl border border-gray-100">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Font Stack</h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Primary Font</h4>
                      <p className="text-lg text-gray-700 mb-1">Inter</p>
                      <p className="text-sm text-gray-500">Modern, highly legible sans-serif optimized for UI</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Fallback Stack</h4>
                      <p className="text-sm text-gray-600 font-mono">-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Components Section */}
        {activeSection === 'components' && (
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">UI Components</h2>
              
              <div className="space-y-12">
                {/* Buttons */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Buttons</h3>
                  <div className="flex flex-wrap gap-4 mb-6">
                    <button className="bg-slate-900 hover:bg-black text-white px-6 py-3 rounded-lg font-medium transition-colors">Primary</button>
                    <button className="bg-slate-700 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-medium transition-colors">Secondary</button>
                    <button className="border border-slate-300 text-slate-700 hover:bg-slate-50 px-6 py-3 rounded-lg font-medium transition-colors">Outline</button>
                    <button className="text-slate-700 hover:bg-slate-100 px-6 py-3 rounded-lg font-medium transition-colors">Ghost</button>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">Accent</button>
                    <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">Success</button>
                    <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">Danger</button>
                  </div>
                </div>

                {/* Cards */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Cards</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg transition-shadow">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                        <Shield className="w-6 h-6 text-blue-600" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Standard Card</h4>
                      <p className="text-gray-600">Basic card component with icon, title, and description for general content.</p>
                    </div>

                    <div className="bg-slate-900 rounded-xl p-6 text-white">
                      <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mb-4">
                        <Zap className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-lg font-semibold mb-2">Dark Card</h4>
                      <p className="text-slate-300">Premium card variant for highlighting important features or calls-to-action.</p>
                    </div>

                    <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
                      <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center mb-4">
                        <BarChart3 className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-lg font-semibold mb-2">Accent Card</h4>
                      <p className="text-orange-100">Gradient card for special promotions and featured content.</p>
                    </div>
                  </div>
                </div>

                {/* Form Elements */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Form Elements</h3>
                  <div className="max-w-md space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Text Input</label>
                      <input 
                        type="text" 
                        placeholder="Enter your text here"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Select Dropdown</label>
                      <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors">
                        <option>Choose an option</option>
                        <option>EU AMLR 2027 Ready</option>
                        <option>GDPR Compliant</option>
                        <option>Global Coverage</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Textarea</label>
                      <textarea 
                        placeholder="Enter your message"
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors resize-none"
                      ></textarea>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Badges & Tags</h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="bg-slate-900 text-white px-3 py-1 rounded-full text-sm font-medium">EU AMLR 2027 Ready</span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">GDPR Compliant</span>
                    <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">Global Coverage</span>
                    <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Featured</span>
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">Standard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Download CTA */}
        <div className="mt-20 bg-slate-900 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Complete Brand Guidelines</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Download the comprehensive brand style guide with all assets, specifications, and implementation guidelines.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleDownloadStyleGuide}
              className="bg-white text-slate-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors inline-flex items-center justify-center space-x-3"
            >
              <Download className="w-5 h-5" />
              <span>Download Style Guide PDF</span>
            </button>
            <button className="border border-slate-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-800 transition-colors">
              View Brand Assets
            </button>
          </div>
          <p className="text-slate-400 text-sm mt-6">Includes logo files, color swatches, typography specimens, and component library</p>
        </div>
      </div>
    </div>
  );
}

export default App;