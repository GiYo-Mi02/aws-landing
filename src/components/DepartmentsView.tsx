import React, { useState } from 'react';
import { Cloud, Cpu, Globe, Database, Radio, Building2, Check, ArrowRight, Calendar, MapPin } from 'lucide-react';
import { DEPARTMENTS, EVENTS } from '../data';

interface DepartmentsViewProps {
  onNavigate: (page: string) => void;
}

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'ai', label: 'AI' },
  { id: 'web', label: 'Web' },
  { id: 'data', label: 'Data' },
  { id: 'iot', label: 'IoT' },
  { id: 'entrepreneurship', label: 'Entrepreneurship' }
];

// Helper to render appropriate lucide-react icon
function getDeptIcon(id: string, size = 24, className = "") {
  switch (id) {
    case 'cloud': return <Cloud size={size} className={className} />;
    case 'ai': return <Cpu size={size} className={className} />;
    case 'web': return <Globe size={size} className={className} />;
    case 'data': return <Database size={size} className={className} />;
    case 'iot': return <Radio size={size} className={className} />;
    case 'entrepreneurship': return <Building2 size={size} className={className} />;
    default: return <Cloud size={size} className={className} />;
  }
}

// Department color mapper
function getDeptColorText(id: string) {
  switch (id) {
    case 'cloud': return 'text-[#4AADCF]';
    case 'ai': return 'text-purple-400';
    case 'web': return 'text-[#E8A020]';
    case 'data': return 'text-emerald-400';
    case 'iot': return 'text-orange-400';
    case 'entrepreneurship': return 'text-pink-400';
    default: return 'text-white';
  }
}

// Department glow color mapper
function getDeptGlowColor(id: string) {
  switch (id) {
    case 'cloud': return 'shadow-[#4AADCF]/10 border-[#4AADCF]/30';
    case 'ai': return 'shadow-purple-500/10 border-purple-500/30';
    case 'web': return 'shadow-[#E8A020]/10 border-[#E8A020]/30';
    case 'data': return 'shadow-emerald-500/10 border-emerald-500/30';
    case 'iot': return 'shadow-orange-500/10 border-orange-500/30';
    case 'entrepreneurship': return 'shadow-pink-500/10 border-pink-500/30';
    default: return 'shadow-brand-blue/10 border-[#1A3A6B]/30';
  }
}

