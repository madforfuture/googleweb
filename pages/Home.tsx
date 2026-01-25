
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, TrendingUp, Users, Zap, ShieldCheck, MessageCircle, Lock, LayoutDashboard } from 'lucide-react';
import { SERVICES, INDUSTRIES, getIcon } from '../constants';
import SEO from '../components/SEO';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden bg-black">
      <SEO 
        title="Mad for Future | Web. Marketing. Growth." 
        description="Turning ideas into digital success. Mad for Future is a results-driven digital agency helping businesses grow online with powerful websites and smart marketing strategies."
        keywords="digital agency, web development india, marketing agency india, growth marketing, mad for future"
      />
      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 pb-20 flex items-center">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-custom opacity-40 -z-10"></div>
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-red-600/10 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-red-900/10 rounded-full blur-[120px] -z-10"></div>
        
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-red-500/20 text-red-500 text-sm font-semibold mb-8 animate-pulse">
            <Zap className="w-4 h-4 fill-current" />
            <span>Empowering Your Digital Presence</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 leading-tight">
            Turning Ideas into <br />
            <span className="text-gradient">Digital Success</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            Building premium websites and result-driven marketing strategies to help your business dominate the future.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="btn-glow w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl shadow-red-900/30 flex items-center justify-center">
              Get a Free Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link to="/portfolio" className="w-full sm:w-auto bg-neutral-900 hover:bg-neutral-800 text-white px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center border border-neutral-800 hover:border-red-600/50 hover:scale-105 active:scale-95">
              View Our Work
            </Link>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-2 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <Lock className="w-3 h-3 text-slate-500" />
            <span className="text-slate-500 text-sm">Existing Client?</span>
            <Link to="/login" className="text-red-500 font-bold text-sm hover:text-red-400 hover:underline transition-all">Login to Dashboard</Link>
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-red-900/10 pt-12">
            {[
              { label: 'Growth Strategies', icon: <TrendingUp className="w-5 h-5 text-red-500" /> },
              { label: 'Global Clients', icon: <Users className="w-5 h-5 text-red-600" /> },
              { label: 'Fast Delivery', icon: <Zap className="w-5 h-5 text-red-400" /> },
              { label: 'Trusted Support', icon: <ShieldCheck className="w-5 h-5 text-red-500" /> },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-center space-x-3 text-slate-400 font-medium transition-all hover:text-white hover:scale-110 cursor-default group">
                <span className="group-hover:rotate-12 transition-transform">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Summary */}
      <section className="py-24 bg-neutral-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-red-600 font-bold tracking-widest uppercase text-sm mb-4">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-white mb-6">Services That Drive Growth</h3>
            <p className="text-slate-400 max-w-2xl mx-auto">From high-end web architecture to performance marketing, we offer everything you need to scale.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group p-8 glass rounded-3xl border border-neutral-900 hover:border-red-600/50 transition-all duration-300">
                <div className="w-14 h-14 bg-red-600/5 rounded-2xl flex items-center justify-center text-red-500 mb-6 group-hover:bg-red-600 group-hover:text-white group-hover:rotate-12 transition-all shadow-inner">
                  {getIcon(service.icon, 'w-8 h-8')}
                </div>
                <h4 className="text-xl font-bold text-white mb-4 group-hover:text-red-500 transition-colors">{service.title}</h4>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.slice(0, 3).map((feat, i) => (
                    <li key={i} className="flex items-center text-xs text-slate-300 group-hover:translate-x-2 transition-transform duration-300" style={{ transitionDelay: `${i * 50}ms` }}>
                      <CheckCircle2 className="w-4 h-4 text-red-600 mr-2" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link to="/services" className="text-red-500 text-sm font-bold flex items-center hover:text-red-400 transition-colors">
                  Learn More <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section Teaser */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative group">
              <div className="absolute inset-0 bg-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                alt="Digital Agency Team" 
                className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute -bottom-8 -right-8 p-8 glass rounded-3xl border border-red-600/20 hidden md:block bg-black/80 z-20 transition-all group-hover:translate-x-2 group-hover:translate-y-2 group-hover:border-red-600/50 group-hover:shadow-[0_0_30px_rgba(220,38,38,0.2)]">
                <div className="text-4xl font-bold text-white mb-1">Results</div>
                <div className="text-red-500 font-medium">Driven Agency</div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-red-600 font-bold tracking-widest uppercase text-sm mb-4">About Mad for Future</h2>
              <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-white mb-6">Why Choose Us for Your Next Digital Move?</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Founded by <span className="text-white font-semibold hover:text-red-500 transition-colors cursor-default">Akash Sankarasetty</span>, Mad for Future is more than just a design firm. We are a results-oriented digital partner helping businesses bridge the gap between their ideas and market success.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {[
                  'Affordable High-End Pricing',
                  'Business-Focused Strategy',
                  'Modern UX/UI Designs',
                  'Honest Support & Guidance'
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors group cursor-default">
                    <div className="w-6 h-6 rounded-full bg-red-600/10 flex items-center justify-center group-hover:bg-red-600/30 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-red-600 group-hover:scale-125 transition-transform" />
                    </div>
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn-glow inline-flex items-center bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-red-600 hover:text-white transition-all">
                Know More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Global & Local Presence */}
      <section className="py-24 bg-gradient-to-b from-black to-neutral-950">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-heading font-extrabold text-white mb-12">Industries We Empower</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {INDUSTRIES.map((ind, idx) => (
              <div key={idx} className="p-6 glass rounded-2xl border border-neutral-900 hover:border-red-600/50 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(220,38,38,0.4)] transition-all flex flex-col items-center group cursor-default">
                <div className="w-12 h-12 rounded-xl bg-neutral-900 flex items-center justify-center text-red-600 mb-4 group-hover:scale-125 group-hover:rotate-12 transition-transform shadow-inner">
                  {getIcon(ind.icon, 'w-6 h-6')}
                </div>
                <span className="text-slate-300 text-xs font-bold uppercase tracking-wider group-hover:text-white transition-colors">{ind.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Portal Promo Section */}
      <section className="py-24 bg-neutral-900/30 border-y border-neutral-900">
        <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-1/2">
                    <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-red-500/20 text-red-500 text-sm font-semibold mb-6">
                        <LayoutDashboard className="w-4 h-4" />
                        <span>Client Portal</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6">
                        Real-Time Project <br/> <span className="text-gradient">Transparency</span>
                    </h2>
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                        We believe in complete openness. Our custom client dashboard lets you track project milestones, view designs, and manage invoices in real-time.
                    </p>
                    <div className="space-y-4 mb-10">
                        {['Live Progress Tracking', 'Direct Design Approvals', 'Invoice & Payment History'].map((feat, i) => (
                            <div key={i} className="flex items-center gap-3 text-slate-300">
                                <CheckCircle2 className="w-5 h-5 text-red-600" />
                                <span>{feat}</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/login" className="bg-white text-black hover:bg-slate-200 px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2">
                            Login to Portal <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link to="/contact" className="px-8 py-3 rounded-xl font-bold text-white border border-neutral-800 hover:border-red-600/50 hover:bg-red-600/10 transition-all">
                            Become a Client
                        </Link>
                    </div>
                </div>
                <div className="lg:w-1/2 relative group w-full">
                    <div className="absolute inset-0 bg-red-600/20 rounded-[2.5rem] blur-2xl group-hover:blur-3xl transition-all duration-700 opacity-50"></div>
                    <div className="glass rounded-[2.5rem] p-8 border border-neutral-800 relative z-10 transform group-hover:scale-[1.02] transition-transform duration-500">
                        {/* Mock Dashboard UI */}
                        <div className="flex items-center justify-between mb-8 border-b border-neutral-800 pb-4">
                            <div className="flex items-center gap-3">
                               <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">JD</div>
                               <div>
                                   <div className="text-white font-bold text-sm">John's Business</div>
                                   <div className="text-green-500 text-[10px] uppercase font-bold">Active Project</div>
                               </div>
                            </div>
                            <LayoutDashboard className="text-slate-600" />
                        </div>
                        <div className="space-y-4">
                            <div className="bg-neutral-900/50 p-4 rounded-xl border border-neutral-800">
                                <div className="flex justify-between text-xs text-slate-500 mb-2 uppercase font-bold">Development Phase</div>
                                <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="w-3/4 h-full bg-red-600 rounded-full"></div>
                                </div>
                                <div className="mt-2 text-right text-white font-bold text-sm">75% Complete</div>
                            </div>
                            <div className="flex gap-3">
                                <div className="flex-1 bg-neutral-900/50 p-4 rounded-xl border border-neutral-800 text-center">
                                    <div className="text-2xl font-bold text-white mb-1">3</div>
                                    <div className="text-[10px] text-slate-500 uppercase">Pending Tasks</div>
                                </div>
                                <div className="flex-1 bg-neutral-900/50 p-4 rounded-xl border border-neutral-800 text-center">
                                    <div className="text-2xl font-bold text-white mb-1">12</div>
                                    <div className="text-[10px] text-slate-500 uppercase">Days Left</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-red-600 font-bold tracking-widest uppercase text-sm mb-4">Case Studies</h2>
              <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-white">Our Recent Successes</h3>
            </div>
            <Link to="/portfolio" className="hidden md:flex items-center text-red-500 font-bold hover:text-red-400 group transition-all">
              View All Work <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Highlighted Case Study */}
            <div className="relative group overflow-hidden rounded-[2.5rem] h-[500px] border border-neutral-900 hover:border-red-600/40 transition-all shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80&w=1200" 
                alt="HS Global Export" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0 brightness-50 group-hover:brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10 transform group-hover:-translate-y-2 transition-transform duration-500">
                <span className="bg-red-600 text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full mb-4 inline-block shadow-lg">Featured Export Brand</span>
                <h4 className="text-3xl font-heading font-extrabold text-white mb-4">HS Global Export</h4>
                <p className="text-slate-300 text-sm max-w-md mb-6 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">Helping a premier Granite & Marble exporter reach global clients with high-performance web solutions and digital branding.</p>
                <Link to="/portfolio" className="bg-white/5 hover:bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-full font-bold inline-flex items-center transition-all border border-white/10 group-hover:border-red-600/50 shadow-xl active:scale-95">
                  Case Study <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              {[
                { title: 'Elite Realty Leads', desc: '300+ Leads generated via Meta Ads for a high-ticket project.', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400' },
                { title: 'HealWell Hospital', desc: 'Complete redesign and patient portal automation system.', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400' }
              ].map((item, idx) => (
                <div key={idx} className="glass p-6 rounded-3xl border border-neutral-900 flex items-center gap-6 group hover:border-red-600/50 hover:bg-white/5 transition-all cursor-pointer">
                  <div className="w-1/3 overflow-hidden rounded-2xl h-32 relative">
                    <div className="absolute inset-0 bg-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                    <img src={item.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-125 transition-all duration-700" />
                  </div>
                  <div className="w-2/3">
                    <h5 className="text-xl font-bold text-white mb-2 group-hover:text-red-500 transition-colors">{item.title}</h5>
                    <p className="text-slate-400 text-sm mb-4 leading-relaxed group-hover:text-slate-300 transition-colors">{item.desc}</p>
                    <span className="text-red-500 text-xs font-bold flex items-center group-hover:translate-x-1 transition-transform">Read Results <ArrowRight className="ml-1 w-3 h-3" /></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="bg-red-600 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden shadow-[0_0_80px_rgba(220,38,38,0.4)] group transition-all hover:scale-[1.01]">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] group-hover:scale-110 transition-transform duration-1000"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/30 rounded-full translate-y-1/2 -translate-x-1/2 blur-[100px] group-hover:scale-110 transition-transform duration-1000"></div>
            
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-8 relative z-10 transition-transform group-hover:translate-y-[-4px]">Ready to Build Your Digital Future?</h2>
            <p className="text-red-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 relative z-10 transition-transform group-hover:translate-y-[-2px]">Don't settle for mediocre. Let's create something extraordinary together.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
              <Link to="/contact" className="bg-white text-red-600 hover:bg-slate-100 px-10 py-5 rounded-full text-lg font-bold transition-all shadow-2xl hover:scale-110 active:scale-95">
                Get Your Free Audit
              </Link>
              <a href="https://wa.me/918885359819" className="text-white hover:text-red-100 font-bold flex items-center gap-2 group/wa hover:scale-105 active:scale-95 transition-all">
                <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center transition-all group-hover/wa:bg-white/20 group-hover/wa:rotate-12 shadow-lg">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <span className="text-xl">WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
