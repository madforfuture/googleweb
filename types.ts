
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  link?: string;
}

export interface Industry {
  name: string;
  description: string;
  icon: string;
}

export interface NavLink {
  name: string;
  path: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  imageUrl: string;
  author: string;
  sources?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  businessName?: string;
  password?: string; // Note: In a real production app, never store plain text passwords.
  role: 'admin' | 'client';
}
