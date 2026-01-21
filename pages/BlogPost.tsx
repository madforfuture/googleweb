import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react';
import SEO from '../components/SEO';
import Loading from '../components/Loading';
import { BlogPost as IBlogPost } from '../types';

const BlogPost: React.FC = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState<IBlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = localStorage.getItem('mf_blogs');
      if (saved) {
        const allBlogs: IBlogPost[] = JSON.parse(saved);
        const found = allBlogs.find(b => b.id === id);
        setBlog(found || null);
      }
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [id]);

  if (isLoading) return <Loading fullPage />;

  if (!blog) {
    return (
      <div className="pt-40 pb-20 text-center bg-black min-h-screen">
        <h2 className="text-white text-2xl font-bold">Post not found</h2>
        <Link to="/blog" className="text-red-500 mt-4 inline-block underline hover:text-red-400">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen animate-fade-in">
      <SEO 
        title={`${blog.title} | Mad for Future`} 
        description={blog.excerpt}
        keywords={`${blog.category}, digital marketing, ${blog.title.split(' ').join(', ')}`}
      />
      <div className="container mx-auto px-6 max-w-4xl">
        <Link to="/blog" className="inline-flex items-center text-slate-500 hover:text-red-500 transition-colors mb-10 font-bold group">
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Insights
        </Link>

        <article>
          <div className="mb-8">
            <span className="bg-red-600/20 text-red-500 text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest border border-red-600/30 mb-6 inline-block">
              {blog.category}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white mb-8 leading-tight">
              {blog.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-slate-400 border-y border-neutral-900 py-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
                  {blog.author.charAt(0)}
                </div>
                <span className="font-bold text-white">{blog.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-red-500" />
                <span>{blog.date}</span>
              </div>
              <button 
                onClick={() => navigator.clipboard.writeText(window.location.href)}
                className="ml-auto p-2 bg-neutral-900 rounded-full text-slate-500 hover:text-red-500 hover:bg-neutral-800 transition-all group"
                title="Copy Link"
              >
                <Share2 className="w-5 h-5 group-hover:scale-110" />
              </button>
            </div>
          </div>

          <div className="rounded-[3rem] overflow-hidden mb-12 border border-neutral-900 shadow-2xl h-[500px]">
            <img src={blog.imageUrl} alt={blog.title} className="w-full h-full object-cover" />
          </div>

          <div className="prose prose-invert prose-red max-w-none">
            <div className="text-slate-300 text-xl leading-relaxed whitespace-pre-wrap font-light italic mb-10">
              {blog.excerpt}
            </div>
            <div className="text-slate-400 text-lg leading-relaxed whitespace-pre-wrap">
              {blog.content}
            </div>
          </div>
        </article>

        <div className="mt-20 p-10 glass rounded-[3rem] border border-red-600/20 text-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-full bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          <h3 className="text-2xl font-bold text-white mb-4">Want more insights like this?</h3>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">Get high-performance digital strategies delivered to your inbox every week.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <input type="email" placeholder="Your email address" className="bg-neutral-900 border border-neutral-800 rounded-full px-6 py-3 text-white focus:ring-2 focus:ring-red-600 outline-none w-full sm:w-80 shadow-inner" />
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3 rounded-full transition-all shadow-lg active:scale-95">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;