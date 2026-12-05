import React, { useState, useEffect } from 'react';
import { ArrowLeft, Shield, FileText, Handshake, Receipt, CheckCircle, Scale, Lock, Clock, Mail } from 'lucide-react';
import ContactSection from './ContactSection';
import Footer from './Footer';

export default function LegalPage({ onBackToHome, initialTab = 'terms', isDarkMode }) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const policies = {
    terms: {
      id: 'terms',
      title: 'Terms of Service',
      badge: 'Binding Policy',
      icon: Scale,
      summary: 'Rules, intellectual property rights, acceptable use policies, and limitations of liability governing your access to the portfolio, services, and developer starter templates.',
      highlights: [
        'Acceptable use & code repository guidelines',
        'Intellectual property & MIT open-source licensing',
        'Consultation scheduling rules',
        'Governing law (India) & dispute jurisdiction'
      ],
      details: [
        {
          heading: '1. Acceptance of Terms',
          body: 'By accessing or using this website, you agree to be bound by these Terms of Service and all applicable laws and regulations of India. If you do not agree with any of these terms, you are prohibited from using or accessing this site.'
        },
        {
          heading: '2. Intellectual Property & Code Licensing',
          body: 'All custom software projects, design architectures, and source code authored by Hari Pangi are protected by intellectual property laws. Open-source repositories and template boilerplates are distributed under the permissive MIT License unless explicitly designated otherwise.'
        },
        {
          heading: '3. Consultation & Discovery Scheduling',
          body: 'Consultation meetings and discovery calls scheduled through calendar integrations are subject to mutual confirmation. Please provide at least 24 hours advance notice if you need to cancel or reschedule a scheduled session.'
        },
        {
          heading: '4. Governing Law & Jurisdiction',
          body: 'These terms and conditions are governed by and construed in accordance with the laws of the Republic of India. Any legal dispute or claim arising out of or related to this website shall be subject to the exclusive jurisdiction of the competent courts in Odisha, India.'
        }
      ]
    },
    privacy: {
      id: 'privacy',
      title: 'Privacy Policy',
      badge: 'Zero Tracking',
      icon: Shield,
      summary: 'Transparent explanation of data collection practices, zero-tracking analytics, local storage usage, and how we protect your personal and business inquiries.',
      highlights: [
        'Zero invasive advertising cookies or tracking scripts',
        'Compliance with DPDP Act 2023 & GDPR principles',
        'Secure handling of inquiries and contact data',
        'Right to access, modify, or erase your data at any time'
      ],
      details: [
        {
          heading: '1. Zero Invasive Tracking',
          body: 'This portfolio does not use third-party marketing trackers, invasive advertising cookies, or behavioral profiling. Local storage is strictly utilized for core UI preferences (such as dark mode toggle state).'
        },
        {
          heading: '2. Information Collection & Usage',
          body: 'When you submit an inquiry via email or schedule a meet, we only collect necessary communication details (your name, email address, and project brief). This information is exclusively used to respond to your inquiry and is never shared, sold, or leased to third parties.'
        },
        {
          heading: '3. Data Protection Compliance',
          body: 'We respect personal data privacy in full alignment with the Digital Personal Data Protection (DPDP) Act 2023 of India and core GDPR privacy principles, ensuring robust technical protections for your contact correspondence.'
        },
        {
          heading: '4. Your Data Rights',
          body: 'You have the right to request a copy of any correspondence data stored, request corrections, or ask for complete deletion of your contact records by emailing haripangi335@gmail.com.'
        }
      ]
    },
    agreement: {
      id: 'agreement',
      title: 'Client Service Agreement',
      badge: 'Contract Standard',
      icon: Handshake,
      summary: 'Standard terms of engagement for clients hiring Hari Pangi for AI Systems, Full-Stack Web Development, Embedded Systems & Robotics, and Engineering Consulting.',
      highlights: [
        'Milestone-based project execution & transparent scopes',
        '100% intellectual property transfer upon final invoice payment',
        'Complimentary 30-day post-launch warranty & bug-fix guarantee',
        'Mutual confidentiality & strict NDA protection'
      ],
      details: [
        {
          heading: '1. Milestone-Based Execution',
          body: 'All client engineering engagements are structured with clear deliverables, milestones, and acceptance criteria agreed upon in writing prior to kick-off.'
        },
        {
          heading: '2. Intellectual Property Transfer',
          body: 'Upon receipt of full payment for all project milestones, 100% of the custom intellectual property, repository access, and production credentials are transferred exclusively to the client.'
        },
        {
          heading: '3. 30-Day Post-Launch Warranty',
          body: 'Every custom software build includes a complimentary 30-calendar-day warranty covering bug fixes and remediation of defects within the defined scope of work.'
        },
        {
          heading: '4. Confidentiality & Non-Disclosure',
          body: 'Both parties agree to treat all proprietary business data, system credentials, codebase details, and project roadmap documentation with strict confidentiality under standard mutual NDA terms.'
        }
      ]
    },
    refund: {
      id: 'refund',
      title: 'Refund & Cancellation Policy',
      badge: 'Clear Guidelines',
      icon: Receipt,
      summary: 'Clear, upfront guidelines regarding engineering deposits, in-progress sprint cancellations, digital template assets, and dispute resolution.',
      highlights: [
        'Full deposit refund if cancelled before project kick-off',
        'Pro-rated billing for completed milestone work on early exit',
        'Free rescheduling for consultation calls with advance notice',
        'Straightforward refund processing via original payment method'
      ],
      details: [
        {
          heading: '1. Upfront Deposit Guarantee',
          body: 'If a project is cancelled by the client before any active development or engineering sprints commence, 100% of the initial deposit is refunded promptly.'
        },
        {
          heading: '2. Mid-Project Cancellation',
          body: 'If a project is discontinued mid-sprint, billing is pro-rated strictly based on work verified and completed up to the date of written cancellation notice. Any unspent balance from milestone deposits is refunded.'
        },
        {
          heading: '3. Digital Assets & Boilerplates',
          body: 'Due to the non-returnable nature of downloadable digital templates and code repositories, digital asset purchases are final once repository access has been granted, except where required by law.'
        },
        {
          heading: '4. Refund Processing Time',
          body: 'Approved refunds are initiated within 5 to 7 business days and credited back to the original method of payment (bank transfer or payment gateway).'
        }
      ]
    }
  };

  const currentPolicy = policies[activeTab] || policies.terms;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#0A0C0F] text-[#F3F4F6]' : 'bg-[#EAEAEA] text-[#14171A]'
      }`}>

      {/* Top Header Navigation Bar */}
      <div className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${isDarkMode ? 'bg-[#0A0C0F]/90 border-white/10' : 'bg-[#EAEAEA]/90 border-black/10'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={onBackToHome}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono font-bold hover:bg-[#EAA827] hover:border-[#EAA827] hover:text-black transition-all shadow-xs cursor-pointer group ${isDarkMode
              ? 'border-white/15 bg-white/5 text-white'
              : 'border-black/15 bg-white text-[#14171A]'
              }`}
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Portfolio</span>
          </button>

          <span className={`text-xs font-mono font-bold uppercase tracking-wider ${isDarkMode ? 'text-white/50' : 'text-black/50'
            }`}>
            Legal &amp; Policy Hub
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10">
        <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-black font-sans tracking-tight leading-tight mb-4 ${isDarkMode ? 'text-white' : 'text-[#14171A]'
          }`}>
          Legal Information <span className="text-[#EAA827]">&amp;</span> Terms
        </h1>

        <p className={`text-sm sm:text-base max-w-2xl font-sans leading-relaxed ${isDarkMode ? 'text-white/70' : 'text-black/75'
          }`}>
          Welcome to the central legal hub for <strong>Hari Pangi</strong>. Below you will find the binding terms, privacy commitments, client service agreements, and refund policies governing engineering services and software assets.
        </p>

        {/* 4 Policy Category Tabs / Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {Object.values(policies).map((policy) => {
            const Icon = policy.icon;
            const isActive = activeTab === policy.id;
            return (
              <div
                key={policy.id}
                onClick={() => setActiveTab(policy.id)}
                className={`p-5 rounded-2xl border-2 border-[#EAA827] transition-all cursor-pointer flex flex-col justify-between ${isActive
                  ? isDarkMode
                    ? 'bg-[#12151A] shadow-xl ring-2 ring-[#EAA827]/50 -translate-y-1'
                    : 'bg-white shadow-xl ring-2 ring-[#EAA827]/40 -translate-y-1'
                  : isDarkMode
                    ? 'bg-white/5 hover:bg-white/10 hover:shadow-md hover:-translate-y-0.5'
                    : 'bg-white/90 hover:bg-white hover:shadow-md hover:-translate-y-0.5'
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isActive
                      ? 'bg-[#EAA827] text-black font-bold'
                      : isDarkMode
                        ? 'bg-white/5 text-[#EAA827]'
                        : 'bg-black/5 text-[#EAA827]'
                      }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${isDarkMode ? 'text-white/50' : 'text-black/50'
                      }`}>
                      {policy.badge}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold font-sans mb-2 ${isDarkMode ? 'text-white' : 'text-[#14171A]'
                    }`}>
                    {policy.title}
                  </h3>

                  <p className={`text-xs leading-relaxed line-clamp-3 ${isDarkMode ? 'text-white/65' : 'text-black/70'
                    }`}>
                    {policy.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-xs font-mono font-bold text-[#EAA827]">
                  <span>{isActive ? 'Currently Viewing' : 'Read Full Policy'}</span>
                  <span>&rarr;</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Selected Policy Detail Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className={`rounded-3xl p-6 sm:p-10 border shadow-sm transition-colors duration-300 ${isDarkMode
          ? 'bg-[#12151A] border-white/15 text-white'
          : 'bg-white border-black/10 text-[#14171A]'
          }`}>

          {/* Header of Active Document */}
          <div className="pb-6 border-b border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#EAA827]">
                  Official Document
                </span>
                <span className={isDarkMode ? 'text-white/30' : 'text-black/30'}>&bull;</span>
                <span className={`text-xs font-mono ${isDarkMode ? 'text-white/50' : 'text-black/50'}`}>
                  Last Updated: 2026
                </span>
              </div>
              <h2 className={`text-2xl sm:text-3xl font-black font-sans ${isDarkMode ? 'text-white' : 'text-[#14171A]'
                }`}>
                {currentPolicy.title}
              </h2>
            </div>
          </div>

          {/* Key Summary Highlights */}
          <div className="py-6 border-b border-black/10 dark:border-white/10">
            <h4 className={`text-xs font-mono font-extrabold uppercase tracking-widest mb-3 ${isDarkMode ? 'text-white/80' : 'text-black/80'
              }`}>
              Core Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentPolicy.highlights.map((h, i) => (
                <div key={i} className={`flex items-start gap-2 text-xs font-sans ${isDarkMode ? 'text-white/80' : 'text-black/75'
                  }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EAA827] mt-1.5 shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Clauses */}
          <div className="pt-8 space-y-6">
            {currentPolicy.details.map((clause, idx) => (
              <div key={idx} className="space-y-1.5">
                <h3 className={`text-sm sm:text-base font-bold font-sans ${isDarkMode ? 'text-white' : 'text-[#14171A]'
                  }`}>
                  {clause.heading}
                </h3>
                <p className={`text-xs sm:text-sm font-sans leading-relaxed ${isDarkMode ? 'text-white/75' : 'text-black/70'
                  }`}>
                  {clause.body}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Same Contact Section & Footer as requested by User */}
      <div className={`border-t ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
        <ContactSection />
        <Footer onNavigateLegal={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 350, behavior: 'smooth' });
        }} />
      </div>

    </div>
  );
}
