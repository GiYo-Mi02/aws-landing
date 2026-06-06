import React from 'react';
import { Compass, Shield, Megaphone, Cpu, Wallet, Users, ArrowRight, ChevronRight, BookOpen, Layers } from 'lucide-react';
import { MILESTONES, OFFICES, DEPARTMENTS, OFFICERS } from '../data';
import { getDeptIcon } from './IconResolver';

interface AboutViewProps {
  onNavigate: (page: string) => void;
}

// Icon mapper for office lists
function getOfficeIcon(iconName: string) {
  switch (iconName) {
    case 'Compass': return <Compass className="text-[#E8A020]" size={28} />;
    case 'ShieldAlert': return <Shield className="text-[#E8A020]" size={28} />;
    case 'Megaphone': return <Megaphone className="text-[#E8A020]" size={28} />;
    case 'Cpu': return <Cpu className="text-[#E8A020]" size={28} />;
    case 'Wallet': return <Wallet className="text-[#E8A020]" size={28} />;
    case 'Users': return <Users className="text-[#E8A020]" size={28} />;
    default: return <Layers className="text-[#E8A020]" size={28} />;
  }
}

// Tailored top boundary accents based on department accents
function getAccentBorderColor(color: string) {
  switch (color) {
    case 'cyan': return 'border-t-[#4AADCF]';
    case 'purple': return 'border-t-purple-500';
    case 'gold': return 'border-t-[#E8A020]';
    case 'green': return 'border-t-emerald-500';
    case 'orange': return 'border-t-orange-500';
    case 'pink': return 'border-t-pink-500';
    default: return 'border-[#1A3A6B]';
  }
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div id="about-view" className="relative text-white overflow-hidden pt-16">
      {/* 2.1 HERO BANNER (50vh) */}
      <section id="about-hero" className="relative min-h-[45vh] flex flex-col justify-center py-20 px-4 md:px-0 bg-[#0B1A2E] border-b border-[#1A3A6B]/30">
        <div className="absolute inset-0 bg-[#12243A]/20 pointer-events-none" />
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(26,58,107,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(26,58,107,0.1)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          {/* Breadcrumbs */}
          <nav id="breadcrumb" className="text-xs font-sans text-white/50 tracking-wide mb-4">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-[#E8A020] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="mx-2">›</span>
            <span className="text-[#B8CCE0]">About</span>
          </nav>

          <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-tight max-w-4xl leading-tight">
            Built by Students. <br />
            <span className="text-[#E8A020]">Powered by Cloud.</span>
          </h1>
          <p className="font-sans text-sm md:text-base text-[#B8CCE0] mt-6 max-w-2xl leading-relaxed">
            AWS Learning Club - Heron is a fully student-run platform, recognized by AWS, offering the highest quality technical workshops, community hacks, and structural mentorship.
          </p>
        </div>
      </section>

      {/* 2.2 MISSION & VISION */}
      <section id="mission-vision" className="grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 gap-8 py-20">
        {/* Our Mission: Royal blue */}
        <div id="mission-card" className="bg-[#1A3A6B] p-8 md:p-10 rounded-xl border border-[#4AADCF]/30 relative flex flex-col items-start text-left">
          <div className="inline-flex p-3 rounded-lg bg-[#0B1A2E]/50 mb-6 border border-[#4AADCF]/20">
            <Compass className="text-[#E8A020]" size={24} />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-white uppercase tracking-wider">
            Our Mission
          </h2>
          <p className="font-sans text-sm text-[#B8CCE0] mt-4 leading-relaxed">
            Our absolute mission is to establish a comprehensive technical ecosystem on campus where students of all departments bridge classroom principles with enterprise-level AWS development. We run hands-on workspace labs, configure load-balanced systems, and enable collaborative teamwork so members gain genuine engineering credentials.
          </p>
        </div>

        {/* Our Vision: Dark navy */}
        <div id="vision-card" className="bg-[#12243A] p-8 md:p-10 rounded-xl border border-[#1A3A6B]/60 relative flex flex-col items-start text-left">
          <div className="inline-flex p-3 rounded-lg bg-[#0B1A2E]/50 mb-6 border border-[#1A3A6B]/50">
            <BookOpen className="text-[#4AADCF]" size={24} />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-white uppercase tracking-wider">
            Our Vision
          </h2>
          <p className="font-sans text-sm text-[#B8CCE0] mt-4 leading-relaxed">
            We envision becoming the region's premier hub for cloud learning, serverless innovations, and developer culture. We strive to mold students into world-recognized cloud solution architects, machine learning engineers, and startup founders capable of launching solutions that soar past traditional limits.
          </p>
        </div>
      </section>

      {/* 2.3 HISTORIC TIMELINE */}
      <section id="club-story" className="py-24 bg-[#0B1A2E] border-t border-b border-[#1A3A6B]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest">
              OUR HISTORY
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-3xl text-white uppercase mt-3 mb-4">
              Club Milestones
            </h2>
            <p className="font-sans text-xs text-[#B8CCE0] max-w-md mx-auto">
              Follow our flight plan from structural founding to reaching regional heights.
            </p>
          </div>

          <div className="relative mt-12">
            {/* Center vertical timeline line indicator */}
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-[#E8A020] via-[#1A3A6B] to-[#4AADCF]/50 hidden md:block" />

            <div className="space-y-12 md:space-y-6">
              {MILESTONES.map((milestone, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    id={`milestone-item-${milestone.year}`}
                    className={`flex flex-col md:flex-row items-center w-full relative ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Width blocks to spacer */}
                    <div className="w-full md:w-1/2 px-0 md:px-8 flex justify-center md:justify-end">
                      {/* Milestone content bubble */}
                      <div className="bg-[#12243A] border border-[#1A3A6B]/40 hover:border-[#E8A020]/20 max-w-xl w-full p-6 rounded-xl relative text-left">
                        {/* Little badge block */}
                        <div className="flex items-center gap-3 mb-3">
                          <span className="font-display text-sm font-extrabold bg-[#E8A020] text-[#0B1A2E] px-2.5 py-0.5 rounded-full select-none">
                            {milestone.year}
                          </span>
                        </div>
                        <h3 className="font-display text-base font-bold text-white uppercase">
                          {milestone.title}
                        </h3>
                        <p className="font-sans text-xs text-[#B8CCE0] mt-3 leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline Center Node Circle */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 scale-[1.05] z-10 w-6 h-6 rounded-full bg-[#0B1A2E] border-2 border-[#E8A020] shadow-md hidden md:flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#E8A020]" />
                    </div>

                    {/* Left spacer block mirroring */}
                    <div className="w-full md:w-1/2 hidden md:block" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2.4 ADMINISTRATIVE OFFICES */}
      <section id="offices-section" className="py-24 bg-[#12243A]/10 border-b border-[#1A3A6B]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest">
            OPERATIONAL FRAMEWORK
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-3xl text-white uppercase mt-3 mb-16">
            Our Offices
          </h2>

          <div id="offices-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {OFFICES.map((office, idx) => (
              <div
                key={idx}
                id={`office-card-${idx}`}
                className="bg-[#12243A] border border-[#1A3A6B]/40 p-8 rounded-xl relative group overflow-hidden transition-all duration-300"
              >
                {/* Horizontal gold accent shown only on hover */}
                <div className="absolute top-0 left-0 w-0 group-hover:w-full h-1 bg-[#E8A020] transition-all duration-300" />
                
                <div className="mb-6">{getOfficeIcon(office.iconName)}</div>
                
                <h3 className="font-display text-base font-bold text-white uppercase group-hover:text-[#E8A020] transition-colors">
                  {office.name}
                </h3>
                <p className="font-sans text-xs text-[#B8CCE0] mt-3 leading-relaxed">
                  {office.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5 DEPARTMENTS DEEP DIVE */}
      <section id="departments-deep-dive" className="py-24 bg-[#0B1A2E] border-b border-[#1A3A6B]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest">
            CORE SYLLABUS
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-3xl text-white uppercase mt-3 mb-4">
            Skill Builder Departments
          </h2>
          <p className="font-sans text-xs text-[#B8CCE0] max-w-md mx-auto mb-16">
            Our 6 core learning departments with custom curriculums designed to elevate your building capacity.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.id}
                id={`dept-deep-${dept.id}`}
                className={`bg-[#12243A] border-t-4 ${getAccentBorderColor(
                  dept.accentColor
                )} border border-x-[#1A3A6B]/30 border-b-[#1A3A6B]/30 p-8 rounded-xl flex flex-col justify-between items-start transition-all duration-300 hover:scale-[1.01]`}
              >
                <div className="w-full">
                  <div className="mb-6">
                    {getDeptIcon(dept.id, "h-10 w-10 text-[#4AADCF]")}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white uppercase">
                    {dept.name}
                  </h3>
                  <p className="font-sans text-xs text-[#B8CCE0] mt-3 leading-relaxed min-h-[50px]">
                    {dept.longDescription}
                  </p>

                  <h4 className="font-sans text-xs font-bold text-white/90 uppercase tracking-wider mt-6 border-b border-[#1A3A6B]/30 pb-2">
                    Skills Covered
                  </h4>
                  <ul className="mt-3 space-y-2 list-none p-0">
                    {dept.skills.map((skill, si) => (
                      <li key={si} className="flex items-center gap-2 font-sans text-xs text-[#B8CCE0]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E8A020]" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="w-full mt-8 pt-4 border-t border-[#1A3A6B]/20 flex items-center justify-between">
                  <span className="font-sans text-[10px] text-white/40 italic">
                    Level: Beginner & Up
                  </span>
                  <button
                    onClick={() => onNavigate('departments')}
                    className="flex items-center gap-1 font-sans text-xs text-[#4AADCF] hover:text-[#E8A020] font-bold duration-200 cursor-pointer"
                  >
                    Learn More <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.6 EXECUTIVE BOARD */}
      <section id="executive-board" className="py-24 bg-[#12243A]/10 border-b border-[#1A3A6B]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest">
            MEET THE OFFICERS
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-3xl text-white uppercase mt-3 mb-16">
            Executive Leadership
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {OFFICERS.map((officer, index) => (
              <div
                key={index}
                id={`officer-card-${index}`}
                className="bg-[#12243A] border border-[#1A3A6B]/40 rounded-xl p-6 flex flex-col items-center group hover:border-[#4AADCF]/50 duration-200 text-center"
              >
                {/* Avatar Initials circle */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#12243A] to-[#1A3A6B] border border-[#1A3A6B] flex items-center justify-center font-display font-black text-white text-lg tracking-wider mb-4 group-hover:border-[#E8A020] transition-colors leading-none select-none">
                  {officer.initials}
                </div>

                <h3 className="font-display text-sm font-bold text-white uppercase tracking-wide">
                  {officer.name}
                </h3>
                <span className="font-mono text-[10px] text-[#E8A020] font-bold uppercase mt-1 tracking-wider">
                  {officer.role}
                </span>
                <span className="font-sans text-[10.5px] text-[#B8CCE0]/50 mt-2 block">
                  {officer.department}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About CTA Banner */}
      <section id="about-join-banner" className="py-20 bg-[#1A3A6B] relative text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
            Ready to be a Heron?
          </h2>
          <p className="font-sans text-[#B8CCE0] mt-4 leading-relaxed text-sm md:text-base max-w-xl mx-auto">
            Choose your learning vertical, solve critical problems, and prepare to elevate your credentials with active student builders.
          </p>
          <button
            onClick={() => onNavigate('join')}
            className="px-8 py-4 bg-[#E8A020] hover:bg-white hover:text-[#0B1A2E] hover:shadow-[0_0_25px_rgba(232,160,32,0.6)] font-sans font-extrabold text-[#0B1A2E] text-xs uppercase tracking-wider rounded-lg shadow-xl mt-8 cursor-pointer transition-all duration-300"
          >
            Apply Now
          </button>
        </div>
      </section>
    </div>
  );
}
