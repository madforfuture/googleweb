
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
    id: 'ai-seo-revolution-2025',
    title: 'Surviving the AI Search Era: SEO Strategies for 2025',
    excerpt: 'Google\'s Search Generative Experience (SGE) is changing how we find information. Here is how to adapt your content strategy to stay visible.',
    content: `The world of SEO is undergoing its most significant shift in a decade. With the rollout of Google's Search Generative Experience (SGE) and AI Overviews, the traditional "10 blue links" are being pushed further down the page.

For businesses, this means the goal post has moved. It's no longer just about ranking for keywords; it's about being the referenced authority in the AI's answer.

1. Focus on "Information Gain"
AI can summarize existing content, but it cannot create new experiences. To rank in 2025, your content must offer unique data, personal anecdotes, or expert perspectives that an LLM cannot hallucinate.

2. The Rise of Zero-Click Searches
Users are getting their answers directly on the search page. Your strategy needs to shift from pure traffic volume to brand visibility. Optimize for "featured snippets" on steroids.

3. Authority is King (E-E-A-T)
Experience, Expertise, Authoritativeness, and Trustworthiness (E-E-A-T) are more critical than ever. Ensure your content is authored by real experts with verifiable credentials.

At Mad for Future, we are helping clients transition their SEO strategies to be AI-proof, focusing on high-value, expert-led content that machines can cite but not replace.`,
    category: 'SEO',
    date: 'Feb 15, 2025',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000',
    author: 'Akash Sankarasetty',
    sources: ['Google Search Central', 'Search Engine Land']
  },
  {
    id: 'web-design-trends-2025',
    title: 'Web Design Trends 2025: Immersive, Fast, and Human',
    excerpt: 'Bento grids, dark mode defaults, and the end of "corporate memphis". Discover the design trends defining the year.',
    content: `As we move through 2025, web design is shedding the sterile, flat corporate look of the early 2020s in favor of richness, depth, and personality.

Here are the top trends we are implementing at Mad for Future:

1. Bento Grids
Inspired by Apple's promotional materials and dashboard UI, Bento grids allow us to organize complex content into bite-sized, mobile-friendly rectangular boxes. It's structured, yet playful.

2. Dark Mode as Default
Dark mode is no longer a toggle; for many premium brands, it's the default. It saves battery, reduces eye strain, and conveys a sense of luxury and modernity—perfect for our high-end export and real estate clients.

3. Micro-Interactions
Static pages are boring. In 2025, buttons glow when you hover, cards tilt, and backgrounds shift subtly. These micro-interactions signal to the user that the site is "alive" and responsive to their presence.

4. Performance is Aesthetic
No matter how good a site looks, if it doesn't load in under 2 seconds, it's ugly to Google. We are using Next.js and advanced caching to ensure rich visuals don't compromise Core Web Vitals.`,
    category: 'Design',
    date: 'Jan 28, 2025',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1000',
    author: 'Akash Sankarasetty'
  },
  {
    id: 'export-business-digital-growth',
    title: 'From Local to Global: Digital Strategy for Indian Exporters',
    excerpt: 'Stop relying solely on B2B marketplaces. Build your own digital asset to attract high-ticket international buyers.',
    content: `For decades, Indian granite, marble, and textile exporters have relied heavily on platforms like Alibaba or Indiamart. While useful, these platforms commoditize your product—you are just one of a thousand listings competing on price.

To truly scale in 2025, you need your own digital territory.

The "Brand-First" Export Strategy:
1. High-Performance Website: Your website is your 24/7 global sales rep. If it looks outdated, international buyers assume your infrastructure is too.
2. LinkedIn B2B Lead Gen: Your buyers (architects, procurement managers) are on LinkedIn, not Instagram. We use targeted outreach to connect directly with decision-makers in the USA and UAE.
3. SEO for Intent: rank for specific terms like "Black Galaxy Granite Supplier India" rather than generic terms. The volume is lower, but the intent is transactional.

At Mad for Future, we specialize in taking local manufacturing giants and giving them a Silicon Valley-grade digital presence.`,
    category: 'Business',
    date: 'Jan 10, 2025',
    imageUrl: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1000',
    author: 'Akash Sankarasetty'
  },
  {
    id: 'video-marketing-dominance',
    title: 'Why Short-Form Video is Non-Negotiable for B2B',
    excerpt: 'Think Reels and Shorts are just for dancing? Think again. B2B decision makers are consuming video content at record rates.',
    content: `The attention span economy has changed B2B marketing. Decision-makers don't have time to read 30-page whitepapers anymore. They want the insight in 60 seconds or less.

Why Video Works for Boring Industries:
Even if you sell logistics services or industrial machinery, video allows you to demonstrate capability. A 30-second timelapse of a warehouse operation builds more trust than a stock photo ever could.

The "Faceless" Brand is Dead:
People buy from people. Founders and CEOs need to step in front of the camera. Founder-led content on LinkedIn and YouTube Shorts is seeing 10x the engagement of corporate logo posts.

Our Strategy:
We are helping clients repurpose their long-form expertise into "snackable" video clips that drive traffic back to their main site. It's not about going viral; it's about being visible.`,
    category: 'Marketing',
    date: 'Dec 05, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=1000',
    author: 'Akash Sankarasetty'
  },
  {
    id: 'whatsapp-automation-sales',
    title: 'Automating Sales: The Power of WhatsApp Business API',
    excerpt: 'Stop losing leads to slow response times. How to use WhatsApp automation to nurture leads while you sleep.',
    content: `In India and emerging markets, WhatsApp is the internet. If your business isn't automatable on WhatsApp, you are leaking leads.

The Problem with Manual Replies:
A lead contacts you at 10 PM. You reply at 10 AM the next day. By then, they have already contacted 3 competitors.

The Solution: WhatsApp Business API
1. Instant Gratification: Send a brochure, pricing list, or booking link instantly upon inquiry.
2. Nurture Sequences: Did a customer ask for a quote but didn't buy? Automate a follow-up message 24 hours later asking if they have questions.
3. Segmentation: Tag users as "Cold", "Warm", or "Hot" and broadcast relevant offers to them without getting blocked.

We integrate CRM systems directly with WhatsApp, ensuring that no lead is left behind.`,
    category: 'Automation',
    date: 'Nov 22, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=1000',
    author: 'Akash Sankarasetty'
  },
  {
    id: 'google-ads-vs-meta-ads-2025',
    title: 'Google Ads vs. Meta Ads: Where to Spend in 2025?',
    excerpt: 'The eternal debate. We break down the ROI of intent-based search vs. interest-based discovery for modern businesses.',
    content: `Budget allocation is the hardest part of digital marketing. Should you pay for clicks on Google or impressions on Facebook/Instagram?

The 2025 Rule of Thumb:

Google Ads = "I need it now" (Demand Capture)
Use Google Ads if you sell an emergency service (Plumbing, Healthcare) or a specific product people search for (Granite Slabs, CRM Software). The CPC (Cost Per Click) is higher, but the conversion rate is usually better because the intent is high.

Meta Ads = "I didn't know I needed it" (Demand Generation)
Use Meta (FB/IG) for lifestyle products, real estate, or innovative tech. People aren't searching for "luxury apartments" every day, but if they see a beautiful video walkthrough, they might click.

The Hybrid Approach:
The best campaigns use Meta to build awareness and Google to capture the brand search. If you aren't running both, you are leaving money on the table.`,
    category: 'PPC',
    date: 'Nov 15, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1000',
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
