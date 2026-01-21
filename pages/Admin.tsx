import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Edit3, Save, X, Eye, Loader2 } from 'lucide-react';
import SEO from '../components/SEO';
import Loading from '../components/Loading';
import { BlogPost } from '../types';
import { INITIAL_BLOGS } from '../constants';

const Admin: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentBlog, setCurrentBlog] = useState<Partial<BlogPost>>({
    title: '',
    excerpt: '',
    content: '',
    category: 'Marketing',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    author: 'Akash Sankarasetty'
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = localStorage.getItem('mf_blogs');
      if (saved) {
        setBlogs(JSON.parse(saved));
      } else {
        setBlogs(INITIAL_BLOGS);
      }
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const saveToLocal = (updatedBlogs: BlogPost[]) => {
    setIsSubmitting(true);
    // Simulate server save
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
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    });
    setIsEditing(true);
  };

  const handleEdit = (blog: BlogPost) => {
    setCurrentBlog(blog);
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const updated = blogs.filter(b => b.id !== id);
      saveToLocal(updated);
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
        id: currentBlog.title.toLowerCase().replace(/\s+/g, '-'),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      updatedBlogs = [newBlog, ...blogs];
    }

    saveToLocal(updatedBlogs);
  };

  if (isLoading) return <Loading fullPage />;

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <SEO title="Admin | Blog Management" />
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-heading font-extrabold text-white">Admin <span className="text-red-500">Panel</span></h1>
            <p className="text-slate-400">Manage your digital insights and blog posts.</p>
          </div>
          {!isEditing && (
            <button 
              onClick={handleCreateNew}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-red-900/20 active:scale-95"
            >
              <Plus className="w-5 h-5" /> Write New Post
            </button>
          )}
        </div>

        {isEditing ? (
          <div className="glass p-10 rounded-[2.5rem] border border-neutral-900 max-w-4xl mx-auto animate-fade-in">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-white">{currentBlog.id ? 'Edit Post' : 'New Post'}</h2>
              <button 
                onClick={() => !isSubmitting && setIsEditing(false)} 
                className="text-slate-500 hover:text-white disabled:opacity-50"
                disabled={isSubmitting}
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-medium">Post Title</label>
                  <input 
                    required
                    disabled={isSubmitting}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none disabled:opacity-50"
                    value={currentBlog.title}
                    onChange={e => setCurrentBlog({...currentBlog, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-medium">Category</label>
                  <select 
                    disabled={isSubmitting}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none disabled:opacity-50"
                    value={currentBlog.category}
                    onChange={e => setCurrentBlog({...currentBlog, category: e.target.value})}
                  >
                    <option>Design</option>
                    <option>Marketing</option>
                    <option>SEO</option>
                    <option>Business</option>
                    <option>Tech</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-slate-400 text-sm font-medium">Image URL (Unsplash recommended)</label>
                <input 
                  disabled={isSubmitting}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none disabled:opacity-50"
                  value={currentBlog.imageUrl}
                  onChange={e => setCurrentBlog({...currentBlog, imageUrl: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-slate-400 text-sm font-medium">Excerpt (Short description)</label>
                <textarea 
                  disabled={isSubmitting}
                  rows={2}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none disabled:opacity-50"
                  value={currentBlog.excerpt}
                  onChange={e => setCurrentBlog({...currentBlog, excerpt: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-slate-400 text-sm font-medium">Full Content</label>
                <textarea 
                  required
                  disabled={isSubmitting}
                  rows={10}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none font-mono text-sm disabled:opacity-50"
                  value={currentBlog.content}
                  onChange={e => setCurrentBlog({...currentBlog, content: e.target.value})}
                />
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-red-900/30 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                <span>{isSubmitting ? 'Saving to Database...' : 'Save Blog Post'}</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 animate-fade-in-up">
            {blogs.length === 0 ? (
              <div className="text-center py-20 glass rounded-[2.5rem] border border-neutral-900">
                <p className="text-slate-500">No blog posts yet. Start writing your first insight!</p>
              </div>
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
                    <Link to={`/blog/${blog.id}`} className="p-3 bg-neutral-900 rounded-xl text-slate-400 hover:text-white hover:bg-neutral-800 transition-all">
                      <Eye className="w-5 h-5" />
                    </Link>
                    <button 
                      onClick={() => handleEdit(blog)}
                      disabled={isSubmitting}
                      className="p-3 bg-neutral-900 rounded-xl text-blue-400 hover:text-white hover:bg-blue-600 transition-all disabled:opacity-50"
                    >
                      <Edit3 className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleDelete(blog.id)}
                      disabled={isSubmitting}
                      className="p-3 bg-neutral-900 rounded-xl text-red-500 hover:text-white hover:bg-red-600 transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;