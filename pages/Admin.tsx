
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Trash2, Edit3, Save, X, Eye, Loader2, Sparkles, Globe, LogOut, FileText, Users, Building2, Mail, LayoutDashboard } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import SEO from '../components/SEO';
import Loading from '../components/Loading';
import { BlogPost, User } from '../types';
import { INITIAL_BLOGS } from '../constants';

const Admin: React.FC = () => {
  const navigate = useNavigate();
  
  // View State
  const [activeTab, setActiveTab] = useState<'blogs' | 'clients'>('blogs');

  // Admin Data State
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [clients, setClients] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  // AI Generation State
  const [aiTopic, setAiTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const [currentBlog, setCurrentBlog] = useState<Partial<BlogPost>>({
    title: '',
    excerpt: '',
    content: '',
    category: 'Marketing',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    author: 'Akash Sankarasetty',
    sources: []
  });

  // Auth Check & Data Load
  useEffect(() => {
    const checkAuthAndLoad = () => {
      const sessionStr = localStorage.getItem('mf_session');
      if (!sessionStr) {
        navigate('/login');
        return;
      }
      
      const session = JSON.parse(sessionStr);
      if (session.role !== 'admin') {
        navigate('/dashboard'); 
        return;
      }

      // Load Data
      const timer = setTimeout(() => {
        // Load Blogs - with robust initialization
        const savedBlogs = localStorage.getItem('mf_blogs');
        if (savedBlogs) {
          try {
            setBlogs(JSON.parse(savedBlogs));
          } catch (e) {
            setBlogs(INITIAL_BLOGS);
          }
        } else {
          setBlogs(INITIAL_BLOGS);
          localStorage.setItem('mf_blogs', JSON.stringify(INITIAL_BLOGS));
        }

        // Load Clients - with safe parsing and seeding
        const savedUsers = localStorage.getItem('mf_users');
        let allUsers: User[] = [];
        
        if (savedUsers) {
          try {
            allUsers = JSON.parse(savedUsers);
          } catch (e) {
            console.error("Error loading clients", e);
            allUsers = [];
          }
        }

        // SEED DEMO CLIENT IF NONE EXIST (Fixes "0 clients" issue for demo)
        if (allUsers.length === 0) {
           const demoClient: User = {
             id: 'demo-client-01',
             name: 'Sarah Jenkins',
             email: 'sarah@globalexporters.com',
             businessName: 'Global Exporters Inc.',
             role: 'client',
             password: 'password123'
           };
           allUsers.push(demoClient);
           localStorage.setItem('mf_users', JSON.stringify(allUsers));
        }

        setClients(allUsers.filter(u => u.role === 'client'));
        setIsLoading(false);
      }, 800);
      return () => clearTimeout(timer);
    };

    checkAuthAndLoad();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('mf_session');
    navigate('/login');
  };

  // Blog Handlers
  const saveToLocal = (updatedBlogs: BlogPost[]) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setBlogs(updatedBlogs);
      localStorage.setItem('mf_blogs', JSON.stringify(updatedBlogs));
      setIsSubmitting(false);
      setIsEditing(false);
    }, 1000);
  };

  const handleCreateNew = () => {
    setCurrentBlog({
      title: '',
      excerpt: '',
      content: '',
      category: 'Marketing',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
      author: 'Akash Sankarasetty',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      sources: []
    });
    setAiTopic('');
    setIsEditing(true);
  };

  const handleEdit = (blog: BlogPost) => {
    setCurrentBlog(blog);
    setAiTopic('');
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const updated = blogs.filter(b => b.id !== id);
      saveToLocal(updated);
    }
  };

  // Client Handlers
  const handleDeleteClient = (id: string) => {
    if (window.confirm('Are you sure you want to remove this client? This action cannot be undone.')) {
      setIsSubmitting(true);
      setTimeout(() => {
        // Update state
        const updatedClients = clients.filter(c => c.id !== id);
        setClients(updatedClients);
        
        // Update local storage - must read fresh to avoid overwriting admins
        try {
            const allUsers: User[] = JSON.parse(localStorage.getItem('mf_users') || '[]');
            const newAllUsers = allUsers.filter(u => u.id !== id);
            localStorage.setItem('mf_users', JSON.stringify(newAllUsers));
        } catch (e) {
            console.error("Error deleting client from storage", e);
        }
        
        setIsSubmitting(false);
      }, 800);
    }
  };

  // AI Logic
  const handleAiGenerate = async () => {
    if (!aiTopic) return;
    setIsGenerating(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Write a detailed, professional blog post for a digital agency named "Mad for Future" about: "${aiTopic}". Return JSON: {"title": "...", "excerpt": "...", "content": "...", "category": "...", "imageUrl": "..."}`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { tools: [{ googleSearch: {} }], responseMimeType: 'application/json' }
      });

      const text = response.text;
      if (text) {
        // Clean markdown if present to ensure JSON.parse works
        const cleanText = text.replace(/```json|```/g, '').trim();
        const generatedData = JSON.parse(cleanText);
        
        const sources: string[] = [];
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (chunks) chunks.forEach((chunk: any) => { if (chunk.web?.uri) sources.push(chunk.web.uri); });

        setCurrentBlog(prev => ({
          ...prev,
          title: generatedData.title,
          excerpt: generatedData.excerpt,
          content: generatedData.content,
          category: generatedData.category || 'Tech',
          imageUrl: generatedData.imageUrl || prev.imageUrl,
          sources: Array.from(new Set(sources))
        }));
      }
    } catch (error) {
      console.error("AI Generation failed:", error);
      alert("Failed to generate content. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentBlog.title) return;

    let updatedBlogs;
    if (currentBlog.id) {
      updatedBlogs = blogs.map(b => b.id === currentBlog.id ? (currentBlog as BlogPost) : b);
    } else {
      const newBlog: BlogPost = {
        ...(currentBlog as BlogPost),
        id: currentBlog.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      updatedBlogs = [newBlog, ...blogs];
    }
    saveToLocal(updatedBlogs);
  };

  if (isLoading) return <Loading fullPage />;

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <SEO title="Admin | Mad for Future" />
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-heading font-extrabold text-white">Admin <span className="text-red-500">Panel</span></h1>
            <p className="text-slate-400">Welcome back, Admin.</p>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-neutral-900 text-slate-400 hover:text-white px-4 py-3 rounded-xl font-bold transition-all border border-neutral-800 flex items-center gap-2 text-sm"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-10 border-b border-neutral-800 pb-1">
          <button 
            onClick={() => { setActiveTab('blogs'); setIsEditing(false); }}
            className={`pb-4 px-4 font-bold text-sm uppercase tracking-widest transition-all flex items-center gap-2 border-b-2 ${activeTab === 'blogs' ? 'text-red-500 border-red-500' : 'text-slate-500 border-transparent hover:text-white'}`}
          >
            <FileText className="w-4 h-4" /> Blog Management
          </button>
          <button 
            onClick={() => { setActiveTab('clients'); setIsEditing(false); }}
            className={`pb-4 px-4 font-bold text-sm uppercase tracking-widest transition-all flex items-center gap-2 border-b-2 ${activeTab === 'clients' ? 'text-red-500 border-red-500' : 'text-slate-500 border-transparent hover:text-white'}`}
          >
            <Users className="w-4 h-4" /> Client Management
          </button>
        </div>

        {/* Content Area */}
        {activeTab === 'blogs' && (
          <>
            {!isEditing && (
               <div className="flex justify-end mb-8">
                 <button 
                   onClick={handleCreateNew}
                   className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-red-900/20 active:scale-95"
                 >
                   <Plus className="w-5 h-5" /> Write New Post
                 </button>
               </div>
            )}

            {isEditing ? (
              <div className="glass p-10 rounded-[2.5rem] border border-neutral-900 max-w-4xl mx-auto animate-fade-in">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold text-white">{currentBlog.id ? 'Edit Post' : 'New Post'}</h2>
                  <button onClick={() => !isSubmitting && setIsEditing(false)} className="text-slate-500 hover:text-white disabled:opacity-50"><X className="w-6 h-6" /></button>
                </div>
                
                {/* AI Generator */}
                <div className="mb-8 p-6 bg-neutral-900/50 rounded-2xl border border-red-900/30">
                  <div className="flex items-center gap-2 mb-4 text-red-500 font-bold">
                    <Sparkles className="w-5 h-5" /> <h3>AI Content Generator</h3>
                  </div>
                  <div className="flex gap-4">
                    <input 
                      type="text" 
                      placeholder="Topic (e.g., 'Latest SEO Trends')" 
                      className="flex-grow bg-black border border-neutral-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none"
                      value={aiTopic}
                      onChange={(e) => setAiTopic(e.target.value)}
                      disabled={isGenerating || isSubmitting}
                    />
                    <button 
                      onClick={handleAiGenerate}
                      disabled={!aiTopic || isGenerating || isSubmitting}
                      className="bg-white text-black hover:bg-slate-200 px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all disabled:opacity-50"
                    >
                      {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                      {isGenerating ? 'Thinking...' : 'Auto-Fill'}
                    </button>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* ... Inputs ... */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-slate-400 text-sm font-medium">Post Title</label>
                      <input required disabled={isSubmitting} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none" value={currentBlog.title} onChange={e => setCurrentBlog({...currentBlog, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-slate-400 text-sm font-medium">Category</label>
                      <select disabled={isSubmitting} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none" value={currentBlog.category} onChange={e => setCurrentBlog({...currentBlog, category: e.target.value})}>
                        <option>Design</option><option>Marketing</option><option>SEO</option><option>Business</option><option>Tech</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-slate-400 text-sm font-medium">Image URL</label>
                    <input disabled={isSubmitting} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none" value={currentBlog.imageUrl} onChange={e => setCurrentBlog({...currentBlog, imageUrl: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-slate-400 text-sm font-medium">Excerpt</label>
                    <textarea disabled={isSubmitting} rows={2} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none" value={currentBlog.excerpt} onChange={e => setCurrentBlog({...currentBlog, excerpt: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-slate-400 text-sm font-medium">Full Content</label>
                    <textarea required disabled={isSubmitting} rows={10} className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none font-mono text-sm" value={currentBlog.content} onChange={e => setCurrentBlog({...currentBlog, content: e.target.value})} />
                  </div>
                  {currentBlog.sources && currentBlog.sources.length > 0 && (
                    <div className="text-slate-400 text-xs bg-neutral-950 p-4 rounded-xl border border-neutral-800">
                      <strong>Sources found:</strong> {currentBlog.sources.join(', ')}
                    </div>
                  )}
                  <button type="submit" disabled={isSubmitting} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-red-900/30 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70">
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />} <span>Save Blog Post</span>
                  </button>
                </form>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 animate-fade-in-up">
                {blogs.length === 0 ? (
                  <div className="text-center py-20 glass rounded-[2.5rem] border border-neutral-900"><p className="text-slate-500">No blog posts yet.</p></div>
                ) : (
                  blogs.map((blog) => (
                    <div key={blog.id} className="glass p-6 rounded-3xl border border-neutral-900 flex flex-col md:flex-row items-center gap-6 group hover:border-red-600/30 transition-all">
                      <div className="w-full md:w-32 h-24 rounded-2xl overflow-hidden bg-neutral-900">
                        <img src={blog.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] uppercase font-bold text-red-500 border border-red-500/30 px-2 rounded-full">{blog.category}</span>
                          <span className="text-slate-500 text-xs">{blog.date}</span>
                        </div>
                        <h3 className="text-white font-bold text-lg group-hover:text-red-500 transition-colors">{blog.title}</h3>
                      </div>
                      <div className="flex gap-2">
                        <Link to={`/blog/${blog.id}`} className="p-3 bg-neutral-900 rounded-xl text-slate-400 hover:text-white hover:bg-neutral-800 transition-all"><Eye className="w-5 h-5" /></Link>
                        <button onClick={() => handleEdit(blog)} disabled={isSubmitting} className="p-3 bg-neutral-900 rounded-xl text-blue-400 hover:text-white hover:bg-blue-600 transition-all disabled:opacity-50"><Edit3 className="w-5 h-5" /></button>
                        <button onClick={() => handleDelete(blog.id)} disabled={isSubmitting} className="p-3 bg-neutral-900 rounded-xl text-red-500 hover:text-white hover:bg-red-600 transition-all disabled:opacity-50">{isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </>
        )}

        {/* Client Management Tab */}
        {activeTab === 'clients' && (
           <div className="grid grid-cols-1 gap-6 animate-fade-in">
             <div className="glass p-8 rounded-[2rem] border border-neutral-900 mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Registered Clients</h2>
                  <p className="text-slate-400 text-sm">Manage client accounts and access.</p>
                </div>
                <div className="bg-red-600/10 text-red-500 px-4 py-2 rounded-xl border border-red-600/20 font-bold">
                  Total: {clients.length}
                </div>
             </div>

             {clients.length === 0 ? (
               <div className="text-center py-20 glass rounded-[2.5rem] border border-neutral-900">
                 <Users className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                 <p className="text-slate-500">No clients have registered yet.</p>
               </div>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {clients.map((client) => (
                   <div key={client.id} className="glass p-8 rounded-3xl border border-neutral-900 hover:border-red-600/30 transition-all group relative">
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neutral-800 to-black border border-neutral-700 flex items-center justify-center text-white font-bold text-lg">
                          {client.name.charAt(0)}
                        </div>
                        <button 
                          onClick={() => handleDeleteClient(client.id)}
                          disabled={isSubmitting}
                          className="text-slate-600 hover:text-red-500 transition-colors p-2 hover:bg-red-600/10 rounded-lg"
                          title="Delete Client"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Full Name</p>
                          <h3 className="text-white font-bold text-lg">{client.name}</h3>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                            <Building2 className="w-3 h-3" /> Business
                          </p>
                          <p className="text-slate-300">{client.businessName || 'N/A'}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                            <Mail className="w-3 h-3" /> Email
                          </p>
                          <p className="text-slate-300 truncate">{client.email}</p>
                        </div>
                      </div>

                      <div className="mt-6 pt-6 border-t border-neutral-800 flex justify-between items-center">
                        <span className="text-xs text-green-500 bg-green-500/10 px-2 py-1 rounded border border-green-500/20 font-bold">Active</span>
                        <Link to="/dashboard" className="text-xs text-slate-500 hover:text-white flex items-center gap-1 transition-colors">
                           <LayoutDashboard className="w-3 h-3" /> View Dashboard Preview
                        </Link>
                      </div>
                   </div>
                 ))}
               </div>
             )}
           </div>
        )}

      </div>
    </div>
  );
};

export default Admin;
