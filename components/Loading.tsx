import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingProps {
  fullPage?: boolean;
  size?: number;
  className?: string;
}

const Loading: React.FC<LoadingProps> = ({ fullPage = false, size = 32, className = "" }) => {
  const content = (
    <div className={`flex flex-col items-center justify-center space-y-4 ${className}`}>
      <div className="relative">
        <Loader2 
          className="text-red-600 animate-spin" 
          size={size} 
        />
        <div 
          className="absolute inset-0 bg-red-600 blur-lg opacity-20 animate-pulse" 
          style={{ width: size, height: size }}
        ></div>
      </div>
      {fullPage && <p className="text-slate-400 text-sm font-medium tracking-widest uppercase animate-pulse">Loading Future...</p>}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
};

export default Loading;