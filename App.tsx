import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Admin from './pages/Admin';
import Login from './pages/Login';
import ClientDashboard from './pages/ClientDashboard';
import SEO from './components/SEO';
import { CheckCircle2, Zap, ArrowRight, Globe, BarChart3, Rocket } from 'lucide-react';

// Placeholder pages for simpler implementation
const About: React.FC = () => (
  <div className="pt-32 pb-20 container mx-auto px-6 min-h-screen bg-black">
    <SEO 
      title="About Us | Mad for Future" 
      description="Learn about Mad for Future, a results-driven digital agency led by Akash Sankarasetty. We focus on lead generation and brand visibility for businesses worldwide."
      keywords="about digital agency, Akash Sankarasetty, growth marketing team, agency history"
    />
    <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-8 animate-fade-in">About <span className="text-red-500">Mad for Future</span></h1>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
        <p className="hover:text-slate-200 transition-colors cursor-default">
          Mad for Future is a results-driven digital agency helping businesses grow online with powerful websites and smart marketing strategies.
        </p>
        <p className="hover:text-slate-200 transition-colors cursor-default">
          We focus on lead generation, brand visibility, and real business growth, not just designs. Our team, led by Akash Sankarasetty, understands the nuances of the Indian market while maintaining global standards for international export businesses.
        </p>
        <div className="p-8 glass rounded-3xl border border-neutral-900 mt-10 group hover:border-red-600/50 transition-all hover:bg-white/[0.02]">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <Rocket className="w-6 h-6 text-red-600 group-hover:scale-125 transition-transform" />
            Our Vision
          </h3>
          <p className="text-sm group-hover:text-slate-200 transition-colors">To be the most trusted growth partner for SMBs and Exporters in India, bridging the gap between local talent and global markets through technological excellence.</p>
        </div>
      </div>
      <div className="rounded-[3rem] overflow-hidden glass border border-neutral-900 group relative">
        <div className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
        <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800" alt="Office space" className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
      </div>
    </div>
  </div>
);

const Portfolio: React.FC = () => (
  <div className="pt-32 pb-20 container mx-auto px-6 min-h-screen bg-black">
    <SEO 
      title="Our Portfolio | Mad for Future" 
      description="View our successful projects including HS Global Export branding, real estate lead generation, and healthcare website redesigns."
      keywords="digital marketing portfolio, web development projects, export business website, case studies"
    />
    <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-8">Our <span className="text-red-500">Portfolio</span></h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {[
        { title: 'HS Global Export', type: 'Granite & Marble Export Web & Branding', img: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f', tag: 'Export' },
        { title: 'Zenith Logistics', type: 'SEO & Meta Ads Strategy', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d', tag: 'Logistics' },
        { title: 'Apex Real Estate', type: 'Lead Generation Campaign', img: 'https://images.unsplash.com/photo-1460472178825-e5240623abe5', tag: 'Real Estate' },
        { title: 'MedCare Plus', type: 'Appointment System Redesign', img: 'https://images.unsplash.com/photo-1505751172107-12948766f6de', tag: 'Healthcare' },
      ].map((p, i) => (
        <div key={i} className="group relative rounded-[2.5rem] overflow-hidden h-[400px] glass border border-neutral-900 hover:border-red-600/50 hover:shadow-2xl hover:shadow-red-900/20 transition-all cursor-pointer">
          <img src={`${p.img}?auto=format&fit=crop&q=80&w=800`} className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-60 group-hover:scale-110 transition-all duration-1000 grayscale group-hover:grayscale-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-10 transform group-hover:-translate-y-2 transition-transform duration-500">
            <span className="bg-red-600/20 text-red-500 text-[10px] uppercase font-bold px-3 py-1 rounded-full w-fit mb-4 border border-red-600/30 group-hover:bg-red-600 group-hover:text-white transition-all">{p.tag}</span>
            <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-red-500 transition-colors">{p.title}</h3>
            <p className="text-slate-400 font-semibold group-hover:text-white transition-colors">{p.type}</p>
          </div>
          <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-500">
            <ArrowRight className="w-6 h-6 text-red-500" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Industries: React.FC = () => (
  <div className="pt-32 pb-20 container mx-auto px-6 min-h-screen bg-black">
    <SEO 
      title="Industries We Serve | Mad for Future" 
      description="Tailored digital solutions for Granite & Marble exporters, healthcare, real estate, education, and SMBs."
      keywords="export marketing, real estate lead gen, healthcare website design, education digital marketing"
    />
    <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-12">Who We <span className="text-red-500">Serve</span></h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        { name: 'Granite & Marble Exporters', icon: <Globe className="w-8 h-8" /> },
        { name: 'Hospitals & Clinics', icon: <Zap className="w-8 h-8" /> },
        { name: 'Real Estate & Builders', icon: <BarChart3 className="w-8 h-8" /> },
        { name: 'Educational Institutes', icon: <CheckCircle2 className="w-8 h-8" /> },
        { name: 'Small & Medium Businesses', icon: <Rocket className="w-8 h-8" /> },
        { name: 'Startups & Entrepreneurs', icon: <Rocket className="w-8 h-8" /> }
      ].map((ind, i) => (
        <div key={i} className="glass p-12 rounded-[2.5rem] border border-neutral-900 hover:border-red-600/50 hover:-translate-y-3 transition-all group hover:bg-white/[0.03] cursor-default">
          <div className="w-16 h-16 bg-red-600/10 rounded-2xl flex items-center justify-center text-red-600 mb-8 group-hover:bg-red-600 group-hover:text-white group-hover:rotate-12 transition-all shadow-inner">
            {ind.icon}
          </div>
          <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-red-500 transition-colors">{ind.name}</h3>
          <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-200 transition-colors">Custom digital strategies and high-performance solutions built specifically for the unique growth needs of the {ind.name.toLowerCase()} sector.</p>
          <div className="mt-8 h-1 w-12 bg-red-900/30 rounded-full group-hover:w-full group-hover:bg-red-600 transition-all duration-500"></div>
        </div>
      ))}
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-black">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/dashboard" element={<ClientDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;