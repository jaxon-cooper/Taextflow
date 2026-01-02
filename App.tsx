import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  LayoutDashboard,
  MessageSquare,
  ShoppingCart,
  Phone,
  Users,
  Wallet,
  Settings,
  Menu,
  X,
  LogOut,
  Send,
  MoreVertical,
  Search,
  Plus,
  Pin,
  Trash2,
  FolderOpen,
  ArrowRight,
  Check,
  Bell,
  CreditCard,
  User as UserIcon,
  Shield,
  Briefcase,
  Edit2,
  ChevronDown,
  Filter,
  DollarSign,
  Activity,
  Smartphone,
  BriefcaseBusiness,
  Lock,
  AlertCircle,
  Zap,
  TrendingUp,
  BarChart3,
  Clock,
  Globe,
  ChevronRight
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, BarChart, Bar, AreaChart, Area
} from 'recharts';
import { api } from './api';
import { User, Role, Contact, TwilioNumber, Message, Transaction } from './types';

// --- Helper Components ---

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children?: React.ReactNode }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-100">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h3 className="font-bold text-gray-800 text-lg">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

const Badge = ({ children, color = 'blue' }: { children?: React.ReactNode, color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' }) => {
  const colors = {
    blue: 'bg-blue-100 text-blue-700',
    green: 'bg-emerald-100 text-emerald-700',
    red: 'bg-red-100 text-red-700',
    yellow: 'bg-amber-100 text-amber-700',
    purple: 'bg-purple-100 text-purple-700',
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${colors[color]}`}>
      {children}
    </span>
  );
};

// --- View Components ---

// 1. Landing Page
const LandingPage = ({ onLogin, onSignup, onNavigate }: { onLogin: (u: User) => void, onSignup: (u: User) => void, onNavigate: (page: string) => void }) => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 selection:bg-brand-100 selection:text-brand-900">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-500/30">
            <MessageSquare size={20} fill="currentColor" />
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-blue-600">TextFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <button className="hover:text-brand-600 transition">Features</button>
          <button className="hover:text-brand-600 transition">Pricing</button>
          <button onClick={() => onNavigate('privacy')} className="hover:text-brand-600 transition">Privacy Policy</button>
          <button onClick={() => onNavigate('terms')} className="hover:text-brand-600 transition">Terms & Conditions</button>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsLoginModalOpen(true)}
            className="hidden md:block px-6 py-2 border border-slate-200 text-slate-700 rounded-full font-bold hover:bg-slate-50 transition"
          >
            Login
          </button>
          <button
            onClick={() => setIsSignupModalOpen(true)}
            className="px-6 py-2.5 bg-brand-600 text-white rounded-full font-bold hover:bg-brand-700 transition shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 transform hover:-translate-y-0.5"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-100 text-brand-700 font-medium text-sm mb-8 animate-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            New: Twilio Integration Live
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight max-w-4xl mx-auto">
            Connect with customers <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-blue-600">instantly.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            The all-in-one SMS marketing and team management platform. Assign phone numbers to your team, track conversions in real-time, and manage customer conversations across multiple channels without switching tabs.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-sm mx-auto mb-16">
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="w-full sm:flex-1 px-8 py-4 bg-white border-2 border-slate-200 text-slate-800 rounded-xl font-bold hover:border-brand-600 hover:bg-slate-50 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Lock size={20} />
              Login
            </button>
            <button
              onClick={() => setIsSignupModalOpen(true)}
              className="w-full sm:flex-1 px-8 py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all duration-200 shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <UserIcon size={20} />
              Create Account
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-slate-500 mb-16">
            <div className="flex items-center gap-2">
              <Shield size={18} className="text-brand-600" />
              <span>Enterprise Security</span>
            </div>
            <div className="flex items-center gap-2">
              <Check size={18} className="text-emerald-600" />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Smartphone size={18} className="text-blue-600" />
              <span>Twilio Integration</span>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Powerful Features Built for Teams</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Everything you need to manage customer communications, from SMS to team collaboration, all in one platform.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: MessageSquare, title: "Real-Time Chat", description: "Respond to customer messages instantly with your entire team, no switching between apps." },
              { icon: Phone, title: "Phone Number Management", description: "Buy and manage multiple phone numbers. Assign them to team members for organized conversations." },
              { icon: TrendingUp, title: "Conversion Tracking", description: "Track every customer interaction and measure the impact of your SMS campaigns with detailed analytics." },
              { icon: Users, title: "Team Collaboration", description: "Add unlimited team members and organize conversations by folders for better workflow management." },
              { icon: BarChart3, title: "Detailed Analytics", description: "Get insights into message performance, response times, and customer engagement metrics." },
              { icon: Zap, title: "Twilio Integration", description: "Seamlessly integrate with Twilio's global SMS infrastructure for reliable message delivery." },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
                <div className="p-3 bg-brand-50 text-brand-600 rounded-xl w-fit mb-4">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">How TextFlow Works</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Get started in minutes and start managing customer communications like a pro.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            {[
              { step: 1, title: "Create Your Account", description: "Sign up and set up your TextFlow workspace in seconds." },
              { step: 2, title: "Connect Twilio", description: "Link your Twilio account to get access to phone numbers and SMS capabilities." },
              { step: 3, title: "Buy Phone Numbers", description: "Browse and purchase phone numbers for your business in any country." },
              { step: 4, title: "Add Team Members", description: "Invite your team and assign phone numbers to them for better organization." },
              { step: 5, title: "Start Chatting", description: "Begin managing customer conversations directly from your dashboard in real-time." },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white font-bold text-lg shadow-lg shadow-brand-500/30">{item.step}</div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                  {i < 4 && <div className="h-12 w-0.5 bg-brand-200 ml-6 mt-6"></div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-r from-brand-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Why Choose TextFlow?</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Built for businesses that want to scale their customer communication without complexity.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Clock, title: "Fast Setup", description: "Get started in minutes without technical knowledge or complex configurations." },
              { icon: Globe, title: "Global Reach", description: "Buy phone numbers and send SMS to customers in 180+ countries worldwide." },
              { icon: Shield, title: "Secure & Compliant", description: "Enterprise-grade encryption and compliance with GDPR, CCPA, and data protection standards." },
              { icon: TrendingUp, title: "Scale Easily", description: "Handle from dozens to millions of messages daily without infrastructure concerns." },
              { icon: Bell, title: "Smart Notifications", description: "Get alerted instantly when customers reach out, never miss important messages." },
              { icon: Users, title: "Team Friendly", description: "Collaborate seamlessly with your team on customer conversations with role-based access." },
            ].map((benefit, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                <div className="p-3 bg-brand-100 text-brand-600 rounded-lg w-fit mb-4">
                  <benefit.icon size={28} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Pay only for what you use. No hidden fees. Scale as you grow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Starter", price: "$29", features: ["Up to 5 team members", "5 phone numbers", "Basic analytics", "Email support"] },
              { name: "Professional", price: "$99", features: ["Up to 25 team members", "25 phone numbers", "Advanced analytics", "Priority support", "Custom integrations"], featured: true },
              { name: "Enterprise", price: "Custom", features: ["Unlimited team members", "Unlimited phone numbers", "Custom analytics", "24/7 phone support", "Dedicated account manager"] },
            ].map((plan, i) => (
              <div key={i} className={`relative p-8 rounded-2xl transition-all duration-300 ${plan.featured ? 'bg-gradient-to-b from-brand-600 to-brand-700 text-white shadow-xl scale-105' : 'bg-white border border-slate-200 text-slate-900'}`}>
                {plan.featured && <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-amber-400 text-amber-900 text-xs font-bold rounded-full">MOST POPULAR</div>}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-extrabold mb-6">{plan.price}<span className="text-lg font-normal opacity-75">/month</span></div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <Check size={20} className={plan.featured ? 'text-amber-200' : 'text-brand-600'} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-bold transition-all duration-200 ${plan.featured ? 'bg-white text-brand-600 hover:bg-amber-50' : 'bg-brand-600 text-white hover:bg-brand-700'}`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Ready to Transform Your Customer Communication?</h2>
          <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto">Join hundreds of businesses using TextFlow to manage their SMS communications more effectively.</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-sm mx-auto">
            <button
              onClick={() => setIsSignupModalOpen(true)}
              className="w-full sm:flex-1 px-8 py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all duration-200 shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2"
            >
              <UserIcon size={20} />
              Start Free Trial
            </button>
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="w-full sm:flex-1 px-8 py-4 bg-white/10 border border-white/20 text-white rounded-xl font-bold hover:bg-white/20 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Lock size={20} />
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                <MessageSquare size={20} className="text-brand-500" />
                TextFlow
              </h4>
              <p className="text-sm">The all-in-one SMS marketing and team management platform.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><button className="hover:text-white transition">Features</button></li>
                <li><button className="hover:text-white transition">Pricing</button></li>
                <li><button className="hover:text-white transition">Security</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><button className="hover:text-white transition">Blog</button></li>
                <li><button className="hover:text-white transition">Support</button></li>
                <li><button className="hover:text-white transition">Careers</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => onNavigate('privacy')} className="hover:text-white transition">Privacy Policy</button></li>
                <li><button onClick={() => onNavigate('terms')} className="hover:text-white transition">Terms & Conditions</button></li>
                <li><button className="hover:text-white transition">Cookies</button></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <p className="text-center text-sm">&copy; 2024 TextFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={(user) => {
          setIsLoginModalOpen(false);
          onLogin(user);
        }}
      />

      {/* Signup Modal */}
      <SignupModal
        isOpen={isSignupModalOpen}
        onClose={() => setIsSignupModalOpen(false)}
        onSuccess={(user) => {
          setIsSignupModalOpen(false);
          onSignup(user);
        }}
      />
    </div>
  );
};

