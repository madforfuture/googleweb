
import React from 'react';
import { SERVICES, getIcon } from '../constants';
// Add Zap to the imported icons
import { CheckCircle2, ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <SEO 
        title="Our Services | Mad for Future" 
        description="Explore our range of digital solutions including high-performance web design, Google & Meta Ads, SEO optimization, and WhatsApp marketing automation."
        keywords="web design services, digital marketing services, SEO company india, whatsapp automation business"
      />
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-20 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6">Our <span className="text-red-500">Solutions</span></h1>
          <p className="text-xl text-slate-400 leading-relaxed">Comprehensive digital strategies crafted to solve your business challenges and accelerate your growth.</p>
        </div>

        <div className="space-y-48">
          {SERVICES.map((service, index) => (
            <div key={service.id} id={service.id} className={`flex flex-col lg:flex-row gap-16 items-center group/item ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="lg:w-1/2">
                <div className="w-20 h-20 bg-red-600/10 rounded-3xl flex items-center justify-center text-red-600 mb-8 border border-red-600/20 shadow-[0_0_20px_rgba(220,38,38,0.1)] transition-all group-hover/item:bg-red-600 group-hover/item:text-white group-hover/item:rotate-12 group-hover/item:scale-110">
                  {getIcon(service.icon, 'w-10 h-10')}
                </div>
                <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white mb-6 group-hover/item:text-red-500 transition-colors">{service.title}</h2>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed group-hover/item:text-slate-200 transition-colors">{service.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3 text-slate-300 transition-all hover:text-red-400 hover:translate-x-2 cursor-default">
                      <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link to="/contact" className="btn-glow bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center w-fit shadow-lg shadow-red-900/20 group/btn">
                  Request Pricing for {service.title.split(' ')[0]}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                </Link>
              </div>
              <div className="lg:w-1/2 w-full h-[450px] glass rounded-[3.5rem] p-4 border border-neutral-900 overflow-hidden relative group/img">
                <div className="absolute inset-0 bg-red-600/10 opacity-0 group-hover/img:opacity-100 transition-all duration-700 z-10 pointer-events-none"></div>
                <div className="w-full h-full rounded-[3rem] bg-neutral-900 flex items-center justify-center overflow-hidden">
                   <img 
                    src={`https://picsum.photos/seed/${service.id}/1000/800`} 
                    alt={service.title}
                    className="w-full h-full object-cover opacity-30 grayscale group-hover/img:opacity-60 group-hover/img:grayscale-0 group-hover/img:scale-110 transition-all duration-1000"
                   />
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-all duration-500 z-20 pointer-events-none">
                  <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                    <Zap className="w-10 h-10 animate-pulse text-red-500" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
