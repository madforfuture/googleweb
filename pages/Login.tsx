
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, Loader2, ShieldCheck, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  useEffect(() => {
    const session = localStorage.getItem('mf_session');
    if (session) {
      try {
        const parsed = JSON.parse(session);
        // Strict check: Only allow admin role, otherwise clear session
        if (parsed && parsed.role === 'admin') {
          navigate('/admin');
        } else {
          localStorage.removeItem('mf_session');
        }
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
      // Admin Login Check
      if (
        (formData.email === 'admin' || formData.email === 'admin@madforfuture.com') && 
        formData.password === 'admin123'
      ) {
        localStorage.setItem('mf_session', JSON.stringify({ role: 'admin', user: { name: 'Admin', email: 'admin' } }));
        setIsLoading(false);
        navigate('/admin');
      } else {
        setError('Invalid admin credentials.');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <SEO title="Admin Login | Mad for Future" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[120px] -z-10"></div>

      <div className="w-full max-w-md glass rounded-[2.5rem] border border-neutral-800 shadow-2xl overflow-hidden relative z-10 animate-fade-in-up">
        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-neutral-900 rounded-2xl flex items-center justify-center text-red-600 mx-auto mb-4 border border-red-600/20">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-heading font-extrabold text-white mb-2">
              Admin Portal
            </h1>
            <p className="text-slate-400 text-sm">
              Restricted access. Authorized personnel only.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-slate-400 text-xs font-bold uppercase tracking-widest ml-1">
                Username / Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input 
                  required
                  type="text" 
                  placeholder="admin"
                  className="w-full bg-black/40 border border-neutral-800 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-red-600/50 focus:border-red-600 outline-none transition-all placeholder:text-slate-700"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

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
                  Access Dashboard
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link to="/" className="text-slate-500 text-xs hover:text-white transition-colors flex items-center justify-center gap-2">
              <ArrowLeft className="w-3 h-3" /> Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
