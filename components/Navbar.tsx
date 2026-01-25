import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, UserCircle } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    // Simple check for session existence to update UI
    const checkSession = () => {
      const session = localStorage.getItem('mf_session');
      setIsLoggedIn(!!session);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('storage', checkSession); // Listen for storage changes
    checkSession(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', checkSession);
    };
  }, [location]); // Re-check on location change (e.g. after login redirect)

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-3 glass border-b border-red-900/20 shadow-2xl shadow-red-900/10' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" onClick={closeMenu}>
          <Logo scale={scrolled ? 0.85 : 1} />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold transition-all hover-underline hover:text-red-500 tracking-wide uppercase ${
                location.pathname === link.path ? 'text-red-500' : 'text-slate-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <Link 
            to={isLoggedIn ? "/login" : "/login"} // Login page handles redirection if already logged in
            className="text-sm font-bold uppercase tracking-widest text-white hover:text-red-500 flex items-center gap-2 transition-colors"
          >
            <UserCircle className="w-5 h-5" />
            {isLoggedIn ? 'Dashboard' : 'Login'}
          </Link>

          <Link 
            to="/contact" 
            className="btn-glow bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center group shadow-lg shadow-red-900/20"
          >
            Get Started
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-slate-300 hover:text-red-500 transition-colors" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden absolute top-full left-0 w-full glass border-b border-red-900/20 transition-all duration-300 ${isOpen ? 'opacity-100 visible h-auto translate-y-0' : 'opacity-0 invisible h-0 -translate-y-4 overflow-hidden'}`}>
        <div className="flex flex-col p-8 space-y-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-2xl font-heading font-extrabold uppercase transition-colors hover:text-red-500 ${
                location.pathname === link.path ? 'text-red-500' : 'text-slate-300'
              }`}
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/login"
            className="text-xl font-heading font-bold uppercase text-slate-300 hover:text-white flex items-center gap-3"
            onClick={closeMenu}
          >
            <UserCircle className="w-6 h-6 text-red-500" />
            {isLoggedIn ? 'Go to Dashboard' : 'Client Login'}
          </Link>
          <Link 
            to="/contact" 
            className="bg-red-600 text-white py-4 rounded-2xl text-center font-bold uppercase tracking-widest active:scale-95 transition-transform"
            onClick={closeMenu}
          >
            Build Your Website Today
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;