import React from 'react';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  scale?: number;
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "", showTagline = false, scale = 1, light = true }) => {
  const textColor = light ? "text-white" : "text-black";
  const lineColor = light ? "bg-white" : "bg-black";
  
  return (
    <div className={`flex items-center group transition-all duration-300 ${className}`} style={{ transform: `scale(${scale})`, transformOrigin: 'left center' }}>
      {/* Vertical Bar */}
      <div className={`w-[2.5px] h-14 ${lineColor} rounded-full mr-3 opacity-90 group-hover:bg-red-600 transition-colors duration-500`} />
      
      <div className="flex flex-col leading-[1.1] font-heading font-extrabold tracking-tight">
        <div className="text-xl uppercase">
          <span className="text-red-600">M</span><span className={textColor}>AD</span>
        </div>
        <div className="text-xl uppercase">
          <span className="text-red-600">F</span><span className={textColor}>OR</span>
        </div>
        <div className="text-xl uppercase">
          <span className="text-red-600">F</span><span className={textColor}>UTURE</span>
        </div>
        {showTagline && (
          <div className="text-[7px] mt-1.5 text-slate-500 tracking-[0.3em] font-bold uppercase opacity-80 group-hover:text-red-500/50 transition-colors">
            ESTD 2025
          </div>
        )}
      </div>
    </div>
  );
};

export default Logo;