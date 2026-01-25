
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import Loading from '../components/Loading';
import { BlogPost } from '../types';
import { INITIAL_BLOGS } from '../constants';

const Blog: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate a network delay for a premium feel
    const timer = setTimeout(() => {
      const saved = localStorage.getItem('mf_blogs');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setBlogs(parsed);
          } else {
            setBlogs(INITIAL_BLOGS);
          }
        } catch (e) {
          console.error("Failed to parse blogs, reverting to default.", e);
          setBlogs(INITIAL_BLOGS);
        }
      } else {
        setBlogs(INITIAL_BLOGS);
        localStorage.setItem('mf_blogs', JSON.stringify(INITIAL_BLOGS));
      }
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <Loading fullPage />;

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <SEO 
        title="Blog | Mad for Future - Digital Insights" 
        description="Stay updated with the latest trends in web development, SEO, and digital marketing. Insights from Akash Sankarasetty."
        keywords="web design blog, marketing tips, SEO trends 2025, Mad for Future blog"
      />
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6">Digital <span className="text-red-500">Insights</span></h1>
          <p className="text-xl text-slate-400">Deep dives into marketing, design, and business growth strategies.</p>
        </div>

        {blogs.length === 0 ? (
          <div className="text-center py-20 border border-neutral-900 rounded-3xl bg-neutral-950">
             <p className="text-slate-500 text-lg">No insights available at the moment. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogs.map((blog, idx) => (
              <Link 
                to={`/blog/${blog.id}`} 
                key={blog.id} 
                className="group glass rounded-3xl border border-neutral-900 overflow-hidden hover:border-red-600/50 transition-all flex flex-col animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={blog.imageUrl} 
                    alt={blog.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                  />
                  <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                    {blog.category}
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center gap-4 text-slate-500 text-xs mb-4">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-red-500" /> {blog.date}</span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3 text-red-500" /> {blog.author}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-red-500 transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-6 line-clamp-3 flex-grow">
                    {blog.excerpt}
                  </p>
                  <div className="flex items-center text-red-500 font-bold text-sm group-hover:translate-x-1 transition-transform">
                    Read More <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