export default function DepartmentsView({ onNavigate }: DepartmentsViewProps) {
  const [activeTab, setActiveTab] = useState('all');

  // Filter departments based on active tab
  const filteredDepts = activeTab === 'all' 
    ? DEPARTMENTS 
    : DEPARTMENTS.filter(d => d.id === activeTab);

  // Fallback workshop matching helper for each department
  function getDepartmentWorkshop(deptId: string) {
    if (deptId === 'cloud') {
      return EVENTS.find(e => e.id === 'evt-u-1') || null;
    }
    if (deptId === 'ai') {
      return EVENTS.find(e => e.id === 'evt-u-2') || null;
    }
    if (deptId === 'web') {
      return {
        title: "AWS Amplify Workshops: Code to API in 30 Mins",
        time: "Jul 05, 3:00 PM EST",
        location: "IT Core Lab A & Discord",
        type: "Workshop"
      };
    }
    return {
      title: `${DEPARTMENTS.find(d => d.id === deptId)?.name} Cohort Sync & Lab #1`,
      time: "Weekly Sync (Schedules sent via Slack)",
      location: "Active SBD Discord channels",
      type: "Lab Session"
    };
  }

  return (
    <div id="departments-view" className="relative text-white overflow-hidden pt-16">
      {/* 3.1 HERO BANNER */}
      <section id="dept-hero" className="relative min-h-[40vh] flex flex-col justify-center py-20 px-4 md:px-0 bg-[#0B1A2E] border-b border-[#1A3A6B]/30">
        <div className="absolute inset-0 bg-[#12243A]/15 pointer-events-none" />
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-[#1A3A6B]/15 blur-[120px] pointer-events-none" />

        {/* Subtle decorative icons floating in background */}
        <div className="absolute top-12 left-10 text-white/5 opacity-15 hidden md:block">
          <Cloud size={60} />
        </div>
        <div className="absolute top-24 right-20 text-white/5 opacity-10 hidden md:block">
          <Cpu size={72} />
        </div>
        <div className="absolute bottom-6 left-1/4 text-white/5 opacity-10 hidden md:block">
          <Globe size={48} />
        </div>
        <div className="absolute bottom-16 right-1/3 text-white/5 opacity-10 hidden md:block">
          <Database size={56} />
        </div>

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <nav id="breadcrumb" className="text-xs font-sans text-white/50 tracking-wide mb-4">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-[#E8A020] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="mx-2">›</span>
            <span className="text-[#B8CCE0]">Departments</span>
          </nav>

          <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-tight max-w-4xl leading-tight">
            Find Your Lane. <br />
            <span className="text-[#E8A020]">Build Your Future.</span>
          </h1>
          <p className="font-sans text-sm md:text-base text-[#B8CCE0] mt-6 max-w-2xl leading-relaxed">
            Our Skill Builder Department (SBD) system divides curriculum learning into six specialized channels, giving student builders dedicated cohort structures.
          </p>
        </div>
      </section>

      {/* 3.2 FILTER TABS */}
      <section id="dept-tabs" className="bg-[#12243A]/40 border-b border-[#1A3A6B]/30 sticky top-16 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-3 no-scrollbar scroll-smooth">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-btn-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2 font-sans font-bold text-xs uppercase tracking-wider rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 border duration-200 ${
                    isActive
                      ? 'bg-[#E8A020] text-[#0B1A2E] border-[#E8A020] shadow-md'
                      : 'bg-[#12243A]/80 text-[#B8CCE0] border-[#1A3A6B]/30 hover:text-white hover:border-[#1A3A6B]/60'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {tab.id !== 'all' && getDeptIcon(tab.id, 13)}
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3.3 INDIVIDUAL SECTIONS (Alternating) */}
      <section id="dept-sections" className="py-12 bg-[#0B1A2E]">
        <div className="space-y-32">
          {filteredDepts.map((dept, index) => {
            const isAlternate = index % 2 !== 0; // Even elements text left, odd text right
            const glowClass = getDeptGlowColor(dept.id);
            const textAccent = getDeptColorText(dept.id);
            const workshop = getDepartmentWorkshop(dept.id);

            return (
              <div
                key={dept.id}
                id={`dept-section-block-${dept.id}`}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative scroll-mt-36"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-16 items-center ${
                  isAlternate ? 'lg:flex-row-reverse' : ''
                }`}>
                  {/* Left content block */}
                  <div className={`lg:col-span-7 text-left order-2 ${isAlternate ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center gap-3">
                      <div className={getDeptColorText(dept.id)}>
                        {getDeptIcon(dept.id, 40)}
                      </div>
                      <span className="font-sans text-[10.5px] bg-[#1A3A6B] text-[#4AADCF] px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                        TRACK DEPLOYED
                      </span>
                    </div>

                    <h2 className={`font-display font-extrabold text-3xl md:text-4xl uppercase mt-4 leading-tight ${textAccent}`}>
                      {dept.name}
                    </h2>

                    <p className="font-sans text-sm md:text-base text-white/95 mt-6 leading-relaxed">
                      {dept.longDescription}
                    </p>
                    <p className="font-sans text-sm text-[#B8CCE0] mt-3 leading-relaxed">
                      AWS Learning Club provides dedicated lab hours, AWS console credits, and guided repositories. Members learn how cloud servers communicate, deploy models in container registries, and set up modern database backups.
                    </p>

                    {/* What You'll Learn bullet list */}
                    <div className="mt-8">
                      <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">
                        What You'll Learn & Implement
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {dept.skills.map((skill, si) => (
                          <div key={si} className="flex items-start gap-2 text-xs font-sans text-[#B8CCE0]">
                            <span className="bg-[#1A3A6B] text-[#E8A020] p-0.5 rounded shrink-0 mt-0.5">
                              <Check size={12} strokeWidth={3} />
                            </span>
                            <span>{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Who It's For sentence */}
                    <div className="mt-8 p-4 bg-[#12243A]/40 border border-[#1A3A6B]/40 rounded-lg">
                      <span className="font-sans text-xs font-bold text-[#E8A020] uppercase tracking-wider block">
                        Who It's For:
                      </span>
                      <p className="font-sans text-xs text-[#B8CCE0] mt-1 leading-relaxed">
                        {dept.whoItIsFor}
                      </p>
                    </div>

                    {/* Upcoming Workshops specific to dept */}
                    {workshop && (
                      <div className="mt-8 pt-6 border-t border-[#1A3A6B]/30">
                        <span className="font-sans text-[10px] text-white/40 tracking-wider uppercase font-bold block mb-3">
                          NEXT UPCOMING COHORT WORKSHOP
                        </span>
                        <div className="bg-[#12243A] p-4 rounded-xl border border-[#1A3A6B]/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                          <div>
                            <span className="font-sans font-bold text-xs text-[#E8A020] block">
                              {workshop.title}
                            </span>
                            <div className="flex gap-4 text-[10.5px] text-[#B8CCE0]/60 mt-2 font-sans">
                              <span className="flex items-center gap-1"><Calendar size={11.5} /> {workshop.time}</span>
                              <span className="flex items-center gap-1"><MapPin size={11.5} /> {workshop.location}</span>
                            </div>
                          </div>
                          <button
                            onClick={() => onNavigate('events')}
                            className="text-xs font-sans font-extrabold text-[#E8A020] hover:text-[#FFB733] flex items-center gap-1 duration-200 cursor-pointer uppercase tracking-wider"
                          >
                            Details <ArrowRight size={13} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right visual side (glowing placeholder) */}
                  <div className={`lg:col-span-5 order-1 ${
                    isAlternate ? 'lg:order-1' : 'lg:order-2'
                  } flex justify-center z-10`}>
                    <div className={`bg-[#12243A] border rounded-2xl w-full max-w-[340px] aspect-square flex flex-col justify-center items-center shadow-2xl relative overflow-hidden group ${glowClass}`}>
                      {/* Interactive pulsing glow ring in back */}
                      <div className="absolute w-44 h-44 rounded-full bg-gradient-to-tr from-[#1A3A6B]/30 to-transparent blur-[50px] group-hover:scale-120 duration-[2000ms] pointer-events-none" />

                      {/* Giant icon container */}
                      <div className="p-8 rounded-full bg-[#0B1A2E] border border-[#1A3A6B]/60 shadow-lg mb-6 group-hover:border-[#E8A020] duration-300">
                        {getDeptIcon(dept.id, 56, textAccent)}
                      </div>

                      <span className="font-display font-extrabold text-base tracking-widest text-[#B8CCE0] uppercase">
                        SBD DIVISION
                      </span>
                      <span className="font-mono text-xs text-[#E8A020] mt-1 tracking-wider uppercase font-bold">
                        {dept.id}_vault.cfg
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3.4 APPLY TO DEPARTMENT CENTRED CTA */}
      <section id="dept-cta" className="py-24 bg-[#12243A]/10 border-t border-[#1A3A6B]/30 relative text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="font-display font-bold text-[#4AADCF] text-xs uppercase tracking-widest">
            CHOOSE YOUR DIRECTION
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white uppercase mt-3 mb-10">
            Which department calls to you?
          </h2>

          {/* Six department pills */}
          <div id="dept-pills-row" className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.id}
                onClick={() => onNavigate('join')}
                className="flex items-center gap-2.5 px-5 py-3 bg-[#12243A] border border-[#E8A020]/20 hover:border-[#E8A020] rounded-xl cursor-pointer text-sm font-display font-bold uppercase tracking-wider text-[#B8CCE0] hover:text-white transition-all duration-300 hover:scale-[1.03]"
              >
                {getDeptIcon(dept.id, 16, getDeptColorText(dept.id))}
                <span>{dept.name}</span>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <button
              onClick={() => onNavigate('join')}
              className="px-10 py-4.5 bg-[#E8A020] hover:bg-white hover:text-[#0B1A2E] hover:shadow-[0_0_25px_rgba(232,160,32,0.65)] font-sans font-extrabold text-[#0B1A2E] text-sm uppercase tracking-widest rounded-lg shadow-xl shadow-[#E8A020]/15 transition-all duration-300 cursor-pointer"
            >
              Apply to Department
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