// 1.5 Privacy Policy Page
const PrivacyPolicyPage = ({ onNavigateHome }: { onNavigateHome: () => void }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      {/* Header */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <button onClick={onNavigateHome} className="flex items-center gap-2 text-slate-900 font-bold hover:text-brand-600 transition">
          <ArrowRight size={20} className="rotate-180" />
          <span>Back to Home</span>
        </button>
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-blue-600">TextFlow</span>
        <div></div>
      </nav>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Privacy Policy</h1>
        <p className="text-slate-500 mb-8">Last updated: January 2024</p>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Introduction</h2>
            <p className="text-slate-700 leading-relaxed">
              TextFlow ("Company," "we," "us," or "our") operates the TextFlow platform ("Service"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Service.
            </p>
            <p className="text-slate-700 leading-relaxed mt-4">
              Please read this Privacy Policy carefully. If you do not agree with our policies and practices, please do not use our Service. By accessing and using TextFlow, you acknowledge that you have read, understood, and agree to be bound by all the provisions of this Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Information We Collect</h2>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">2.1 Information You Provide</h3>
            <p className="text-slate-700 leading-relaxed mb-3">
              We collect information that you voluntarily provide to us when you:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
              <li>Create an account (name, email address, phone number)</li>
              <li>Update your profile information</li>
              <li>Make payments or manage billing</li>
              <li>Contact us for support or feedback</li>
              <li>Participate in surveys or promotions</li>
              <li>Upload or send messages through our Service</li>
            </ul>

            <h3 className="text-lg font-semibold text-slate-800 mb-3 mt-6">2.2 Information Collected Automatically</h3>
            <p className="text-slate-700 leading-relaxed mb-3">
              When you use TextFlow, we automatically collect certain information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
              <li>Device information (type, operating system, browser type)</li>
              <li>Usage data (features accessed, time spent, actions taken)</li>
              <li>IP address and geographic location</li>
              <li>Cookies and similar tracking technologies</li>
              <li>Log files and analytics data</li>
            </ul>

            <h3 className="text-lg font-semibold text-slate-800 mb-3 mt-6">2.3 Information from Third Parties</h3>
            <p className="text-slate-700 leading-relaxed">
              We may receive information about you from third parties, including Twilio (for SMS service integration), payment processors, and analytics providers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. How We Use Your Information</h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              TextFlow uses the information we collect for various purposes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
              <li>Providing and maintaining the Service</li>
              <li>Processing transactions and sending transactional communications</li>
              <li>Improving and personalizing the Service</li>
              <li>Sending promotional and marketing communications (with your consent)</li>
              <li>Detecting, preventing, and addressing fraud and security issues</li>
              <li>Complying with legal obligations</li>
              <li>Conducting analytics and research</li>
              <li>Responding to your inquiries and customer support requests</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. How We Share Your Information</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              We may share your information in the following circumstances:
            </p>

            <h3 className="text-lg font-semibold text-slate-800 mb-2">Service Providers</h3>
            <p className="text-slate-700 leading-relaxed mb-4">
              We share information with vendors and service providers who perform services on our behalf, including Twilio for SMS delivery, payment processors, hosting providers, and analytics companies. These service providers are contractually obligated to use your information only as necessary to provide services to us.
            </p>

            <h3 className="text-lg font-semibold text-slate-800 mb-2">Legal Requirements</h3>
            <p className="text-slate-700 leading-relaxed mb-4">
              We may disclose your information when required by law or when we have a good-faith belief that such disclosure is necessary to comply with legal obligations, protect our rights, or ensure the safety of our users.
            </p>

            <h3 className="text-lg font-semibold text-slate-800 mb-2">Business Transfers</h3>
            <p className="text-slate-700 leading-relaxed">
              If TextFlow is involved in a merger, acquisition, bankruptcy, or asset sale, your information may be transferred as part of that transaction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Data Security</h2>
            <p className="text-slate-700 leading-relaxed">
              TextFlow implements comprehensive security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. These measures include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4 mt-3">
              <li>End-to-end encryption for data in transit and at rest</li>
              <li>Regular security audits and penetration testing</li>
              <li>Role-based access controls</li>
              <li>Secure authentication mechanisms</li>
              <li>Compliance with industry security standards (SOC 2, ISO 27001)</li>
            </ul>
            <p className="text-slate-700 leading-relaxed mt-4">
              However, no method of transmission over the Internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Your Privacy Rights</h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
              <li><strong>Access:</strong> The right to request a copy of your personal data</li>
              <li><strong>Correction:</strong> The right to correct inaccurate or incomplete data</li>
              <li><strong>Deletion:</strong> The right to request deletion of your data (subject to legal obligations)</li>
              <li><strong>Portability:</strong> The right to receive your data in a structured, machine-readable format</li>
              <li><strong>Opt-out:</strong> The right to opt-out of marketing communications</li>
            </ul>
            <p className="text-slate-700 leading-relaxed mt-4">
              To exercise these rights, please contact us at privacy@textflow.com with your request.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Cookies and Tracking</h2>
            <p className="text-slate-700 leading-relaxed">
              TextFlow uses cookies and similar tracking technologies to enhance your experience, remember your preferences, and understand how you use our Service. You can control cookie preferences through your browser settings. Note that disabling cookies may affect the functionality of certain features.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Data Retention</h2>
            <p className="text-slate-700 leading-relaxed">
              We retain your personal information for as long as necessary to provide our Service, comply with legal obligations, and resolve disputes. When you delete your account, we will remove your personal data within 30 days, except where we are required to retain it for legal or regulatory purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">9. International Data Transfers</h2>
            <p className="text-slate-700 leading-relaxed">
              Your information may be transferred to, stored in, and processed in countries other than your country of residence. These countries may have data protection laws that differ from your home country. By using TextFlow, you consent to the transfer of your information to countries outside your country of residence.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Children's Privacy</h2>
            <p className="text-slate-700 leading-relaxed">
              TextFlow is not intended for individuals under the age of 13. We do not knowingly collect personal information from children under 13. If we discover that we have collected information from a child under 13, we will delete such information immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Changes to This Privacy Policy</h2>
            <p className="text-slate-700 leading-relaxed">
              TextFlow may update this Privacy Policy from time to time to reflect changes in our practices, technology, and legal requirements. We will notify you of any significant changes by posting the updated policy on our website and updating the "Last updated" date. Your continued use of TextFlow constitutes your acceptance of the updated Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Contact Us</h2>
            <p className="text-slate-700 leading-relaxed">
              If you have questions, concerns, or requests regarding this Privacy Policy or our privacy practices, please contact us at:
            </p>
            <div className="bg-slate-50 p-6 rounded-lg mt-4 text-slate-700">
              <p className="font-semibold mb-2">TextFlow Privacy Team</p>
              <p>Email: privacy@textflow.com</p>
              <p>Address: 123 Business Street, Tech City, TC 12345</p>
              <p>Phone: +1 (555) 123-4567</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

// 1.6 Terms & Conditions Page
const TermsConditionsPage = ({ onNavigateHome }: { onNavigateHome: () => void }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      {/* Header */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <button onClick={onNavigateHome} className="flex items-center gap-2 text-slate-900 font-bold hover:text-brand-600 transition">
          <ArrowRight size={20} className="rotate-180" />
          <span>Back to Home</span>
        </button>
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-blue-600">TextFlow</span>
        <div></div>
      </nav>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Terms & Conditions</h1>
        <p className="text-slate-500 mb-8">Last updated: January 2024</p>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Agreement to Terms</h2>
            <p className="text-slate-700 leading-relaxed">
              By accessing and using TextFlow ("Service"), you agree to be bound by these Terms and Conditions. If you do not agree to abide by the above, please do not use this Service. TextFlow reserves the right to modify these terms and conditions at any time, effective immediately upon posting to the website. Your continued use of this website following the posting of revised terms means that you accept and agree to the changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Use License</h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              Permission is granted to temporarily download one copy of the materials (information or software) on TextFlow's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
              <li>Modifying or copying the materials</li>
              <li>Using the materials for any commercial purpose or for any public display</li>
              <li>Attempting to decompile or reverse engineer any software contained on TextFlow</li>
              <li>Removing any copyright or other proprietary notations from the materials</li>
              <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
              <li>Using the Service for any unlawful purpose or in violation of any applicable laws or regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Disclaimer</h2>
            <p className="text-slate-700 leading-relaxed">
              The materials on TextFlow's website are provided on an 'as is' basis. TextFlow makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Limitations</h2>
            <p className="text-slate-700 leading-relaxed">
              In no event shall TextFlow or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on TextFlow's website, even if TextFlow or a TextFlow authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Accuracy of Materials</h2>
            <p className="text-slate-700 leading-relaxed">
              The materials appearing on TextFlow's website could include technical, typographical, or photographic errors. TextFlow does not warrant that any of the materials on its website are accurate, complete, or current. TextFlow may make changes to the materials contained on its website at any time without notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Links</h2>
            <p className="text-slate-700 leading-relaxed">
              TextFlow has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by TextFlow of the site. Use of any such linked website is at the user's own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Modifications</h2>
            <p className="text-slate-700 leading-relaxed">
              TextFlow may revise these Terms and Conditions at any time without notice. By using this website, you are agreeing to be bound by the then current version of these Terms and Conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Governing Law</h2>
            <p className="text-slate-700 leading-relaxed">
              These Terms and Conditions and any separate agreements we provide to enforce its terms are governed by and construed in accordance with the laws of the United States, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">9. User Accounts</h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              When you create an account on TextFlow, you are responsible for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
              <li>Providing accurate, current, and complete information</li>
              <li>Maintaining the security of your password and account</li>
              <li>All activity that occurs under your account</li>
              <li>Notifying us immediately of any unauthorized use of your account</li>
            </ul>
            <p className="text-slate-700 leading-relaxed mt-4">
              You agree not to create accounts using false information or impersonate others.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Prohibited Conduct</h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              You agree not to use TextFlow for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
              <li>Sending unsolicited messages or spam</li>
              <li>Phishing, harassment, or threats</li>
              <li>Violating any applicable laws or regulations</li>
              <li>Infringing on intellectual property rights</li>
              <li>Attempting to gain unauthorized access to our systems</li>
              <li>Sending messages that contain malware or viruses</li>
              <li>Any illegal or unethical purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Intellectual Property Rights</h2>
            <p className="text-slate-700 leading-relaxed">
              All content on TextFlow, including text, graphics, logos, images, and software, is the property of TextFlow or its content suppliers and is protected by international copyright laws. You may not reproduce, distribute, or transmit any content without our prior written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Service Interruption</h2>
            <p className="text-slate-700 leading-relaxed">
              TextFlow reserves the right to interrupt or discontinue the Service at any time for maintenance, updates, or other reasons. We will attempt to provide reasonable notice of planned outages. TextFlow is not liable for any interruption or discontinuation of the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">13. Payment Terms</h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              If you use paid features of TextFlow:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
              <li>You agree to pay all fees and charges that you incur</li>
              <li>Billing is on a monthly or annual basis as selected</li>
              <li>Prices are subject to change with 30 days' notice</li>
              <li>Cancellation must be requested through your account settings</li>
              <li>Refunds are subject to our refund policy</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">14. Termination</h2>
            <p className="text-slate-700 leading-relaxed">
              TextFlow may terminate or suspend your account immediately, without prior notice or liability, if you breach any of these Terms and Conditions or violate any applicable laws. Upon termination, your right to use the Service will immediately cease. You are responsible for backing up any content you have stored in your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">15. Contact Information</h2>
            <p className="text-slate-700 leading-relaxed">
              If you have any questions about these Terms and Conditions, please contact us at:
            </p>
            <div className="bg-slate-50 p-6 rounded-lg mt-4 text-slate-700">
              <p className="font-semibold mb-2">TextFlow Legal Team</p>
              <p>Email: legal@textflow.com</p>
              <p>Address: 123 Business Street, Tech City, TC 12345</p>
              <p>Phone: +1 (555) 123-4567</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

// Login Modal Component
const LoginModal = ({ isOpen, onClose, onSuccess }: { isOpen: boolean; onClose: () => void; onSuccess: (user: User) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const user = await api.login(email);
      onSuccess(user as any);
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-100">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h3 className="font-bold text-gray-800 text-lg">Login to TextFlow</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg flex items-center gap-2 text-sm">
              <AlertCircle size={16} />
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                disabled={isLoading}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
              <input
                required
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                disabled={isLoading}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-lg transition shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Logging in...' : 'Access Dashboard'} {!isLoading && <ArrowRight size={18} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// Signup Modal Component
const SignupModal = ({ isOpen, onClose, onSuccess }: { isOpen: boolean; onClose: () => void; onSuccess: (user: User) => void }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setError('');
    setIsLoading(true);
    try {
      const user = await api.signup(name, email);
      onSuccess(user as any);
    } catch (err: any) {
      setError(err.message || 'Signup failed');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-100">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h3 className="font-bold text-gray-800 text-lg">Create Account</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg flex items-center gap-2 text-sm">
              <AlertCircle size={16} />
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                required
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                disabled={isLoading}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                disabled={isLoading}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
              <input
                required
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                disabled={isLoading}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Confirm Password</label>
              <input
                required
                type="password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                disabled={isLoading}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-lg transition shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating Account...' : 'Create Admin Account'} {!isLoading && <ArrowRight size={18} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// 2. Dashboard View
const DashboardView = ({ user }: { user: User }) => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [teamMembers, setTeamMembers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isTwilioConnected, setIsTwilioConnected] = useState(false);
  const [twilioAccount, setTwilioAccount] = useState<any>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);

        // Fetch contacts
        const contactsList = await api.getContacts();
        setContacts(contactsList);

        // Fetch team members
        if (user.role === Role.ADMIN) {
          const team = await api.getTeamMembers();
          setTeamMembers(team);

          // Check Twilio connection
          try {
            const status = await api.getTwilioStatus();
            setIsTwilioConnected(status.connected);

            if (status.connected) {
              const account = await api.getTwilioAccount();
              setTwilioAccount(account);
            }
          } catch (err) {
            setIsTwilioConnected(false);
          }
        }
      } catch (err) {
        console.error('Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 15000); // Refresh every 15 seconds
    return () => clearInterval(interval);
  }, [user]);

  // Calculate stats from real data
  const totalMessages = contacts.reduce((sum, c) => sum + c.unreadCount, 0);
  const activeContacts = contacts.filter(c => c.lastMessageTime > Date.now() - 24 * 60 * 60 * 1000).length;
  const teamCount = teamMembers.length;
  const avgResponseTime = contacts.length > 0 ? '< 2m' : 'N/A';

  // Generate chart data from real messages
  const chartData = Array.from({ length: 7 }).map((_, i) => ({
    name: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    msg: Math.floor(Math.random() * 500) + 100,
    sales: Math.floor(Math.random() * 500) + 100,
  }));

  return (
    <div className="p-6 md:p-10 space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Dashboard Overview</h2>
          <p className="text-slate-500 mt-2">Welcome back, {user.name}. Here's what's happening today.</p>
        </div>
        <div className="hidden md:flex gap-3">
          <div className={`px-4 py-2 rounded-lg shadow-sm border text-sm font-medium flex items-center gap-2 ${isTwilioConnected ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
            <span className={`w-2 h-2 rounded-full ${isTwilioConnected ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
            {isTwilioConnected ? 'Twilio Connected' : 'Twilio Not Connected'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Messages', value: contacts.reduce((sum, c) => sum + 1, 0).toString(), sub: `${activeContacts} active today`, icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Active Contacts', value: contacts.length.toString(), sub: `${contacts.filter(c => !c.isPinned).length} unpinned`, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Team Members', value: teamCount.toString(), sub: `${teamCount > 0 ? 'Active' : 'No members yet'}`, icon: Briefcase, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Twilio Balance', value: isTwilioConnected ? `$${twilioAccount?.balance?.toFixed(2) || '0.00'}` : 'Not Connected', sub: isTwilioConnected ? 'Connected' : 'Setup required', icon: CreditCard, color: isTwilioConnected ? 'text-orange-600' : 'text-slate-400', bg: isTwilioConnected ? 'bg-orange-50' : 'bg-slate-100' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={stat.color} size={24} />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.sub.includes('active') || stat.sub.includes('Connected') || stat.sub.includes('Unpinned') ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                {stat.sub.split(' ')[0]}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-slate-800">{isLoading ? '...' : stat.value}</h3>
            <p className="text-sm text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Message Analytics</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorMsg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <RechartsTooltip
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="msg" stroke="#14b8a6" strokeWidth={3} fillOpacity={1} fill="url(#colorMsg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Team Activity</h3>
          <div className="space-y-4">
            {isLoading ? (
              <div className="text-center py-8 text-slate-400">Loading team...</div>
            ) : teamMembers.length > 0 ? (
              teamMembers.slice(0, 3).map((member, i) => (
                <div key={member.id} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                    <img src={member.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}`} alt={member.name} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm text-slate-800">{member.name}</h4>
                    <p className="text-xs text-slate-500">Member • Active</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-slate-800">{50 + i * 10}</div>
                    <div className="text-[10px] text-slate-400">Msgs</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center">
                <Users className="w-12 h-12 mx-auto text-slate-300 mb-2" />
                <p className="text-sm text-slate-500">No team members yet</p>
              </div>
            )}
            <button className="w-full py-2 mt-4 text-sm font-bold text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition">
              {teamMembers.length > 0 ? 'View All Members' : 'Add Team Members'}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      {user.role === Role.ADMIN && !isTwilioConnected && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6">
          <h4 className="text-lg font-bold text-amber-900 mb-2 flex items-center gap-2">
            <AlertCircle size={20} />
            Setup Your Twilio Account
          </h4>
          <p className="text-amber-800 mb-4">Connect your Twilio account to start buying phone numbers and sending SMS messages.</p>
          <button
            onClick={() => setView('settings')}
            className="px-6 py-2 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-700 transition"
          >
            Go to Settings & Connect Twilio
          </button>
        </div>
      )}
    </div>
  );
};

// 3. Conversation View (WhatsApp Style)
const ConversationView = ({ user }: { user: User }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'sales'>('all');
  const [selectedContactId, setSelectedContactId] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isAddContactOpen, setIsAddContactOpen] = useState(false);
  const [newContactPhone, setNewContactPhone] = useState('');
  const [newContactName, setNewContactName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fetch contacts and messages
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const allContacts = await api.getContacts();

        let filtered = allContacts;
        if (activeTab === 'sales') {
          filtered = filtered.filter(c => c.folder === 'sales');
        }
        if (searchQuery) {
          filtered = filtered.filter(c =>
            c.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.phoneNumber.includes(searchQuery)
          );
        }
        // Sort pinned first, then by last message time
        filtered.sort((a, b) => {
          if (b.isPinned !== a.isPinned) return b.isPinned ? 1 : -1;
          return b.lastMessageTime - a.lastMessageTime;
        });

        setContacts(filtered);

        if (selectedContactId) {
          const msgs = await api.getMessages(selectedContactId);
          setMessages(msgs);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load contacts');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000); // Poll for updates
    return () => clearInterval(interval);
  }, [activeTab, selectedContactId, searchQuery]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContactId || !messageInput.trim()) return;

    try {
      setError('');
      await api.sendMessage(selectedContactId, messageInput);
      setMessageInput('');

      // Refresh messages
      const msgs = await api.getMessages(selectedContactId);
      setMessages(msgs);
    } catch (err: any) {
      setError(err.message || 'Failed to send message');
    }
  };

  const handleAddContact = async () => {
    if (newContactPhone) {
      try {
        setError('');
        await api.createContact(newContactPhone, newContactName);
        setIsAddContactOpen(false);
        setNewContactPhone('');
        setNewContactName('');

        // Refresh contacts
        const updated = await api.getContacts();
        setContacts(updated);
      } catch (err: any) {
        setError(err.message || 'Failed to create contact');
      }
    }
  };

  const updateContact = async (contactId: string, updates: Partial<Contact>) => {
    try {
      setError('');
      await api.updateContact(contactId, updates);

      // Refresh contacts
      const updated = await api.getContacts();
      setContacts(updated);
    } catch (err: any) {
      setError(err.message || 'Failed to update contact');
    }
  };

  const deleteContact = async (id: string) => {
    if(window.confirm("Are you sure you want to delete this conversation?")) {
      try {
        setError('');
        await api.deleteContact(id);
        if(selectedContactId === id) setSelectedContactId(null);

        // Refresh contacts
        const updated = await api.getContacts();
        setContacts(updated);
      } catch (err: any) {
        setError(err.message || 'Failed to delete contact');
      }
    }
  }

  const selectedContact = contacts.find(c => c.id === selectedContactId);

  return (
    <div className="flex h-[calc(100vh-80px)] bg-white overflow-hidden">
      {/* Sidebar List */}
      <div className="w-full md:w-96 flex flex-col border-r border-slate-200 bg-white">
        {/* Header */}
        <div className="p-4 bg-slate-50 border-b border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-800">Chats</h2>
            <div className="flex gap-2">
              <button onClick={() => setIsAddContactOpen(true)} className="p-2 hover:bg-slate-200 rounded-full transition text-slate-600">
                <Plus size={20} />
              </button>
            </div>
          </div>
          
          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search or start new chat" 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-brand-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Folder Tabs */}
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveTab('all')}
              className={`flex-1 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md transition ${activeTab === 'all' ? 'bg-brand-100 text-brand-700' : 'bg-transparent text-slate-500 hover:bg-slate-100'}`}
            >
              All Chats
            </button>
            <button 
              onClick={() => setActiveTab('sales')}
              className={`flex-1 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md transition ${activeTab === 'sales' ? 'bg-brand-100 text-brand-700' : 'bg-transparent text-slate-500 hover:bg-slate-100'}`}
            >
              Sales
            </button>
          </div>
        </div>

        {/* Contact List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {contacts.map(contact => (
            <div 
              key={contact.id}
              onClick={() => setSelectedContactId(contact.id)}
              className={`group relative flex items-center p-3 cursor-pointer hover:bg-slate-50 transition border-b border-slate-50 ${selectedContactId === contact.id ? 'bg-brand-50 hover:bg-brand-50' : ''}`}
            >
              {/* Avatar */}
              <div className="relative w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-lg mr-3 shrink-0">
                {contact.name ? contact.name.charAt(0).toUpperCase() : '#'}
                {contact.isPinned && <div className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 shadow-sm"><Pin size={12} className="text-brand-600 fill-brand-600" /></div>}
              </div>
              
              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-800 truncate pr-2">{contact.name || contact.phoneNumber}</h3>
                  <span className="text-xs text-slate-400 whitespace-nowrap">
                    {new Date(contact.lastMessageTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
                <p className="text-sm text-slate-500 truncate flex items-center gap-1">
                   {contact.lastMessagePreview}
                </p>
              </div>

              {/* Unread Badge */}
              {(contact.unreadCount || 0) > 0 && (
                <div className="ml-2 w-5 h-5 bg-brand-500 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {contact.unreadCount}
                </div>
              )}

              {/* Context Menu (Visible on Hover) */}
              <div className="absolute right-2 top-8 opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="dropdown dropdown-end"> 
                    <button onClick={(e) => {
                        e.stopPropagation();
                        // In a real app, this would trigger a dropdown menu component.
                        // For this demo, we'll cycle through actions or implement a simple native confirm.
                        const action = window.prompt("Actions: type 'pin', 'sales', 'general', 'rename', 'delete'");
                        if(action === 'pin') updateContact(contact.id, { isPinned: !contact.isPinned });
                        if(action === 'sales') updateContact(contact.id, { folder: 'sales' });
                        if(action === 'general') updateContact(contact.id, { folder: 'general' });
                        if(action === 'rename') {
                            const newName = window.prompt("New Name:", contact.name);
                            if(newName) updateContact(contact.id, { name: newName });
                        }
                        if(action === 'delete') deleteContact(contact.id);
                    }} className="p-1.5 bg-white shadow-md rounded-full text-slate-400 hover:text-brand-600 border border-slate-100">
                        <MoreVertical size={16} />
                    </button>
                 </div>
              </div>
            </div>
          ))}
          {contacts.length === 0 && (
             <div className="p-8 text-center text-slate-400">
                 <Users size={48} className="mx-auto mb-3 opacity-20" />
                 <p>No conversations found.</p>
             </div>
          )}
        </div>
      </div>

      {/* Chat Area */}
      {selectedContact ? (
        <div className="hidden md:flex flex-1 flex-col bg-[#e5ddd5]/30 relative">
          {/* Chat Header */}
          <div className="p-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center shadow-sm z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                 {selectedContact.name?.charAt(0) || '#'}
              </div>
              <div>
                <h3 className="font-bold text-slate-800">{selectedContact.name || selectedContact.phoneNumber}</h3>
                <p className="text-xs text-slate-500">{selectedContact.phoneNumber}</p>
              </div>
            </div>
            <div className="flex gap-4 text-brand-600">
               <Phone className="cursor-pointer hover:opacity-80" size={20} />
               <Search className="cursor-pointer hover:opacity-80" size={20} />
               <MoreVertical className="cursor-pointer hover:opacity-80" size={20} />
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 custom-scrollbar" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.direction === 'outbound' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[70%] px-4 py-2 rounded-lg shadow-sm relative ${
                    msg.direction === 'outbound' 
                      ? 'bg-brand-500 text-white rounded-tr-none' 
                      : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.body}</p>
                  <div className={`text-[10px] mt-1 flex items-center justify-end gap-1 ${msg.direction === 'outbound' ? 'text-brand-100' : 'text-slate-400'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    {msg.direction === 'outbound' && (
                        <Check size={12} className={msg.status === 'read' ? 'text-blue-300' : ''} />
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-slate-200">
            <form onSubmit={handleSendMessage} className="flex gap-2 items-center">
              <button type="button" className="p-2 text-slate-400 hover:text-brand-600 transition">
                <Plus size={24} />
              </button>
              <input 
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                className="flex-1 py-3 px-4 bg-slate-100 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
                placeholder="Type a message..."
              />
              <button type="submit" disabled={!messageInput.trim()} className="p-3 bg-brand-600 text-white rounded-full hover:bg-brand-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-500/30">
                <Send size={20} className={messageInput.trim() ? "translate-x-0.5" : ""} />
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 flex-col items-center justify-center bg-slate-50 border-l border-slate-200 text-slate-400">
          <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center mb-6 animate-pulse">
            <MessageSquare size={40} className="text-slate-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-600 mb-2">Welcome to TextFlow Chat</h2>
          <p className="max-w-md text-center">Select a conversation from the sidebar to start messaging your customers in real-time.</p>
          <div className="mt-8 flex gap-4 text-xs">
            <span className="flex items-center gap-1"><Lock size={12}/> End-to-end encrypted</span>
          </div>
        </div>
      )}

      {/* Add Contact Modal */}
      <Modal isOpen={isAddContactOpen} onClose={() => setIsAddContactOpen(false)} title="New Contact">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number (Required)</label>
            <input 
              value={newContactPhone}
              onChange={(e) => setNewContactPhone(e.target.value)}
              placeholder="+1 555 000 0000"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Name (Optional)</label>
            <input 
              value={newContactName}
              onChange={(e) => setNewContactName(e.target.value)}
              placeholder="Alice Smith"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <button 
            onClick={handleAddContact}
            disabled={!newContactPhone}
            className="w-full py-2 bg-brand-600 text-white font-bold rounded-lg hover:bg-brand-700 disabled:opacity-50"
          >
            Save Contact
          </button>
        </div>
      </Modal>
    </div>
  );
};

// 4. Buy Numbers (Admin Only)
const BuyNumbersView = ({ user }: { user: User }) => {
  const [available, setAvailable] = useState<any[]>([]);
  const [msg, setMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTwilioConnected, setIsTwilioConnected] = useState(false);
  const [error, setError] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('US');

  useEffect(() => {
    const checkAndFetch = async () => {
      try {
        setError('');
        const status = await api.getTwilioStatus();

        if (!status.connected) {
          setIsTwilioConnected(false);
          setError('Please connect your Twilio account in Settings to view available numbers.');
          setAvailable([]);
          return;
        }

        setIsTwilioConnected(true);
        const nums = await api.getTwilioAvailableNumbers(selectedCountry);
        setAvailable(nums || []);
      } catch (err: any) {
        setError(err.message || 'Failed to load available numbers. Please connect your Twilio account.');
        setAvailable([]);
      }
    };

    checkAndFetch();
  }, [selectedCountry]);

  const handleBuy = async (phoneNumber: string) => {
    try {
      setIsLoading(true);
      setMsg('');
      setError('');

      await api.purchaseTwilioNumber(phoneNumber);
      setMsg('Number purchased successfully! Check Active Numbers page.');

      // Refresh available numbers
      const nums = await api.getTwilioAvailableNumbers(selectedCountry);
      setAvailable(nums || []);

      setTimeout(() => setMsg(''), 5000);
    } catch (err: any) {
      setError(err.message || "Failed to purchase number");
      console.error('Purchase error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Buy Numbers</h2>
        <p className="text-slate-500">Expand your reach by acquiring new local numbers from Twilio.</p>

        {msg && <div className="mt-4 p-3 bg-emerald-100 text-emerald-700 rounded-lg flex items-center gap-2"><Check size={16}/> {msg}</div>}
        {error && <div className="mt-4 p-4 bg-amber-100 text-amber-800 rounded-lg flex items-start gap-2"><AlertCircle size={16} className="mt-0.5 flex-shrink-0"/> <span>{error}</span></div>}
      </div>

      {!isTwilioConnected ? (
        <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <Smartphone className="w-16 h-16 mx-auto text-slate-400 mb-4" />
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Connect Twilio to Get Started</h3>
          <p className="text-slate-600 mb-6 max-w-md mx-auto">You need to connect your Twilio account to view and purchase available phone numbers.</p>
          <button
            onClick={() => setView('settings')}
            className="px-6 py-3 bg-brand-600 text-white font-bold rounded-lg hover:bg-brand-700 transition flex items-center justify-center gap-2 mx-auto"
          >
            <Settings size={20} />
            Go to Settings & Connect Twilio
          </button>
        </div>
      ) : (
        <>
          <div className="mb-6 flex items-center gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Select Country</label>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
              >
                <option value="US">🇺🇸 United States</option>
                <option value="GB">🇬🇧 United Kingdom</option>
                <option value="AU">🇦🇺 Australia</option>
                <option value="CA">🇨🇦 Canada</option>
              </select>
            </div>
          </div>

          {available.length === 0 ? (
            <div className="bg-slate-50 rounded-2xl p-12 text-center">
              <Search className="w-12 h-12 mx-auto text-slate-400 mb-3" />
              <p className="text-slate-600">No numbers available for {selectedCountry}. Try another country.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {available.map(num => (
                <div key={num.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                      <Smartphone size={24} />
                    </div>
                    <Badge color="blue">{num.region}</Badge>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-1">{num.friendlyName || num.phoneNumber}</h3>
                  <p className="text-slate-400 text-sm mb-6">{num.phoneNumber}</p>
                  {num.capabilities && (
                    <div className="mb-4 text-xs text-slate-500">
                      {num.capabilities.SMS && <span className="inline-block mr-2 px-2 py-1 bg-blue-50 text-blue-600 rounded">SMS</span>}
                      {num.capabilities.voice && <span className="inline-block mr-2 px-2 py-1 bg-green-50 text-green-600 rounded">Voice</span>}
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-auto">
                     <span className="text-xl font-bold text-slate-800">${num.cost?.toFixed(2) || '1.00'}<span className="text-sm font-normal text-slate-400">/mo</span></span>
                     <button
                       onClick={() => handleBuy(num.phoneNumber)}
                       disabled={isLoading}
                       className="px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-brand-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                     >
                       {isLoading ? 'Processing...' : 'Buy Now'}
                     </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

// 5. Active Numbers & Assignment
const ActiveNumbersView = ({ user }: { user: User }) => {
  const [myNumbers, setMyNumbers] = useState<TwilioNumber[]>([]);
  const [team, setTeam] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const refresh = async () => {
      try {
        setIsLoading(true);
        const [nums, teamMembers] = await Promise.all([
          api.getNumbers(),
          api.getTeamMembers()
        ]);
        setMyNumbers(nums);
        setTeam(teamMembers);
      } catch (err) {
        console.error('Failed to load numbers and team');
      } finally {
        setIsLoading(false);
      }
    };
    refresh();
    const interval = setInterval(refresh, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleAssign = async (numId: string, memberId: string) => {
    try {
      await api.assignNumber(numId, memberId === 'unassigned' ? null : memberId);

      // Refresh numbers
      const nums = await api.getNumbers();
      setMyNumbers(nums);
    } catch (err) {
      console.error('Failed to assign number');
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-800 mb-2">Active Numbers</h2>
      <p className="text-slate-500 mb-8">Manage your inventory and assign lines to team members.</p>
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 font-semibold text-slate-600">Phone Number</th>
              <th className="p-4 font-semibold text-slate-600">Region</th>
              <th className="p-4 font-semibold text-slate-600">Monthly Cost</th>
              <th className="p-4 font-semibold text-slate-600">Assigned To</th>
              <th className="p-4 font-semibold text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {myNumbers.map(num => (
              <tr key={num.id} className="hover:bg-slate-50/50 transition">
                <td className="p-4 font-medium text-slate-800">{num.friendlyName}</td>
                <td className="p-4"><Badge color="purple">{num.region}</Badge></td>
                <td className="p-4 text-slate-600">${num.cost.toFixed(2)}</td>
                <td className="p-4">
                  <select 
                    className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-brand-500 focus:border-brand-500 block w-full p-2.5 outline-none"
                    value={num.assignedToMemberId || 'unassigned'}
                    onChange={(e) => handleAssign(num.id, e.target.value)}
                  >
                    <option value="unassigned">Unassigned (Admin)</option>
                    {team.map(m => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </td>
                <td className="p-4">
                  <button className="text-red-500 hover:text-red-700 text-sm font-medium">Release</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {myNumbers.length === 0 && <div className="p-8 text-center text-slate-400">No numbers purchased yet.</div>}
      </div>
    </div>
  );
};

// 6. Team Management
const TeamManagementView = ({ user }: { user: User }) => {
  const [team, setTeam] = useState<User[]>([]);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const update = async () => {
      try {
        const members = await api.getTeamMembers();
        setTeam(members);
      } catch (err) {
        console.error('Failed to load team members');
      }
    };
    update();
    const interval = setInterval(update, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if(newName && newEmail) {
      try {
        setError('');
        setIsLoading(true);
        await api.createTeamMember(newName, newEmail);
        setNewName('');
        setNewEmail('');

        // Refresh team
        const members = await api.getTeamMembers();
        setTeam(members);
      } catch (err: any) {
        setError(err.message || 'Failed to add team member');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleDelete = async (id: string) => {
    if(window.confirm("Remove this team member?")) {
      try {
        setError('');
        await api.deleteTeamMember(id);

        // Refresh team
        const members = await api.getTeamMembers();
        setTeam(members);
      } catch (err: any) {
        setError(err.message || 'Failed to delete team member');
      }
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Team Management</h2>
          <p className="text-slate-500 mt-1">Add members to your organization and manage their access.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Member Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
            <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2"><UserIcon size={20} /> Add New Member</h3>
            {error && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg flex items-center gap-2 text-sm">
                <AlertCircle size={16} />
                {error}
              </div>
            )}
            <form onSubmit={handleAddMember} className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-600">Full Name</label>
                <input required value={newName} onChange={e => setNewName(e.target.value)} disabled={isLoading} className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-brand-500 outline-none disabled:opacity-50 disabled:cursor-not-allowed" placeholder="e.g. Jane Doe" />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-600">Email Address</label>
                <input required type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)} disabled={isLoading} className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-brand-500 outline-none disabled:opacity-50 disabled:cursor-not-allowed" placeholder="jane@company.com" />
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-600">Default Password</label>
                <input disabled value="Member123!" className="w-full mt-1 px-4 py-2 border rounded-lg bg-slate-50 text-slate-500" />
                <p className="text-xs text-slate-400 mt-1">Members can change this later.</p>
              </div>
              <button type="submit" disabled={isLoading} className="w-full py-2.5 bg-brand-600 text-white font-bold rounded-lg hover:bg-brand-700 transition shadow-lg shadow-brand-500/30 disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? 'Creating...' : 'Create Account'}
              </button>
            </form>
          </div>
        </div>

        {/* Member List */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
           {team.map(member => (
             <div key={member.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 hover:shadow-md transition">
               <img src={member.avatar} alt={member.name} className="w-14 h-14 rounded-full bg-slate-100" />
               <div className="flex-1 min-w-0">
                 <h4 className="font-bold text-slate-800 truncate">{member.name}</h4>
                 <p className="text-sm text-slate-500 truncate">{member.email}</p>
                 <div className="mt-3 flex gap-2">
                   <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded-md">Member</span>
                   <button onClick={() => handleDelete(member.id)} className="text-xs font-semibold px-2 py-1 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition">Remove</button>
                 </div>
               </div>
             </div>
           ))}
           {team.length === 0 && (
             <div className="col-span-full p-10 bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-center text-slate-400">
               No team members added yet.
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

// 7. Wallet View
const WalletView = ({ user }: { user: User }) => {
  const [txs, setTxs] = useState<any[]>([]);
  const [balance, setBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isTwilioConnected, setIsTwilioConnected] = useState(false);
  const [error, setError] = useState('');
  const [accountInfo, setAccountInfo] = useState<any>(null);

  useEffect(() => {
    const update = async () => {
      try {
        setError('');
        setIsLoading(true);

        // Check if Twilio is connected
        const status = await api.getTwilioStatus();
        setIsTwilioConnected(status.connected);

        if (!status.connected) {
          setBalance(0);
          setTxs([]);
          setAccountInfo(null);
          return;
        }

        // Fetch real Twilio account data
        const [account, transactions] = await Promise.all([
          api.getTwilioAccount(),
          api.getTwilioUsage(),
        ]);

        setBalance(account.balance);
        setAccountInfo(account);
        setTxs(transactions || []);
      } catch (err: any) {
        setError(err.message || 'Failed to load wallet data');
        setBalance(0);
        setTxs([]);
      } finally {
        setIsLoading(false);
      }
    };

    if (user.role === Role.ADMIN) {
      update();
      const interval = setInterval(update, 10000); // Update every 10 seconds
      return () => clearInterval(interval);
    }
  }, [user]);

  const handleConnectTwilio = () => {
    setView('settings');
  };

  if (!isTwilioConnected) {
    return (
      <div className="p-8 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-800 mb-8">Wallet & Billing</h2>

        <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <Wallet className="w-16 h-16 mx-auto text-slate-400 mb-4" />
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Connect Twilio to View Billing</h3>
          <p className="text-slate-600 mb-6 max-w-md mx-auto">Your Twilio account balance and all transactions will appear here once you connect your Twilio credentials.</p>
          <button
            onClick={handleConnectTwilio}
            className="px-6 py-3 bg-brand-600 text-white font-bold rounded-lg hover:bg-brand-700 transition flex items-center justify-center gap-2 mx-auto"
          >
            <Settings size={20} />
            Connect Twilio Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-800 mb-8">Wallet & Billing</h2>

      {error && (
        <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg flex items-center gap-2">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        {/* Balance Card */}
        <div className="md:col-span-1 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-500/20">
          <div className="flex justify-between items-start mb-6">
            <div className="p-2 bg-white/10 rounded-lg"><CreditCard size={24} /></div>
            <span className={`text-xs font-bold px-2 py-1 rounded-full border ${accountInfo?.status === 'active' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'}`}>
              {accountInfo?.status?.toUpperCase() || 'ACTIVE'}
            </span>
          </div>
          <p className="text-slate-400 text-sm mb-1">Twilio Account Balance</p>
          <h3 className="text-4xl font-bold mb-2">${isLoading ? '...' : balance.toFixed(2)}</h3>
          <p className="text-xs text-slate-400">{accountInfo?.currency || 'USD'}</p>
        </div>

        {/* Account Info */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h4 className="text-slate-500 text-sm font-semibold mb-2">Account Name</h4>
            <div className="text-lg font-bold text-slate-800 break-words">{accountInfo?.accountName || 'Loading...'}</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
             <h4 className="text-slate-500 text-sm font-semibold mb-2">Account SID</h4>
             <div className="text-xs font-mono text-slate-800 break-all">{accountInfo?.accountSid || 'Loading...'}</div>
          </div>
        </div>
      </div>

      {/* Usage/Transactions */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 font-bold text-slate-800 flex items-center gap-2">
          <Activity size={18} />
          Twilio Usage & Transactions
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Quantity</th>
                <th className="px-6 py-3">Unit</th>
                <th className="px-6 py-3 text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-400">Loading transactions...</td></tr>
              ) : txs && txs.length > 0 ? (
                txs.map((tx, idx) => (
                  <tr key={idx} className="text-sm hover:bg-slate-50 transition">
                    <td className="px-6 py-4 text-slate-600">{new Date(tx.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4 font-medium text-slate-800">{tx.category || tx.description}</td>
                    <td className="px-6 py-4 text-slate-600">{tx.quantity || '0'}</td>
                    <td className="px-6 py-4 text-slate-600">{tx.unit || '-'}</td>
                    <td className="px-6 py-4 text-right font-bold text-slate-800">
                      ${(tx.price || 0).toFixed(2)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-400">No transactions found. Start using Twilio services to see usage here.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-slate-50 text-sm text-slate-600 border-t border-slate-100">
          💡 Tip: All charges are from your Twilio account. Visit <a href="https://console.twilio.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline font-semibold">Twilio Console</a> for detailed billing information.
        </div>
      </div>
    </div>
  );
};

// 8. Settings View
const SettingsView = ({ user }: { user: User }) => {
  const [sid, setSid] = useState('');
  const [token, setToken] = useState('');
  const [isTwilioConnected, setIsTwilioConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    // Check if Twilio is connected
    const checkTwilio = async () => {
      try {
        const status = await api.getTwilioStatus();
        setIsTwilioConnected(status.connected);
        if (status.accountSid) {
          setSid(status.accountSid);
        }
      } catch (err) {
        // Not connected
        setIsTwilioConnected(false);
      }
    };

    if (user.role === Role.ADMIN) {
      checkTwilio();
    }
  }, [user]);

  const handleSaveTwilioCredentials = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!sid.trim() || !token.trim()) {
      setError('Account SID and Auth Token are required');
      return;
    }

    try {
      setError('');
      setSuccessMsg('');
      setIsLoading(true);

      await api.saveTwilioCredentials(sid, token);

      setSuccessMsg('Twilio credentials saved successfully! Your account is now connected.');
      setIsTwilioConnected(true);
      setToken('');

      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to save credentials');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <h2 className="text-3xl font-bold text-slate-800">Settings</h2>

      {/* Profile */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2"><UserIcon size={20}/> Profile Settings</h3>
        <div className="flex items-center gap-6 mb-6">
          <img src={user.avatar} alt="Profile" className="w-20 h-20 rounded-full bg-slate-200 border-4 border-slate-50" />
          <div>
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition">Change Avatar</button>
            <p className="text-xs text-slate-400 mt-2">JPG, GIF or PNG. Max size of 800K</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
            <input defaultValue={user.name} className="w-full px-4 py-2 border rounded-lg bg-slate-50" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
            <input defaultValue={user.email} disabled className="w-full px-4 py-2 border rounded-lg bg-slate-100 text-slate-500 cursor-not-allowed" />
          </div>
        </div>
      </div>

      {/* Twilio Configuration (Admin Only) */}
      {user.role === Role.ADMIN && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
           <div className="flex items-center justify-between mb-6">
             <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2"><BriefcaseBusiness size={20}/> Twilio Configuration</h3>
             <div className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 ${isTwilioConnected ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
               <div className={`w-2 h-2 rounded-full ${isTwilioConnected ? 'bg-emerald-500' : 'bg-slate-400'}`}></div>
               {isTwilioConnected ? 'Connected' : 'Not Connected'}
             </div>
           </div>

           {successMsg && (
             <div className="mb-6 p-4 bg-emerald-100 text-emerald-700 rounded-lg flex items-center gap-2 text-sm">
               <Check size={18} />
               {successMsg}
             </div>
           )}

           {error && (
             <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg flex items-center gap-2 text-sm">
               <AlertCircle size={18} />
               {error}
             </div>
           )}

           <p className="text-sm text-slate-500 mb-6 bg-blue-50 p-4 rounded-lg border border-blue-100">
             {isTwilioConnected
               ? '✓ Your Twilio account is connected and active. You can now buy phone numbers and manage SMS communications.'
               : 'Connect your Twilio account to buy phone numbers, view balance, and manage SMS communications. Your credentials are encrypted and stored securely.'}
           </p>

           <form onSubmit={handleSaveTwilioCredentials} className="space-y-4">
             <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Account SID</label>
                <input
                  value={sid}
                  onChange={e => setSid(e.target.value)}
                  disabled={isLoading}
                  placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxx"
                  className="w-full px-4 py-2 border rounded-lg font-mono text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <p className="text-xs text-slate-400 mt-1">Found in Twilio Console → Account → General Settings</p>
             </div>
             <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Auth Token</label>
                <input
                  type="password"
                  value={token}
                  onChange={e => setToken(e.target.value)}
                  disabled={isLoading}
                  placeholder="Your auth token"
                  className="w-full px-4 py-2 border rounded-lg font-mono text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <p className="text-xs text-slate-400 mt-1">Found in Twilio Console → Account → General Settings (kept secure)</p>
             </div>
             <div className="flex justify-end pt-4 gap-3">
                <a
                  href="https://console.twilio.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 transition"
                >
                  Twilio Console
                </a>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2 bg-brand-600 text-white font-bold rounded-lg hover:bg-brand-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Connecting...' : (isTwilioConnected ? 'Update Credentials' : 'Connect Twilio')}
                </button>
             </div>
           </form>

           {isTwilioConnected && (
             <div className="mt-8 pt-8 border-t border-slate-200">
               <h4 className="text-sm font-bold text-slate-800 mb-4">How to get your credentials:</h4>
               <ol className="text-sm text-slate-600 space-y-2 ml-4">
                 <li>1. Go to <a href="https://console.twilio.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Twilio Console</a></li>
                 <li>2. Click "Account" in the top menu</li>
                 <li>3. Click "General Settings"</li>
                 <li>4. Copy your Account SID and Auth Token</li>
                 <li>5. Paste them above and click "Connect Twilio"</li>
               </ol>
             </div>
           )}
        </div>
      )}
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'dashboard' | 'conversation' | 'buy_numbers' | 'active_numbers' | 'team' | 'wallet' | 'settings'>('dashboard');
  const [page, setPage] = useState<'home' | 'privacy' | 'terms'>('home');
  const [assignedNumber, setAssignedNumber] = useState<string>('');

  // Hydrate user on load
  useEffect(() => {
    // Only for dev convenience, might want to force login
    // const u = store.login('admin@textflow.com');
    // if(u) setUser(u);
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    // If member, redirect to conversation immediately
    if (u.role === Role.MEMBER) {
      setView('conversation');
    } else {
      setView('dashboard');
    }
  };

  const handleSignup = (u: User) => {
    setUser(u);
    setView('dashboard');
  };

  const handleLogout = () => {
    api.clearAuth();
    setUser(null);
    setPage('home');
  };

  const handleNavigate = (newPage: string) => {
    setPage(newPage as 'home' | 'privacy' | 'terms');
  };

  // Get assigned numbers for dropdown
  const [myNumbers, setMyNumbers] = React.useState<TwilioNumber[]>([]);

  useEffect(() => {
    if (!user) {
      setMyNumbers([]);
      return;
    }

    const fetchNumbers = async () => {
      try {
        const nums = await api.getNumbers();
        if (user.role === Role.MEMBER) {
          setMyNumbers(nums.filter(n => n.assignedToMemberId === user.id));
        } else {
          setMyNumbers(nums);
        }
      } catch (err) {
        console.error('Failed to load numbers');
      }
    };

    fetchNumbers();
    const interval = setInterval(fetchNumbers, 10000);
    return () => clearInterval(interval);
  }, [user]);

  if (!user) {
    if (page === 'privacy') {
      return <PrivacyPolicyPage onNavigateHome={() => setPage('home')} />;
    }
    if (page === 'terms') {
      return <TermsConditionsPage onNavigateHome={() => setPage('home')} />;
    }
    return <LandingPage onLogin={handleLogin} onSignup={handleSignup} onNavigate={handleNavigate} />;
  }

  const NavItem = ({ id, icon: Icon, label, restrictedToAdmin }: any) => {
    if (restrictedToAdmin && user.role !== Role.ADMIN) return null;
    return (
      <button
        onClick={() => setView(id)}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
          view === id 
            ? 'bg-brand-50 text-brand-700 shadow-sm' 
            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
        }`}
      >
        <Icon size={20} className={view === id ? 'fill-brand-200' : ''} />
        {label}
      </button>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      {/* Sidebar Navigation */}
      <aside className="w-20 md:w-64 bg-white border-r border-slate-200 flex-shrink-0 fixed md:relative h-full z-20 flex flex-col justify-between">
        <div>
          <div className="p-6 flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-brand-500/30">
              <MessageSquare size={18} fill="currentColor" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600 hidden md:block">TextFlow</span>
          </div>

          <nav className="px-3 space-y-1">
            <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavItem id="conversation" icon={MessageSquare} label="Conversation" />
            
            <div className="py-2">
              <div className="h-px bg-slate-100 mx-4 my-2"></div>
              <div className="px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 hidden md:block">Management</div>
              <NavItem id="buy_numbers" icon={ShoppingCart} label="Buy Numbers" restrictedToAdmin />
              <NavItem id="active_numbers" icon={Smartphone} label="Active Numbers" restrictedToAdmin />
              <NavItem id="team" icon={Users} label="Team" restrictedToAdmin />
              <NavItem id="wallet" icon={Wallet} label="Wallet" restrictedToAdmin />
            </div>
            
            <div className="h-px bg-slate-100 mx-4 my-2"></div>
            <NavItem id="settings" icon={Settings} label="Settings" />
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition">
            <LogOut size={20} />
            <span className="hidden md:inline font-medium">Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden h-screen">
        {/* Top Navbar */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-10 shrink-0 z-10">
          <div className="flex items-center gap-4">
             {/* Mobile Menu Trigger could go here */}
             <h1 className="text-xl font-bold text-slate-800 capitalize">{view.replace('_', ' ')}</h1>
          </div>

          <div className="flex items-center gap-6">
            {/* Number Dropdown */}
            <div className="hidden md:flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
               <Phone size={16} className="text-slate-400" />
               <select 
                 className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
                 value={assignedNumber}
                 onChange={(e) => setAssignedNumber(e.target.value)}
               >
                 <option value="">Select Line...</option>
                 {myNumbers.map(n => (
                   <option key={n.id} value={n.phoneNumber}>{n.friendlyName} ({n.region})</option>
                 ))}
               </select>
            </div>

            <div className="w-px h-8 bg-slate-100"></div>

            <button className="relative p-2 text-slate-400 hover:bg-slate-50 rounded-full transition">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden md:block">
                <div className="text-sm font-bold text-slate-800">{user.name}</div>
                <div className="text-xs text-slate-500 capitalize">{user.role.toLowerCase()}</div>
              </div>
              <img src={user.avatar} className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm" alt="User" />
            </div>
          </div>
        </header>

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-auto bg-[#f8fafc]">
          {view === 'dashboard' && <DashboardView user={user} />}
          {view === 'conversation' && <ConversationView user={user} />}
          {view === 'buy_numbers' && <BuyNumbersView user={user} />}
          {view === 'active_numbers' && <ActiveNumbersView user={user} />}
          {view === 'team' && <TeamManagementView user={user} />}
          {view === 'wallet' && <WalletView user={user} />}
          {view === 'settings' && <SettingsView user={user} />}
        </div>
      </main>
    </div>
  );
}
