
import React from 'react';
import { 
  Code, 
  Megaphone, 
  Search, 
  Palette, 
  MessageSquare, 
  Rocket, 
  Globe, 
  BarChart3, 
  Building2, 
  Stethoscope, 
  GraduationCap, 
  Briefcase 
} from 'lucide-react';
import { Service, Project, Industry, NavLink, BlogPost } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Industries', path: '/industries' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'future-of-web-design-2025',
    title: 'The Future of Web Design in 2025',
    excerpt: 'Discover the trends that will dominate the digital landscape next year, from AI integration to immersive 3D experiences.',
    content: 'Web design is evolving faster than ever. In 2025, we expect to see a massive shift towards AI-driven personalization and immersive interfaces. Companies that adapt early will lead the market...',
    category: 'Design',
    date: 'Oct 24, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800',
    author: 'Akash Sankarasetty'
  },
  {
    id: 'seo-for-exporters',
    title: 'SEO Strategies for Global Exporters',
    excerpt: 'How Granite and Marble exporters can dominate international search results and find high-ticket buyers.',
    content: 'For exporters, SEO isn\'t just about traffic—it\'s about the right traffic. Targeting specific geographic regions and industrial keywords is key to finding B2B buyers in the global market...',
    category: 'SEO',
    date: 'Oct 20, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    author: 'Akash Sankarasetty'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Design & Development',
    description: 'High-performance, modern websites that convert visitors into loyal customers.',
    icon: 'Code',
    features: ['Business Websites', 'Portfolio Websites', 'E-commerce Solutions', 'High-speed Landing Pages', 'Responsive Redesign'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Scalable ad campaigns designed to maximize ROI and business growth.',
    icon: 'Megaphone',
    features: ['Google Ads (PPC)', 'Meta (FB & IG) Ads', 'Social Media Management', 'Lead Generation', 'Conversion Optimization'],
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    description: 'Dominate search rankings and drive consistent organic traffic to your brand.',
    icon: 'Search',
    features: ['On-page & Off-page SEO', 'Local Business SEO', 'Keyword Strategy', 'Technical SEO Audits', 'Monthly Progress Reporting'],
  },
  {
    id: 'branding',
    title: 'Branding & Design',
    description: 'Visual identities that tell your story and resonate with your target audience.',
    icon: 'Palette',
    features: ['Logo & Brand Identity', 'Social Media Creatives', 'Marketing Posters', 'Brochure Design', 'UX/UI Consulting'],
  },
  {
    id: 'automation',
    title: 'WhatsApp & Automation',
    description: 'Streamline your sales funnel with intelligent conversational marketing.',
    icon: 'MessageSquare',
    features: ['WhatsApp Business Setup', 'Lead Automation', 'Auto-reply Bots', 'Customer Retention', 'CRM Integration'],
  }
];

export const INDUSTRIES: Industry[] = [
  {
    name: 'Granite & Marble Exporters',
    description: 'Digital presence strategies tailored for the global export market.',
    icon: 'Globe',
  },
  {
    name: 'Hospitals & Clinics',
    description: 'Patient-centric websites and appointment booking systems.',
    icon: 'Stethoscope',
  },
  {
    name: 'Real Estate & Builders',
    description: 'Landing pages and lead gen for high-ticket property sales.',
    icon: 'Building2',
  },
  {
    name: 'Educational Institutes',
    description: 'Student enrollment campaigns and interactive learning portals.',
    icon: 'GraduationCap',
  },
  {
    name: 'Small & Medium Businesses',
    description: 'Cost-effective growth strategies for local market dominance.',
    icon: 'Briefcase',
  },
  {
    name: 'Startups',
    description: 'Rapid scaling and brand building for new-age entrepreneurs.',
    icon: 'Rocket',
  }
];

export const PORTFOLIO: Project[] = [
  {
    id: 'hs-global',
    title: 'HS Global Export',
    category: 'Branding & Web Development',
    description: 'Complete digital transformation for a premier Granite & Marble exporter.',
    imageUrl: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'elite-realty',
    title: 'Elite Builders',
    category: 'Lead Generation',
    description: 'Targeted Meta Ads campaign resulting in 300+ qualified real estate leads.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'tech-clinic',
    title: 'HealWell Hospital',
    category: 'Website Redesign',
    description: 'Modern, mobile-first patient portal with integrated scheduling.',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200',
  }
];

export const getIcon = (name: string, className?: string) => {
  const icons: any = {
    Code: <Code className={className} />,
    Megaphone: <Megaphone className={className} />,
    Search: <Search className={className} />,
    Palette: <Palette className={className} />,
    MessageSquare: <MessageSquare className={className} />,
    Rocket: <Rocket className={className} />,
    Globe: <Globe className={className} />,
    Building2: <Building2 className={className} />,
    Stethoscope: <Stethoscope className={className} />,
    GraduationCap: <GraduationCap className={className} />,
    Briefcase: <Briefcase className={className} />,
    BarChart3: <BarChart3 className={className} />,
  };
  return icons[name] || <Globe className={className} />;
};
