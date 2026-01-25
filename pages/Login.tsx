
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserCircle, Lock, Mail, Building2, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import { User } from '../types';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Form States
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessName: '',
    password: ''
  });

  // Check if already logged in
  useEffect(() => {
    const session = localStorage.getItem('mf_session');
    if (session) {
      try {
        const { role } = JSON.parse(session);
        if (role === 'admin') navigate('/admin');
        else navigate('/dashboard');
      } catch (e) {
        localStorage.removeItem('mf_session');
      }
    }
  }, [navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      // 1. Admin Login Check
      if (
        (formData.email === 'admin' || formData.email === 'admin@madforfuture.com') && 
        formData.password === 'admin123'
      ) {
        localStorage.setItem('mf_session', JSON.stringify({ role: 'admin', user: { name: 'Admin', email: 'admin' } }));
        setIsLoading(false);
        navigate('/admin');
        return;
      }

      // 2. Client Login Check
      let users: User[] = [];
      try {
        users = JSON.parse(localStorage.getItem('mf_users') || '[]');
      } catch (e) {
        users = [];
      }
      
      const user = users.find(u => u.email === formData.email && u.password === formData.password);

      if (user) {
        localStorage.setItem('mf_session', JSON.stringify({ role: 'client', user }));
        setIsLoading(false);
        navigate('/dashboard');
      } else {
        setError('Invalid credentials. Please check your email/username and password.');
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      let users: User[] = [];
      try {
        users = JSON.parse(localStorage.getItem('mf_users') || '[]');
      } catch (e) {
        users = [];
      }
      
      if (users.find(u => u.email === formData.email)) {
        setError('An account with this email already exists.');
        setIsLoading(false);
        return;
      }

      const newUser: User = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        businessName: formData.businessName,
        password: formData.password,
        role: 'client'
      };

      users.push(newUser);
      localStorage.setItem('mf_users', JSON.stringify(users));
      
      // Auto-login after register
      localStorage.setItem('mf_session', JSON.stringify({ role: 'client', user: newUser }));
      
      setIsLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <SEO title="Login / Register | Mad for Future" />
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>

      <div className="w-full max-w-md glass rounded-[2.5rem] border border-neutral-800 shadow-2xl overflow-hidden relative z-10 animate-fade-in-up">
        {/* Header Tabs */}
        <div className="flex border-b border-neutral-800">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-6 text-sm font-bold uppercase tracking-widest transition-colors ${isLogin ? 'bg-red-600/10 text-red-500' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
          >
            Login
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-6 text-sm font-bold uppercase tracking-widest transition-colors ${!isLogin ? 'bg-red-600/10 text-red-500' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
          >
            Register
          </button>
        </div>

        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-neutral-900 to-black rounded-2xl flex items-center justify-center text-red-600 mx-auto mb-4 border border-red-600/20 shadow-lg shadow-red-900/10">
              {isLogin ? <Lock className="w-8 h-8" /> : <UserCircle className="w-8 h-8" />}
            </div>
            <h1 className="text-2xl font-heading font-extrabold text-white mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-slate-400 text-sm">
              {isLogin ? 'Access your dashboard or admin panel.' : 'Start your digital transformation journey.'}
            </p>
          </div>

          <form onSubmit={isLogin ? handleLogin : handleRegister} className="space-y-5">
            {!isLogin && (
              <div className="space-y-2 animate-fade-in">
                <label className="text-slate-400 text-xs font-bold uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-black/40 border border-neutral-800 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-red-600/50 focus:border-red-600 outline-none transition-all placeholder:text-slate-700"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-slate-400 text-xs font-bold uppercase tracking-widest ml-1">
                {isLogin ? 'Email or Username' : 'Email Address'}
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input 
                  required
                  type="text" 
                  placeholder={isLogin ? "admin or user@example.com" : "user@example.com"}
                  className="w-full bg-black/40 border border-neutral-800 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-red-600/50 focus:border-red-600 outline-none transition-all placeholder:text-slate-700"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            {!isLogin && (
              <div className="space-y-2 animate-fade-in">
                <label className="text-slate-400 text-xs font-bold uppercase tracking-widest ml-1">Business Name</label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Your Company Ltd."
                    className="w-full bg-black/40 border border-neutral-800 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-red-600/50 focus:border-red-600 outline-none transition-all placeholder:text-slate-700"
                    value={formData.businessName}
                    onChange={e => setFormData({...formData, businessName: e.target.value})}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-slate-400 text-xs font-bold uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input 
                  required
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-black/40 border border-neutral-800 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-red-600/50 focus:border-red-600 outline-none transition-all placeholder:text-slate-700"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-600/10 border border-red-600/20 text-red-500 text-xs font-medium flex items-center gap-2 animate-pulse">
                <ShieldCheck className="w-4 h-4" /> {error}
              </div>
            )}

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-red-900/30 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70 group mt-4"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Access Portal' : 'Create Account'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link to="/" className="text-slate-500 text-xs hover:text-white transition-colors underline decoration-slate-700 hover:decoration-white">
              Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
