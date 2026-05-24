import React, { useState } from 'react';
import { Mic, Sparkles, Trophy, Award } from 'lucide-react';

// Custom high-fidelity Basketball SVG component
function BasketballIcon({ className = "" }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M6.2 6.2c2.4 2.4 2.4 6.4 0 8.8" />
      <path d="M17.8 6.2c-2.4 2.4-2.4 6.4 0 8.8" />
      <path d="M2 12h20" />
      <path d="M12 2v20" />
    </svg>
  );
}

export default function ImageWithFallback({ src, alt, type, className = "" }) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Dynamic theme configurations based on fallback type
  const getThemeConfig = () => {
    switch (type) {
      case 'basket':
        return {
          gradient: 'from-amber-600/10 via-orange-600/5 to-slate-900/40 hover:border-amber-500/30',
          glow: 'bg-amber-500/10',
          ring: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
          icon: <BasketballIcon className="w-8 h-8 animate-pulse-slow" />,
          category: 'Athletics & Team Strategy',
          heading: 'Ekstrakurikuler Basket',
          desc: 'Athletic teamwork, strategic coordination, and operational resilience.'
        };
      case 'leadership':
        return {
          gradient: 'from-emerald-600/10 via-teal-600/5 to-slate-900/40 hover:border-emerald-500/30',
          glow: 'bg-emerald-500/10',
          ring: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
          icon: <Trophy className="w-8 h-8 animate-pulse-slow" />,
          category: 'Executive Management',
          heading: 'Organizing Committee Leadership',
          desc: 'Formulating event concepts, managing budgets, and directing committee divisions.'
        };
      case 'debate':
        return {
          gradient: 'from-indigo-600/10 via-purple-600/5 to-slate-900/40 hover:border-indigo-500/30',
          glow: 'bg-indigo-500/10',
          ring: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
          icon: <Mic className="w-8 h-8 animate-pulse-slow" />,
          category: 'Public Speaking & Debate',
          heading: 'Echo Smansa Debate Club',
          desc: 'Structured logical disputes, critical analysis, and fast persuasion.'
        };
      case 'mc':
      default:
        return {
          gradient: 'from-fuchsia-600/10 via-pink-600/5 to-slate-900/40 hover:border-fuchsia-500/30',
          glow: 'bg-fuchsia-500/10',
          ring: 'bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-400',
          icon: <Award className="w-8 h-8 animate-pulse-slow" />,
          category: 'Moderator & Event Hosting',
          heading: 'Master of Ceremonies',
          desc: 'Hosting institutional symposia, steering engagement, and timing transitions.'
        };
    }
  };

  const config = getThemeConfig();

  if (hasError || !src) {
    return (
      <div className={`relative w-full h-full min-h-[220px] rounded-2xl overflow-hidden flex flex-col items-center justify-center glass-card border border-white/5 p-6 group transition-all duration-500 ${config.gradient}`}>
        {/* Glow Effects */}
        <div className={`absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700 blur-2xl ${config.glow}`}></div>
        
        {/* Animated Icon Ring */}
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 relative transition-transform duration-500 group-hover:scale-110 ${config.ring}`}>
          {config.icon}
          <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-emerald-400 animate-bounce-slow" />
        </div>

        {/* Placeholder details */}
        <div className="text-center z-10">
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
            {config.category}
          </span>
          <h4 className="text-sm font-semibold text-white/90 mt-1 font-sans">
            {alt}
          </h4>
          <p className="text-xs text-slate-400 mt-2 max-w-[240px] leading-relaxed mx-auto">
            {config.desc}
          </p>
        </div>

        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none opacity-30"></div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[220px] rounded-2xl overflow-hidden glass-card group">
      {isLoading && (
        <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        onError={() => setHasError(true)}
        onLoad={() => setIsLoading(false)}
        className={`w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-105 ${className}`}
      />
      {/* Glossy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
    </div>
  );
}
