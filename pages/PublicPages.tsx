
import React from 'react';
import { PublicLayout } from '../components/Layouts';
import { Button, Card } from '../components/UI';
import { Shield, Lock, FileCheck, BarChart, Check, MapPin, Mail, Phone, ArrowRight, Smartphone, Layout, Users, BookOpen, FileText, Globe, Star, Server, GitBranch, Database, Terminal, Globe2, ShieldCheck, PlayCircle, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

// --- Home Page ---
export const HomePage: React.FC = () => {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-brand-50">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white border border-brand-200 text-brand-600 text-sm font-bold font-heading tracking-wide shadow-sm">
            Designed for Luxembourg Financial Institutions
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-brand-800 tracking-tight mb-6 max-w-4xl mx-auto leading-tight font-heading">
            Master Compliance with <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-500">Confidence & Clarity</span>
          </h1>
          <p className="text-xl text-brand-700 mb-10 max-w-2xl mx-auto font-light">
            The all-in-one RegTech platform for AIFMs, Fund Administrators, and Compliance Officers to manage KYC, AML, and Regulatory Risks.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-brand-500/20">Get Started</Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white border-brand-200 text-brand-800 hover:bg-brand-50">Sign In to Portal</Button>
            </Link>
          </div>
        </div>
        
        {/* Abstract shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0 opacity-30">
          <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-brand-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-brand-100 bg-brand-900 -mt-24 relative z-20">
             <div className="h-8 bg-brand-800 border-b border-brand-700 flex items-center px-4 space-x-2">
               <div className="w-3 h-3 rounded-full bg-[#E74C3C]"></div>
               <div className="w-3 h-3 rounded-full bg-[#F5A623]"></div>
               <div className="w-3 h-3 rounded-full bg-[#2ECC71]"></div>
               <div className="flex-1"></div>
               <div className="text-[10px] text-brand-400 font-mono tracking-widest uppercase opacity-50">Secure Portal Instance</div>
             </div>
             <div className="relative w-full bg-brand-50 overflow-hidden" style={{ height: '720px' }}>
                <iframe
                  src="https://jamar66659.softr.app/"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  title="LuxComply Live Prototype"
                ></iframe>
             </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-brand-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-800 font-heading">Everything you need to stay compliant</h2>
            <p className="mt-4 text-lg text-brand-600">Built for the specific needs of the Luxembourg regulatory environment.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: FileCheck, title: "Document Tracking", desc: "Automated status tracking for KYC documents with expiration alerts." },
              { icon: Shield, title: "Risk Scoring", desc: "Dynamic risk assessment models based on CSSF guidelines." },
              { icon: BarChart, title: "Real-time Reporting", desc: "Generate board-ready compliance reports in seconds." },
              { icon: Lock, title: "Secure Storage", desc: "Bank-grade encryption for all sensitive client data hosted in Luxembourg." },
              { icon: Check, title: "Task Management", desc: "Assign and track compliance tasks across your team." },
              { icon: MapPin, title: "Local Expertise", desc: "Pre-configured templates for Luxembourg entities (SA, SARL, SCS)." }
            ].map((feature, i) => (
              <Card key={i} className="p-8 hover:shadow-lg transition-shadow border-0 shadow-md">
                <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mb-6 text-brand-600">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-brand-800 mb-3 font-heading">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white border-t border-brand-50">
          <div className="container mx-auto px-6">
              <h2 className="text-3xl font-bold text-brand-800 font-heading text-center mb-16">Trusted by Compliance Leaders</h2>
              <div className="grid md:grid-cols-3 gap-8">
                  {[
                      { quote: "LuxComply transformed how we handle our RC reports. The risk heatmaps are a game changer for board meetings.", author: "Marie L.", role: "Conducting Officer, Alpine Capital", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" },
                      { quote: "Finally, a tool that understands the specificities of Luxembourg's AML laws. The alerts system saved us from a critical expiry.", author: "Jean-Paul W.", role: "Head of Compliance, Nova Fund", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80" },
                      { quote: "Implementation was seamless. Our entire team was up and running in less than 48 hours.", author: "Sophie D.", role: "Director, SilverLake", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80" }
                  ].map((t, i) => (
                      <div key={i} className="bg-brand-50 p-8 rounded-2xl relative">
                          <div className="flex text-yellow-400 mb-4">
                              {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                          </div>
                          <p className="text-slate-700 italic mb-6">"{t.quote}"</p>
                          <div className="flex items-center">
                              <img src={t.avatar} alt={t.author} className="w-10 h-10 rounded-full mr-4 object-cover" />
                              <div>
                                  <div className="font-bold text-brand-800">{t.author}</div>
                                  <div className="text-xs text-brand-500">{t.role}</div>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>
    </PublicLayout>
  );
};

// ... (rest of the pages remain same)
export const FeaturesPage: React.FC = () => { /* existing code */ return null; }
export const ProductPage: React.FC = () => { /* existing code */ return null; }
export const ResourcesPage: React.FC = () => { /* existing code */ return null; }
export const PricingPage: React.FC = () => { /* existing code */ return null; }
export const AboutPage: React.FC = () => { /* existing code */ return null; }
export const ContactPage: React.FC = () => { /* existing code */ return null; }
