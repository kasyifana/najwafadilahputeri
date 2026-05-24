import React from 'react';
import ImageWithFallback from './ImageWithFallback';
import { Calendar, MapPin, Award, ShieldCheck } from 'lucide-react';

export default function ExperienceCard({ exp }) {
  // Determine tailwind color classes dynamically based on category type
  const getColorClasses = () => {
    switch (exp.type) {
      case 'basket':
        return {
          glow: 'bg-amber-500',
          badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          iconColor: 'text-amber-400',
          hoverTitle: 'group-hover:text-amber-400'
        };
      case 'leadership':
        return {
          glow: 'bg-emerald-500',
          badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          iconColor: 'text-emerald-400',
          hoverTitle: 'group-hover:text-emerald-400'
        };
      case 'debate':
        return {
          glow: 'bg-indigo-500',
          badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
          iconColor: 'text-indigo-400',
          hoverTitle: 'group-hover:text-indigo-400'
        };
      case 'mc':
      default:
        return {
          glow: 'bg-fuchsia-500',
          badge: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20',
          iconColor: 'text-fuchsia-400',
          hoverTitle: 'group-hover:text-fuchsia-400'
        };
    }
  };

  const theme = getColorClasses();
  
  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col h-full border border-white/5 relative group transition-all duration-300 hover:scale-[1.01] hover:border-slate-700/60">
      {/* Dynamic Backglow glow according to theme */}
      <div className={`absolute -right-16 -bottom-16 w-40 h-40 rounded-full blur-3xl opacity-5 pointer-events-none transition-opacity duration-500 group-hover:opacity-10 ${theme.glow}`}></div>

      {/* Top Image: Aspect-video to keep it neat and compact */}
      <div className="w-full aspect-[16/10] overflow-hidden flex-shrink-0">
        <ImageWithFallback 
          src={exp.imagePath} 
          alt={exp.title} 
          type={exp.type} 
          className="w-full h-full object-cover" 
        />
      </div>

      {/* Content Area */}
      <div className="p-5 flex-grow flex flex-col justify-between z-10">
        <div>
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wide border ${theme.badge}`}>
              <Award className="w-3 h-3" />
              {exp.roleBadge}
            </span>
            
            <div className="flex items-center gap-1 text-[10px] text-slate-400 font-mono">
              <Calendar className="w-3 h-3" />
              {exp.period}
            </div>
          </div>

          {/* Title & Organization */}
          <h3 className={`text-base font-bold text-white transition-colors duration-300 leading-snug ${theme.hoverTitle}`}>
            {exp.title}
          </h3>
          
          <div className="flex items-center gap-1.5 mt-1 mb-4 text-xs text-slate-300 font-semibold flex-wrap">
            <span className="text-emerald-400 font-mono">@</span>
            {exp.organization}
            <span className="text-slate-500">•</span>
            <span className="flex items-center gap-0.5 text-slate-400 text-[10px] font-normal">
              <MapPin className="w-2.5 h-2.5 text-red-400/80" />
              {exp.location}
            </span>
          </div>

          {/* Description list (compact styling) */}
          <ul className="space-y-2 mb-5">
            {exp.points.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                <ShieldCheck className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${theme.iconColor}`} />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Takeaway / Skills Badges */}
        <div className="border-t border-slate-700/30 pt-4 mt-auto">
          <div className="flex flex-wrap gap-1">
            {exp.skills.map((skill, idx) => (
              <span 
                key={idx} 
                className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700/50 text-slate-300 font-medium hover:border-slate-500 hover:text-white transition-all duration-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
