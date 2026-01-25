import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Rocket, Clock, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import SEO from '../components/SEO';
import Loading from '../components/Loading';
import { User } from '../types';

const ClientDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check session
    const sessionStr = localStorage.getItem('mf_session');
    if (!sessionStr) {
      navigate('/login');
      return;
    }
    
    const session = JSON.parse(sessionStr);
    if (session.role !== 'client') {
      navigate('/admin'); // Redirect admins back to their panel if they land here
      return;
    }

    setUser(session.user);
    
    // Simulate data loading
    setTimeout(() => setLoading(false), 800);
  }, [navigate]);

  // Initialize Ads
  useEffect(() => {
    if (!loading) {
      try {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error("AdSense Error:", e);
      }
    }
  }, [loading]);

  const handleLogout = () => {
    localStorage.removeItem('mf_session');
    navigate('/login');
  };

  if (loading) return <Loading fullPage />;

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <SEO title="Client Dashboard | Mad for Future" />
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-12 gap-6">
          <div>
            <p className="text-red-500 font-bold uppercase tracking-widest text-xs mb-2">Client Portal</p>
            <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-white">
              Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">{user?.name}</span>
            </h1>
            <p className="text-slate-400 mt-2">{user?.businessName ? user.businessName : 'Welcome to your project hub.'}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-900 border border-neutral-800 text-slate-300 hover:text-white hover:border-red-600/50 hover:bg-red-600/10 transition-all font-bold text-sm"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Status Card */}
          <div className="lg:col-span-2 glass rounded-[2.5rem] p-8 md:p-10 border border-neutral-800 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl group-hover:bg-red-600/10 transition-colors"></div>
            
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Rocket className="w-6 h-6 text-red-500" />
              Active Project Status
            </h2>

            {/* Simulated Project Flow */}
            <div className="space-y-8 relative">
              {/* Progress Line */}
              <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-neutral-800"></div>

              {[
                { title: 'Project Kickoff', status: 'completed', date: 'Oct 20, 2024' },
                { title: 'Design & Wireframing', status: 'completed', date: 'Oct 28, 2024' },
                { title: 'Development Phase', status: 'current', date: 'In Progress' },
                { title: 'Final Review & Launch', status: 'pending', date: 'Estimated: Nov 15, 2024' }
              ].map((step, idx) => (
                <div key={idx} className="relative flex items-start gap-6">
                  <div className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center border-4 border-black z-10 ${
                    step.status === 'completed' ? 'bg-red-600 text-white' : 
                    step.status === 'current' ? 'bg-white text-black animate-pulse' : 
                    'bg-neutral-900 text-slate-600 border-neutral-800'
                  }`}>
                    {step.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : 
                     step.status === 'current' ? <Clock className="w-5 h-5" /> : 
                     <div className="w-3 h-3 rounded-full bg-slate-700"></div>}
                  </div>
                  <div className="pt-2">
                    <h3 className={`font-bold text-lg ${step.status === 'pending' ? 'text-slate-500' : 'text-white'}`}>
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Side Cards */}
          <div className="flex flex-col gap-8">
            {/* Quick Actions / Info */}
            <div className="glass rounded-[2rem] p-8 border border-neutral-800 hover:border-red-600/30 transition-all">
               <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                 <AlertCircle className="w-5 h-5 text-red-500" /> Action Required
               </h3>
               <div className="bg-red-600/10 border border-red-600/20 rounded-xl p-4 mb-4">
                 <p className="text-red-200 text-sm font-medium">Please review the homepage design mockup sent to your email.</p>
               </div>
               <button className="w-full py-3 bg-white text-black rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors">
                 View Design Mockup
               </button>
            </div>

            {/* Invoices */}
            <div className="glass rounded-[2rem] p-8 border border-neutral-800">
               <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                 <FileText className="w-5 h-5 text-slate-400" /> Recent Invoices
               </h3>
               <div className="space-y-4">
                 <div className="flex justify-between items-center p-4 rounded-xl bg-neutral-900/50 border border-neutral-800">
                   <div>
                     <p className="text-white text-sm font-bold">Initial Deposit</p>
                     <p className="text-xs text-slate-500">Paid on Oct 20</p>
                   </div>
                   <span className="text-green-500 text-xs font-bold uppercase border border-green-500/20 bg-green-500/10 px-2 py-1 rounded">Paid</span>
                 </div>
                 <div className="flex justify-between items-center p-4 rounded-xl bg-neutral-900/50 border border-neutral-800">
                    <div>
                     <p className="text-white text-sm font-bold">Milestone 1</p>
                     <p className="text-xs text-slate-500">Due Nov 05</p>
                   </div>
                   <span className="text-orange-500 text-xs font-bold uppercase border border-orange-500/20 bg-orange-500/10 px-2 py-1 rounded">Pending</span>
                 </div>
               </div>
            </div>

            {/* Ad Unit */}
            <div className="glass rounded-[2rem] p-6 border border-neutral-900 overflow-hidden">
                <p className="text-[10px] text-slate-600 uppercase tracking-widest text-center mb-2">Advertisement</p>
                <ins className="adsbygoogle"
                     style={{ display: 'block', textAlign: 'center' }}
                     data-ad-layout="in-article"
                     data-ad-format="fluid"
                     data-ad-client="ca-pub-2737601498211617"
                     data-ad-slot="5242062580"></ins>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;