
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin, MessageCircle } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 pt-24 pb-10 border-t border-red-900/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Info */}
          <div className="space-y-8">
            <Link to="/">
              <Logo showTagline scale={1.2} />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Helping businesses grow online with powerful websites and smart marketing strategies. Build your digital legacy with the future in mind.
            </p>
            <div className="flex space-x-5">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="p-3 bg-neutral-900/50 border border-white/5 rounded-full hover:bg-red-600 hover:border-red-600 transition-all text-slate-400 hover:text-white group">
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-extrabold uppercase tracking-widest text-sm mb-8">Navigation</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-slate-500 hover:text-red-500 transition-colors text-sm font-medium uppercase tracking-wide">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-heading font-extrabold uppercase tracking-widest text-sm mb-8">Get in Touch</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-4 group cursor-pointer">
                <div className="p-2 bg-red-600/10 rounded-lg text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <a href="mailto:madforfuture@gmail.com" className="text-slate-400 hover:text-white text-sm transition-colors mt-1 font-medium">madforfuture@gmail.com</a>
              </li>
              <li className="flex items-start space-x-4 group cursor-pointer">
                <div className="p-2 bg-red-600/10 rounded-lg text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <a href="tel:+918885359819" className="text-slate-400 hover:text-white text-sm transition-colors mt-1 font-medium">+91 8885359819</a>
              </li>
              <li className="flex items-start space-x-4">
                <div className="p-2 bg-red-600/10 rounded-lg text-red-500">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-slate-400 text-sm mt-1 font-medium">Based in India,<br />Serving Globally</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-heading font-extrabold uppercase tracking-widest text-sm mb-8">Insights</h4>
            <p className="text-slate-500 text-xs mb-6 font-medium leading-relaxed">Join 500+ businesses receiving our weekly digital growth strategies.</p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-neutral-900 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:ring-1 focus:ring-red-500 outline-none transition-all placeholder:text-slate-700"
              />
              <button className="bg-white text-black hover:bg-red-600 hover:text-white px-4 py-3 rounded-xl text-xs font-heading font-extrabold uppercase tracking-widest transition-all">
                Join Now
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-600 text-[10px] uppercase font-bold tracking-[0.2em]">
          <p>© {new Date().getFullYear()} Mad for Future. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
             <span className="text-slate-500">Founder: Akash Sankarasetty</span>
             <span className="w-px h-3 bg-slate-800"></span>
             <Link to="/login" className="hover:text-red-500 transition-colors">Admin</Link>
          </div>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-red-500 transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-red-500 transition-colors">Terms</Link>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/918885359819" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-50 flex items-center justify-center group ring-4 ring-black/50"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ml-0 group-hover:ml-3 font-heading font-extrabold text-[10px] uppercase tracking-widest">Chat with us</span>
      </a>
    </footer>
  );
};

export default Footer;
