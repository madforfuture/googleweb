
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Share2, Globe, ExternalLink, Linkedin, Twitter, MessageCircle, Check } from 'lucide-react';
import SEO from '../components/SEO';
import Loading from '../components/Loading';
import { BlogPost as IBlogPost } from '../types';
import { INITIAL_BLOGS } from '../constants';

const BlogPost: React.FC = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState<IBlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Try to get blogs from local storage
      const saved = localStorage.getItem('mf_blogs');
      let allBlogs: IBlogPost[] = [];

      if (saved) {
        try {
          allBlogs = JSON.parse(saved);
        } catch (e) {
          console.error("Error parsing blogs", e);
          allBlogs = INITIAL_BLOGS;
        }
      } else {
        // Fallback to initial constants if nothing in storage
        allBlogs = INITIAL_BLOGS;
      }

      const found = allBlogs.find(b => b.id === id);
      setBlog(found || null);
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [id]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) return <Loading fullPage />;

  if (!blog) {
    return (
      <div className="pt-40 pb-20 text-center bg-black min-h-screen">
        <h2 className="text-white text-2xl font-bold">Post not found</h2>
        <p className="text-slate-400 mt-2">The article you are looking for does not exist or has been removed.</p>
        <Link to="/blog" className="text-red-500 mt-6 inline-flex items-center gap-2 font-bold hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  const shareUrl = window.location.href;
  const shareText = `Read this article by Mad for Future: ${blog.title}`;

  // Reusable Social Buttons Component
  const SocialButtons = () => (
    <>
      <a 
        href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2.5 bg-neutral-900 rounded-full text-green-500 hover:bg-green-600 hover:text-white transition-all border border-neutral-800 group"
        title="Share on WhatsApp"
      >
        <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
      </a>

      <a 
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2.5 bg-neutral-900 rounded-full text-blue-500 hover:bg-blue-600 hover:text-white transition-all border border-neutral-800 group"
        title="Share on LinkedIn"
      >
        <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform" />
      </a>

      <a 
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2.5 bg-neutral-900 rounded-full text-sky-400 hover:bg-sky-500 hover:text-white transition-all border border-neutral-800 group"
        title="Share on Twitter"
      >
        <Twitter className="w-4 h-4 group-hover:scale-110 transition-transform" />
      </a>

      <button 
        onClick={handleCopyLink}
        className="p-2.5 bg-neutral-900 rounded-full text-slate-500 hover:bg-red-600 hover:text-white transition-all border border-neutral-800 relative group"
        title="Copy Link"
      >
        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform" />}
        {copied && (
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap z-50 animate-fade-in">Copied!</span>
        )}
      </button>
    </>
  );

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
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-slate-400 border-y border-neutral-900 py-6">
              <div className="flex items-center gap-6">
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
              </div>

              {/* Share Options - Top */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-widest mr-2 hidden md:block">Share:</span>
                <SocialButtons />
              </div>
            </div>
          </div>

          <div className="rounded-[3rem] overflow-hidden mb-12 border border-neutral-900 shadow-2xl h-[300px] md:h-[500px]">
            <img src={blog.imageUrl} alt={blog.title} className="w-full h-full object-cover" />
          </div>

          <div className="prose prose-invert prose-red max-w-none">
            <div className="text-slate-300 text-xl leading-relaxed whitespace-pre-wrap font-light italic mb-10 pl-6 border-l-4 border-red-600">
              {blog.excerpt}
            </div>
            <div className="text-slate-400 text-lg leading-relaxed whitespace-pre-wrap">
              {blog.content}
            </div>
          </div>

          {/* Share Options - Bottom */}
          <div className="mt-12 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-6">
             <h4 className="text-white font-bold text-lg">Did you find this insight helpful?</h4>
             <div className="flex items-center gap-3">
                 <span className="text-slate-500 text-sm mr-2 font-medium">Share this post:</span>
                 <SocialButtons />
             </div>
          </div>
        </article>

        {/* Sources Section */}
        {blog.sources && blog.sources.length > 0 && (
          <div className="mt-8 pt-8 border-t border-neutral-900">
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4 text-red-500" />
              Sources & References
            </h4>
            <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-900">
              <ul className="space-y-3">
                {blog.sources.map((source, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-slate-500 overflow-hidden">
                    <ExternalLink className="w-4 h-4 shrink-0 mt-0.5 text-slate-600" />
                    <a 
                      href={source} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:text-red-500 transition-colors truncate w-full"
                    >
                      {source}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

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
