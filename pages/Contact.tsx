import React, { useState } from 'react';
import { Mail, Phone, Send, MessageCircle, Clock, Zap, Loader2 } from 'lucide-react';
import SEO from '../components/SEO';

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you for your interest! We will get back to you shortly.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        businessType: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <SEO 
        title="Contact Us | Mad for Future" 
        description="Get a free consultation for your business. Contact Mad for Future for premium website design, lead generation campaigns, and SEO services."
        keywords="contact digital agency, hire web developers india, marketing consultation, mad for future contact"
      />
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6">Let's <span className="text-red-500">Talk</span></h1>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">Whether you're starting from scratch or looking to scale, our team is here to guide you with premium expertise.</p>
            
            <div className="space-y-10">
              {[
                { label: 'Email Us', value: 'madforfuture@gmail.com', icon: <Mail className="w-6 h-6" /> },
                { label: 'WhatsApp', value: '+91 8885359819', icon: <MessageCircle className="w-6 h-6" /> },
                { label: 'Business Hours', value: 'Mon - Fri: 9:00 AM - 6:00 PM (IST)', icon: <Clock className="w-6 h-6" /> }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 group cursor-pointer transition-all hover:translate-x-2">
                  <div className="w-14 h-14 bg-red-600/10 rounded-2xl flex items-center justify-center text-red-500 shrink-0 border border-red-600/20 group-hover:bg-red-600 group-hover:text-white group-hover:rotate-12 transition-all shadow-inner">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1 group-hover:text-red-500 transition-colors">{item.label}</h4>
                    <p className="text-slate-400 group-hover:text-white transition-colors">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 p-8 glass rounded-[2.5rem] border border-red-600/20 group hover:border-red-600/50 transition-all hover:bg-white/[0.05] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-red-600 rounded-full"></div>
                Founder's Message
              </h3>
              <p className="text-slate-400 italic text-lg leading-relaxed">"Our goal is to treat your business like our own. We focus on real ROI, not just empty aesthetics. Let's build something great."</p>
              <div className="mt-4 text-red-500 font-bold group-hover:translate-x-1 transition-transform">— Akash Sankarasetty</div>
            </div>
          </div>

          <div className="glass p-10 rounded-[3.5rem] border border-neutral-900 shadow-2xl relative group/card animate-fade-in-up">
            <div className="absolute -top-4 right-10 bg-red-600 px-6 py-3 rounded-full text-white font-bold text-sm shadow-[0_10px_30px_-5px_rgba(220,38,38,0.6)] animate-bounce-slow">Free Strategy Session</div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm ml-1 font-medium">Full Name</label>
                  <input 
                    required
                    disabled={isSubmitting}
                    type="text" 
                    placeholder="Enter your name" 
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-red-600/50 focus:border-red-600 outline-none transition-all placeholder:text-slate-700 hover:border-neutral-700 shadow-inner disabled:opacity-50"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm ml-1 font-medium">Email Address</label>
                  <input 
                    required
                    disabled={isSubmitting}
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-red-600/50 focus:border-red-600 outline-none transition-all placeholder:text-slate-700 hover:border-neutral-700 shadow-inner disabled:opacity-50"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm ml-1 font-medium">Phone Number</label>
                  <input 
                    required
                    disabled={isSubmitting}
                    type="tel" 
                    placeholder="e.g. +91 8885359819" 
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-red-600/50 focus:border-red-600 outline-none transition-all placeholder:text-slate-700 hover:border-neutral-700 shadow-inner disabled:opacity-50"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm ml-1 font-medium">Business Type</label>
                  <div className="relative">
                    <select 
                      disabled={isSubmitting}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-red-600/50 focus:border-red-600 outline-none transition-all appearance-none cursor-pointer shadow-inner disabled:opacity-50"
                      value={formData.businessType}
                      onChange={e => setFormData({...formData, businessType: e.target.value})}
                    >
                      <option value="" className="bg-neutral-900">Select an option</option>
                      <option value="export" className="bg-neutral-900">Export/Import</option>
                      <option value="realestate" className="bg-neutral-900">Real Estate</option>
                      <option value="health" className="bg-neutral-900">Healthcare</option>
                      <option value="education" className="bg-neutral-900">Education</option>
                      <option value="ecommerce" className="bg-neutral-900">E-commerce</option>
                      <option value="other" className="bg-neutral-900">Other Business</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                      <Zap className="w-4 h-4 text-red-600" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-slate-400 text-sm ml-1 font-medium">Your Message</label>
                <textarea 
                  disabled={isSubmitting}
                  rows={4} 
                  placeholder="How can we help you grow?" 
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-4 text-white focus:ring-2 focus:ring-red-600/50 focus:border-red-600 outline-none transition-all placeholder:text-slate-700 hover:border-neutral-700 shadow-inner resize-none disabled:opacity-50"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn-glow w-full bg-red-600 hover:bg-red-700 text-white font-bold py-5 rounded-xl transition-all shadow-xl shadow-red-900/30 flex items-center justify-center gap-2 group/submit overflow-hidden relative active:scale-95 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Sending Proposal...</span>
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover/submit:translate-x-full transition-transform duration-700 skew-x-[-20deg]"></div>
                    <span className="relative z-10">Send Message</span>
                    <Send className="w-5 h-5 relative z-10 group-hover/submit:translate-x-1 group-hover/submit:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;