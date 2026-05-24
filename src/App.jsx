import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Brain,
  Copy,
  Check
} from 'lucide-react';
import ExperienceCard from './components/ExperienceCard';

// Custom high-fidelity LinkedIn SVG component matching standard feather specs
function LinkedInIcon({ className = "" }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// Portfolio Hardcoded Data in Professional English
const PERSONAL_INFO = {
  name: "Najwa Fadilah Puteri",
  title: "Development Economics Student & Student Leader",
  bio: "A motivated Development Economics freshman at Universitas Negeri Semarang (alumni of SMAN 1 Sampit). Driven by a deep interest in public policy, sustainable development, and technical workflows. Has a strong analytical foundation for systematic planning, critical thinking, and structured problem-solving.",
  contacts: {
    phone: "+62821-5727-8565",
    email: "najwa.fadilah.putri@gmail.com",
    linkedin: "https://www.linkedin.com/in/najwa-fadilah-puteri-21966b378",
    location: "Kotawaringin Timur, Central Kalimantan, Indonesia"
  }
};

const EDUCATION = [
  {
    institution: "SMAN 1 Sampit",
    degree: "High School Diploma",
    period: "Jul 2022 - May 2025",
    status: "Alumni",
    details: "Actively led student council activities, served as the varsity basketball captain, and represented SMAN 1 Sampit in regional English parliamentary debate tournaments."
  },
  {
    institution: "Universitas Negeri Semarang",
    degree: "B.Sc. in Development Economics",
    period: "Aug 2025 - Present",
    status: "Freshman Student (Active)",
    details: "Focusing on Macro/Microeconomics, Fiscal & Monetary Policies, Regional Planning, Quantitative Analytics, and Public Policy studies to support national sustainable development goals."
  }
];

const EXPERIENCES = [
  {
    id: "basket",
    type: "basket",
    title: "Team Captain",
    organization: "SMAN 1 Sampit Basketball Extracurricular",
    roleBadge: "Athletic Captain",
    period: "Jul 2022 - Jul 2024",
    location: "Sampit, Central Kalimantan",
    imagePath: "/assets/experience/basket/image.png",
    points: [
      "Led the varsity basketball squad through rigorous practice sessions and competitive tournaments, building deep team trust.",
      "Acted as the main operational bridge between the coaching board and players to coordinate offensive/defensive gameplans.",
      "Maintained team morale and momentum during high-pressure matches and formulated real-time court strategy changes."
    ],
    skills: ["Strategic Planning", "Team Leadership", "Crisis Management", "Conflict Resolution", "Collaboration"]
  },
  {
    id: "debate",
    type: "debate",
    title: "Active Member",
    organization: "Echo Smansa (English Debate Club)",
    roleBadge: "Club Debater",
    period: "Jul 2022 - Jul 2023",
    location: "Sampit, Central Kalimantan",
    imagePath: "/assets/experience/debate/image.png",
    points: [
      "Participated in advanced public speaking clinics to enhance clarity, articulation, and persuasive impact.",
      "Engaged in weekly English debate rounds following parliamentary format parameters.",
      "Analyzed complex global economic and social motions to develop rapid critical analysis under stringent time limits."
    ],
    skills: ["Public Speaking", "Critical Thinking", "English Debate", "Structured Logic", "Empirical Analysis"]
  },
  {
    id: "halalbihalal",
    type: "mc",
    title: "Master of Ceremonies",
    organization: "BEM FEB UNNES Halal Bi Halal Gathering",
    roleBadge: "Event Moderator",
    period: "Apr 2026",
    location: "Semarang, Central Java",
    imagePath: "/assets/experience/halalbihalal/image.png",
    points: [
      "Hosted the formal Halal Bi Halal networking symposium for the Student Executive Board, Faculty of Economics and Business, UNNES.",
      "Steered audience involvement and directed transitions smoothly between multiple high-ranking academic and executive speakers.",
      "Maintained an engaging, professional, and elegant atmosphere while coordinating directly with the stage crew."
    ],
    skills: ["Master of Ceremonies", "Event Hosting", "Public Speaking", "Atmosphere Control", "Crew Coordination"]
  },
  {
    id: "legacy",
    type: "leadership",
    title: "Chairman of the Organizing Committee",
    organization: "Seminar Legacy 2026",
    roleBadge: "Project Manager",
    period: "May 2026",
    location: "Semarang, Central Java",
    imagePath: "/assets/experience/legacy/image.png",
    points: [
      "Directed the end-to-end planning, executive programming, and logistical delivery of Seminar Legacy 2026 as the Committee Chairperson.",
      "Coordinated cross-functional divisions including Public Relations, Event Design, Finance, and Facility Operations.",
      "Supervised budget models, sponsor agreements, and verified timeline compliance to deliver high executive efficiency."
    ],
    skills: ["Project Management", "Executive Leadership", "Budget Strategy", "Sponsorship Outreach", "Operations Control"]
  },
  {
    id: "snbp",
    type: "mc",
    title: "Master of Ceremonies & Event Organizer Staff",
    organization: "UNNES New Student Orientation (SNBP Track)",
    roleBadge: "MC & Event Staff",
    period: "May 2026",
    location: "Semarang, Central Java",
    imagePath: "/assets/experience/snbp/image.png",
    points: [
      "Served as the official Master of Ceremonies, hosting the core orientation assembly welcoming thousands of incoming scholars.",
      "Contributed to event blueprint curation, drafting official cue sheets and stage management plans.",
      "Managed crowd flow transitions and worked with logistics personnel to mitigate scheduling delays."
    ],
    skills: ["Public Relations", "Stage Management", "Crowd Coordination", "Blueprints Auditing", "Problem Solving"]
  }
];

const SKILLS = {
  soft: [
    { name: "Public Speaking", percentage: 92, desc: "Presenting analytical concepts, speeches, and proposals with absolute clarity and persuasion." },
    { name: "Team Collaboration", percentage: 95, desc: "Fostering highly cooperative cross-functional team dynamics and alignment to goals." },
    { name: "Problem Solving", percentage: 90, desc: "Breaking down complex operational puzzles using systematic and data-driven methods." },
    { name: "Creative Thinking", percentage: 88, desc: "Formulating alternative strategic pathways and engaging multimedia narratives." }
  ],
  hard: [
    { name: "Microsoft Excel", level: "Intermediate / Data Analytics", progress: 85, tags: ["Data Auditing", "VLOOKUP/XLOOKUP", "Pivot Tables", "Trend Analysis"] },
    { name: "Microsoft Word", level: "Advanced / Academic Writing", progress: 90, tags: ["Policy Documenting", "Academic Citation", "Structure Formatting", "Proposal Drafting"] },
    { name: "Video Editing", level: "Competent / Creative Editor", progress: 80, tags: ["Color Grading", "Storyboarding", "Audio Synthesis", "CapCut / Premiere"] }
  ]
};

export default function App() {
  const [copiedField, setCopiedField] = useState(null);
  const [profileImgError, setProfileImgError] = useState(false);

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen text-slate-100 flex flex-col relative select-none">
      
      {/* Background Radial Glow Spheres */}
      <div className="glow-circle w-[500px] h-[500px] bg-indigo-600/10 -top-40 -left-40"></div>
      <div className="glow-circle w-[600px] h-[600px] bg-emerald-600/5 top-[40%] right-[-200px]"></div>
      <div className="glow-circle w-[500px] h-[500px] bg-indigo-500/5 bottom-[-100px] left-[10%]"></div>

      {/* FLOATING HEADER */}
      <header className="sticky top-0 z-50 w-full px-4 lg:px-8 py-4">
        <nav className="max-w-6xl mx-auto glass-panel rounded-full px-6 py-3 flex items-center justify-between shadow-2xl border-white/10">
          <div className="flex items-center gap-6 md:gap-8 text-xs font-mono tracking-wider">
            <a href="#about" className="text-slate-300 hover:text-white transition-colors">ABOUT</a>
            <a href="#education" className="text-slate-300 hover:text-white transition-colors">EDUCATION</a>
            <a href="#experiences" className="text-slate-300 hover:text-white transition-colors">EXPERIENCES</a>
            <a href="#skills" className="text-slate-300 hover:text-white transition-colors">SKILLS</a>
          </div>

          <a 
            href={`mailto:${PERSONAL_INFO.contacts.email}`} 
            className="px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-emerald-600 text-white font-mono text-xs font-semibold shadow-md hover:shadow-glow-indigo transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] flex items-center gap-1.5"
          >
            Connect
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-24 relative z-10">

        {/* HERO SECTION */}
        <section id="about" className="scroll-mt-28 py-6">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            
            {/* Left Info Column */}
            <div className="w-full lg:w-3/5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>UNNES Economics Undergrad '25</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight font-sans">
                Building Pathways, <br />
                <span className="bg-gradient-to-r from-indigo-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Analyzing Development.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans max-w-xl">
                {PERSONAL_INFO.bio}
              </p>

              {/* Monospace Contact Hub */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 max-w-2xl">
                {/* Phone */}
                <div 
                  onClick={() => copyToClipboard(PERSONAL_INFO.contacts.phone, 'phone')}
                  className="glass-card rounded-xl p-3.5 border border-white/5 flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="font-mono">
                      <p className="text-[10px] text-slate-500 tracking-wider">PHONE</p>
                      <p className="text-xs text-slate-200 mt-0.5">{PERSONAL_INFO.contacts.phone}</p>
                    </div>
                  </div>
                  {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />}
                </div>

                {/* Email */}
                <div 
                  onClick={() => copyToClipboard(PERSONAL_INFO.contacts.email, 'email')}
                  className="glass-card rounded-xl p-3.5 border border-white/5 flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="font-mono">
                      <p className="text-[10px] text-slate-500 tracking-wider">EMAIL</p>
                      <p className="text-xs text-slate-200 mt-0.5 truncate max-w-[150px]">{PERSONAL_INFO.contacts.email}</p>
                    </div>
                  </div>
                  {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />}
                </div>

                {/* LinkedIn */}
                <a 
                  href={PERSONAL_INFO.contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-xl p-3.5 border border-white/5 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                      <LinkedInIcon className="w-4 h-4" />
                    </div>
                    <div className="font-mono">
                      <p className="text-[10px] text-slate-500 tracking-wider">LINKEDIN</p>
                      <p className="text-xs text-slate-200 mt-0.5">Najwa Fadilah Puteri</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300" />
                </a>

                {/* Location */}
                <div className="glass-card rounded-xl p-3.5 border border-white/5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="font-mono">
                    <p className="text-[10px] text-slate-500 tracking-wider">LOCATION</p>
                    <p className="text-[11px] text-slate-300 mt-0.5 leading-tight font-medium">Kotawaringin Timur, Central Kalimantan</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Profile Column */}
            <div className="w-full lg:w-2/5 flex justify-center relative">
              {/* Decorative back-glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 to-emerald-600/15 rounded-full blur-3xl opacity-60"></div>
              
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden glass-card border border-white/10 p-2 shadow-2xl flex items-center justify-center group">
                {!profileImgError ? (
                  <img 
                    src="/assets/profile.png" 
                    alt="Najwa Fadilah Puteri Portrait"
                    onError={() => setProfileImgError(true)}
                    className="w-full h-full object-cover rounded-2xl group-hover:scale-103 transition-transform duration-500" 
                  />
                ) : (
                  // Custom elegant typography fallback avatar
                  <div className="w-full h-full rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-emerald-950 flex flex-col items-center justify-center p-6 text-center border border-white/5 relative">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808007_1px,transparent_1px),linear-gradient(to_bottom,#80808007_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-emerald-500 flex items-center justify-center font-bold text-white text-3xl shadow-glow-indigo mb-4 animate-pulse-slow">
                      NFP
                    </div>
                    <h3 className="font-sans font-bold text-lg text-white">Najwa Fadilah Puteri</h3>
                    <p className="font-mono text-xs text-indigo-400 mt-1 uppercase tracking-widest font-semibold">Development Economics</p>
                    <span className="font-mono text-[9px] text-slate-500 mt-4 border border-slate-700/50 px-2 py-0.5 rounded-full">
                      PHOTO PLACEHOLDER ACTIVE
                    </span>
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="scroll-mt-28 space-y-10">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl font-extrabold text-white flex items-center justify-center md:justify-start gap-3">
              <GraduationCap className="w-8 h-8 text-indigo-400" />
              <span>Academic Education</span>
            </h2>
            <p className="text-slate-400 text-sm font-mono tracking-wide uppercase">Institutional Academic Timeline</p>
          </div>

          <div className="relative border-l-2 border-slate-800 ml-4 md:ml-6 pl-8 md:pl-10 space-y-12">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline node */}
                <span className="absolute -left-[45px] top-1.5 w-6 h-6 rounded-full bg-slate-900 border-2 border-indigo-500 flex items-center justify-center transition-all duration-300 group-hover:scale-120 group-hover:border-emerald-400 shadow-glow-indigo">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 group-hover:bg-emerald-400 transition-colors"></span>
                </span>

                <div className="glass-card rounded-2xl p-6 border border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-indigo-500/10 text-indigo-400 font-mono text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-bl-xl border-l border-b border-white/5">
                    {edu.period}
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-mono font-bold text-emerald-400 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 uppercase tracking-wider">
                        {edu.status}
                      </span>
                      <h3 className="text-xl font-bold text-white mt-2 group-hover:text-indigo-400 transition-colors duration-300">
                        {edu.institution}
                      </h3>
                      <p className="text-slate-300 font-medium text-sm mt-0.5">{edu.degree}</p>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed max-w-3xl">
                      {edu.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCES SECTION */}
        <section id="experiences" className="scroll-mt-28 space-y-10">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl font-extrabold text-white flex items-center justify-center md:justify-start gap-3">
              <Briefcase className="w-8 h-8 text-emerald-400" />
              <span>Leadership & Core Experiences</span>
            </h2>
            <p className="text-slate-400 text-sm font-mono tracking-wide uppercase">Leadership & Core Extracurriculars</p>
          </div>

          {/* Compact 2-column Grid for Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCES.map((exp, idx) => (
              <ExperienceCard key={exp.id} exp={exp} />
            ))}
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="scroll-mt-28 space-y-12">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl font-extrabold text-white flex items-center justify-center md:justify-start gap-3">
              <TrendingUp className="w-8 h-8 text-indigo-400" />
              <span>Competence Matrix</span>
            </h2>
            <p className="text-slate-400 text-sm font-mono tracking-wide uppercase">Competence & Technical Matrix</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Soft Skills as sleek modern typography list */}
            <div className="lg:col-span-7 glass-card rounded-3xl p-6 lg:p-8 space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-700/40">
                <Brain className="w-5 h-5 text-indigo-400" />
                <h3 className="text-lg font-bold text-white">Soft Skills & Leadership Traits</h3>
              </div>

              <div className="space-y-5 pt-2">
                {SKILLS.soft.map((skill, idx) => (
                  <div key={idx} className="border-l-2 border-indigo-500/40 hover:border-emerald-400 pl-4 transition-all duration-300 py-1 group">
                    <div className="flex items-center justify-between gap-4">
                      <h4 className="text-sm font-bold text-white tracking-wide group-hover:text-indigo-300 transition-colors">
                        {skill.name}
                      </h4>
                      <span className="text-[10px] font-mono font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/20 group-hover:text-emerald-400 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20 transition-all duration-300">
                        {skill.percentage}% Competency
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Hard Skills Analytics progress */}
            <div className="lg:col-span-5 glass-card rounded-3xl p-6 lg:p-8 space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-700/40">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                <h3 className="text-lg font-bold text-white">Technical & Tool Proficiency</h3>
              </div>

              <div className="space-y-6 pt-2">
                {SKILLS.hard.map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <div>
                        <h4 className="text-sm font-bold text-white">{skill.name}</h4>
                        <span className="text-[10px] font-mono text-slate-500 uppercase">{skill.level}</span>
                      </div>
                      <span className="text-xs font-mono font-semibold text-emerald-400">{skill.progress}%</span>
                    </div>

                    {/* Progress Bar container */}
                    <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden border border-white/5">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.progress}%` }}
                      ></div>
                    </div>

                    {/* Subtags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {skill.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-md py-10 mt-20 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-mono text-sm font-bold tracking-widest text-white">
              NAJWA FADILAH PUTERI
            </span>
            <p className="text-xs text-slate-500">Alumni SMAN 1 Sampit | Development Economics UNNES '25</p>
          </div>

          <div className="flex items-center gap-6 text-slate-500 text-xs font-mono">
            <span>© 2026 NFP. All rights reserved.</span>
            <span>•</span>
            <a 
              href={PERSONAL_INFO.contacts.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-white transition-colors"
            >
              LINKEDIN
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
