import React, { useEffect, useState } from 'react';
import { ArrowRight, Calendar, MapPin, Sparkles, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ABOUT_PREVIEW_TILES, DEPARTMENTS, EVENTS, MASCOTS } from '../data';
import { getTileIcon, getDeptIcon, getMascotIcon } from './IconResolver';

interface HomeViewProps {
  onNavigate: (page: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  // Stat Counter Animation Hook
  const [stats, setStats] = useState({ members: 0, events: 0, departments: 0 });

  useEffect(() => {
    const duration = 1200; // ms
    const frames = 60;
    const intervalTime = duration / frames;
    
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      setStats({
        members: Math.min(Math.floor((450 / frames) * frame), 450),
        events: Math.min(Math.floor((28 / frames) * frame), 28),
        departments: Math.min(Math.floor((6 / frames) * frame), 6)
      });
      if (frame === frames) clearInterval(timer);
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const featuredEvent = EVENTS.find(e => e.id === 'evt-f-1') || EVENTS[0];
  const upcomingEvents = EVENTS.filter(e => e.id !== 'evt-f-1').slice(0, 3);

  return (
    <div id="home-view" className="relative text-white overflow-hidden pt-16">
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative min-h-[90vh] flex items-center justify-center py-20 px-4 md:px-0 bg-[#0B1A2E]">
        {/* Subtle dot-grid visual layer */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(26,58,107,0.15)_1.5px,transparent_1.5px),linear-gradient(90deg,rgba(26,58,107,0.15)_1.5px,transparent_1.5px)] bg-[size:40px_40px] opacity-25 pointer-events-none" />

        {/* Floating animated ambient light bursts */}
        <div className="absolute top-1/4 left-1/4 w-[35rem] h-[35rem] rounded-full bg-[#1A3A6B]/20 blur-[100px] pointer-events-none animate-pulse duration-5000" />
        <div className="absolute bottom-10 right-10 w-[25rem] h-[25rem] rounded-full bg-[#4AADCF]/10 blur-[80px] pointer-events-none" />

        {/* Looping Slow Flow SVG waves in deeper navy at bottom */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[80px] md:h-[120px]">
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,16.32,83.1,22.38,154.51,37.89,229,51.81,321.39,56.44Z"
              fill="#12243A"
              opacity="0.4"
            >
              <animate attributeName="d" du="20s" repeatCount="indefinite" values="
                M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,16.32,83.1,22.38,154.51,37.89,229,51.81,321.39,56.44Z;
                M321.39,46.44c58-5.79,114.16-40.13,172-31.86,82.39-2.72,168.19-27.73,250.45-5.39C823.78,41,906.67,62,985.66,82.83c70.05,28.48,146.53,16.09,214.34,13V120H0V0C26.9,8.75,55.05,16.32,83.1,12.38,154.51,27.89,229,41.81,321.39,46.44Z;
                M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,16.32,83.1,22.38,154.51,37.89,229,51.81,321.39,56.44Z
              " />
            </path>
            <path
              d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86C229,60.9,154.51,47,83.1,31.47,55,25.41,26.9,17.84,0,9.09V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
              fill="#12243A"
              opacity="0.8"
            />
          </svg>
        </div>

        {/* Content Box */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Detail */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            {/* AWS recognize pill */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#E8A020] bg-[#E8A020]/10 text-[#E8A020] text-[10px] md:text-xs font-extrabold uppercase tracking-widest mb-6 rounded-full cursor-pointer hover:bg-[#E8A020]/20 transition-all duration-300"
            >
              <Sparkles size={13} className="text-[#E8A020]" />
              <span>AWS-Recognized Student Organization</span>
            </motion.div>

            {/* Massive headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-black text-6xl md:text-8xl lg:text-9xl tracking-tighter leading-[0.95] uppercase select-none mb-4"
            >
              Rise Above <br />
              <span className="text-[#E8A020] inline-block mt-2">the Cloud.</span>
            </motion.h1>

            {/* Subheadline description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-sans text-base md:text-lg text-[#B8CCE0] mt-6 max-w-xl leading-relaxed font-light"
            >
              The premier cloud-computing hub for innovative students. We bridge the gap between classroom theory and enterprise architecture through hands-on mastery.
            </motion.p>

            {/* Two Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 mt-8 w-full"
            >
              <button
                onClick={() => onNavigate('join')}
                className="px-8 py-4 bg-[#E8A020] hover:bg-white hover:text-[#0B1A2E] hover:shadow-[0_0_25px_rgba(232,160,32,0.6)] font-sans font-extrabold text-[#0B1A2E] text-base uppercase tracking-wider rounded-lg shadow-lg active:scale-[0.98] transition-all duration-300 cursor-pointer"
              >
                Join the Flight
              </button>
              <button
                onClick={() => onNavigate('events')}
                className="px-8 py-4 bg-transparent hover:bg-white/10 border border-white/35 font-sans font-extrabold text-white text-base uppercase tracking-wider rounded-lg active:scale-[0.98] transition-all duration-300 cursor-pointer"
              >
                See Our Events
              </button>
            </motion.div>

            {/* 3 Stats Counters Container */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-14 pt-8 border-t border-[#1A3A6B]/40 flex items-center gap-8 md:gap-14"
            >
              <div className="flex flex-col">
                <span className="font-display text-3xl md:text-4xl font-extrabold text-white">
                  {stats.members}+
                </span>
                <span className="font-sans text-[11px] md:text-xs text-[#E8A020] tracking-wider uppercase font-bold mt-1">
                  Active Members
                </span>
              </div>
              <div className="h-10 w-px bg-[#1A3A6B]" />
              <div className="flex flex-col">
                <span className="font-display text-3xl md:text-4xl font-extrabold text-white">
                  {stats.events}+
                </span>
                <span className="font-sans text-[11px] md:text-xs text-[#E8A020] tracking-wider uppercase font-bold mt-1">
                  Events Held
                </span>
              </div>
              <div className="h-10 w-px bg-[#1A3A6B]" />
              <div className="flex flex-col">
                <span className="font-display text-3xl md:text-4xl font-extrabold text-white">
                  {stats.departments}
                </span>
                <span className="font-sans text-[11px] md:text-xs text-[#E8A020] tracking-wider uppercase font-bold mt-1">
                  Specialized Tracks
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Logo Watermark Decors */}
          <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center select-none opacity-30">
            <svg
              width="360"
              height="360"
              viewBox="0 0 200 200"
              className="animate-spin duration-40000 opacity-45 pointer-events-none"
            >
              <circle cx="100" cy="100" r="95" stroke="#E8A020" strokeWidth="1" strokeDasharray="6,4" fill="none" />
              <circle cx="100" cy="100" r="85" stroke="#4AADCF" strokeWidth="1.5" strokeDasharray="30,10" fill="none" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="scale-[4.8] translate-y-2 pointer-events-none">
                {/* Embedded transparent logo emblem watermark */}
                <svg width="48" height="48" viewBox="0 0 200 200" fill="none" opacity="0.45">
                  <path d="M100,5 C47.5,5 5,47.5 5,100 C5,152.5 47.5,195 100,195 C152.5,195 195,152.5 195,100 C195,47.5 152.5,5 100,5 Z" stroke="white" strokeWidth="2" fill="none"/>
                  <path d="M 100 120 C 70 115, 45 92, 35 72 C 30 62, 31 52, 38 50 C 45 48, 55 58, 68 70 C 80 82, 92 100, 100 110 Z" fill="white" />
                  <path d="M 100 120 C 130 115, 155 92, 165 72 C 170 62, 169 52, 162 50 C 155 48, 145 58, 132 70 C 120 82, 108 100, 100 110 Z" fill="white" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SLOW SCROLLING MARQUEE STRIP */}
      <section id="marquee" className="w-full bg-[#12243A] py-4 border-y border-[#1A3A6B]/50 overflow-hidden relative">
        <div className="flex gap-12 items-center whitespace-nowrap animate-marquee">
          {/* Doubled for seamless marquee visual looping */}
          {[1, 2].map((groupNum) => (
            <div key={groupNum} className="flex gap-12 shrink-0 items-center">
              {[
                "CLOUD COMPUTING", "AMAZON WEB SERVICES", "MACHINE LEARNING", "INTERNET OF THINGS", 
                "WEB DEVELOPMENT", "DATA ENGINEERING", "ARTIFICIAL INTELLIGENCE", "SERVERLESS RUNTIMES", 
                "COLLECTIVE HACKATHONS", "TECHNICAL WORKSHOPS"
              ].map((word, index) => (
                <div key={index} className="flex items-center gap-4 text-[#E8A020] font-mono text-xs tracking-widest font-bold">
                  <span>{word}</span>
                  <span className="w-2 h-2 rounded-full bg-[#4AADCF]" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT PREVIEW */}
      <section id="about-preview" className="py-24 bg-[#0B1A2E] border-b border-[#1A3A6B]/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left label details */}
            <div className="lg:col-span-5 text-left">
              <span className="font-display font-bold text-[#4AADCF] text-xs uppercase tracking-widest">
                WHO WE ARE
              </span>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white uppercase mt-3 leading-tight">
                Empowering the next wave of cloud innovators.
              </h2>
              <p className="font-sans text-sm text-[#B8CCE0] mt-6 leading-relaxed">
                The AWS Learning Club – Heron was formed to answer a crucial student need: transforming complex classroom theories into highly operational, hands-on server deployments and data integrations.
              </p>
              <p className="font-sans text-sm text-[#B8CCE0] mt-4 leading-relaxed">
                Through our fully structured, peer-led learning groups, student builders acquire actionable technical credentials, manage cloud quotas, and deploy software products side-by-side with leading engineers from top firms.
              </p>
              <button
                onClick={() => onNavigate('about')}
                className="group flex items-center gap-2 font-sans font-bold text-[#E8A020] text-sm mt-8 transition-all hover:text-[#FFB733] cursor-pointer"
              >
                Learn More About Us 
                <ArrowRight size={16} className="group-hover:translate-x-1 duration-200 text-[#E8A020]" />
              </button>
            </div>

            {/* Right: 2x2 grid of Dark card tiles */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ABOUT_PREVIEW_TILES.map((tile, idx) => (
                <div
                  key={idx}
                  id={`about-tile-${tile.title.toLowerCase()}`}
                  className="bg-[#12243A] border border-[#1A3A6B]/40 hover:border-[#E8A020]/50 p-6 rounded-xl group relative overflow-hidden transition-all duration-300"
                >
                  {/* Subtle top gold accent bar shown on hover */}
                  <div className="absolute top-0 left-0 w-0 group-hover:w-full h-1 bg-[#E8A020] transition-all duration-300" />
                  
                  <div className="mb-4">
                    {getTileIcon(tile.title, "h-8 w-8 text-[#E8A020]")}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white uppercase group-hover:text-[#E8A020] duration-200">
                    {tile.title}
                  </h3>
                  <p className="font-sans text-xs text-[#B8CCE0] mt-3 leading-relaxed">
                    {tile.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEPARTMENTS PREVIEW */}
      <section id="departments-preview" className="py-24 bg-[#12243A]/20 border-b border-[#1A3A6B]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest">
            SBD ECOSYSTEM
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white uppercase mt-3 leading-tight max-w-2xl mx-auto">
            Choose Your Focus. Grow Your Infrastructure.
          </h2>
          <p className="font-sans text-sm text-[#B8CCE0] mt-4 max-w-xl mx-auto">
            Explore our six specialized Skill Builder Departments designed to take members from basic fundamentals to absolute stack mastery.
          </p>

          {/* 3-Column Desktop Grid, Horizontal row for mobiles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 text-left">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.id}
                id={`dept-card-${dept.id}`}
                className="bg-[#12243A] border border-[#1A3A6B]/40 p-8 rounded-xl relative group overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#1a3a6b]/10 cursor-pointer"
                onClick={() => onNavigate('departments')}
              >
                {/* 1px top gold border block */}
                <div className="absolute top-0 left-0 w-0 group-hover:w-full h-1 bg-[#E8A020] transition-all duration-300" />

                <div className="flex items-center justify-between">
                  {getDeptIcon(dept.id, "h-10 w-10 text-[#4AADCF] group-hover:text-[#E8A020] transition-colors duration-300")}
                  <span className="font-mono text-[10px] text-brand-cyan tracking-wider uppercase bg-[#1A3A6B] px-2.5 py-1 rounded-full font-bold">
                    ACTIVE
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white uppercase mt-6 group-hover:text-[#E8A020] transition-colors">
                  {dept.name}
                </h3>
                <p className="font-sans text-sm text-[#B8CCE0] mt-3 leading-relaxed border-b border-[#1A3A6B]/30 pb-4 min-h-[50px]">
                  {dept.longDescription.slice(0, 110)}...
                </p>

                <div className="flex items-center justify-between pt-4 mt-1">
                  <span className="text-xs font-sans text-white/50">8-Week cohort track</span>
                  <span className="flex items-center gap-1 font-sans text-xs font-bold text-[#4AADCF] group-hover:text-[#E8A020] duration-200">
                    Explore <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <button
              onClick={() => onNavigate('departments')}
              className="px-8 py-4 bg-[#E8A020] hover:bg-white hover:text-[#0B1A2E] hover:shadow-[0_0_20px_rgba(232,160,32,0.5)] font-sans font-extrabold text-[#0B1A2E] text-xs uppercase tracking-wider rounded-full shadow-lg cursor-pointer transition-all duration-300"
            >
              View All Departments
            </button>
          </div>
        </div>
      </section>

      {/* 5. EVENTS PREVIEW */}
      <section id="events-preview" className="py-24 bg-[#0B1A2E] border-b border-[#1A3A6B]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
            <div className="text-left">
              <span className="font-display font-bold text-[#4AADCF] text-xs uppercase tracking-widest">
                UPCOMING SESSIONS
              </span>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white uppercase mt-3">
                Events & Code Hubs
              </h2>
            </div>
            <button
              onClick={() => onNavigate('events')}
              className="flex items-center gap-1 font-sans font-bold text-[#E8A020] text-sm hover:text-[#FFB733] mt-4 md:mt-0 cursor-pointer"
            >
              See All Events <ArrowRight size={16} />
            </button>
          </div>

          {/* Featured Event Section (Full Width Horizontal) */}
          <div
            id={`featured-event-${featuredEvent.id}`}
            className="bg-[#12243A] border border-[#1A3A6B]/50 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 mb-12 group hover:border-[#E8A020]/50 transition-all duration-300"
          >
            {/* Left Date Block */}
            <div className="lg:col-span-3 bg-gradient-to-br from-[#12243A] to-[#1A3A6B] p-8 flex flex-col justify-center items-center text-center border-b lg:border-b-0 lg:border-r border-[#1A3A6B]/50 relative">
              <div className="absolute top-3 left-3 bg-[#E8A020] text-[#0B1A2E] text-[10px] font-sans font-extrabold px-2 py-0.5 rounded tracking-wider uppercase">
                FEATURED
              </div>
              <span className="font-mono text-xs text-[#E8A020] tracking-widest uppercase font-bold">{featuredEvent.month}</span>
              <span className="font-display text-6xl md:text-7xl font-extrabold text-white mt-1 leading-none">{featuredEvent.day}</span>
              <span className="font-sans text-xs text-brand-text-gray mt-2">{featuredEvent.year}</span>
            </div>

            {/* Right Event Info */}
            <div className="lg:col-span-9 p-8 flex flex-col justify-between text-left">
              <div>
                <span className="font-mono text-[10px] bg-[#1A3A6B] text-[#4AADCF] px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                  {featuredEvent.type}
                </span>
                <h3 className="font-display text-xl md:text-2xl font-extrabold text-white mt-4 uppercase group-hover:text-[#E8A020] transition-colors leading-tight">
                  {featuredEvent.title}
                </h3>
                <p className="font-sans text-sm text-[#B8CCE0] mt-4 leading-relaxed max-w-3xl">
                  {featuredEvent.description}
                </p>
                <div className="flex flex-wrap gap-y-2 gap-x-6 items-center text-xs text-[#B8CCE0]/60 mt-5 font-sans">
                  <span className="flex items-center gap-1.5 font-bold"><Calendar size={13} className="text-[#E8A020]" /> {featuredEvent.time}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={13} className="text-[#E8A020]" /> {featuredEvent.location}</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#1A3A6B]/30 pt-6 mt-6 flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1A3A6B] text-white font-display font-extrabold text-xs flex items-center justify-center border border-[#4AADCF]/50">
                    {featuredEvent.speaker?.avatarInitials}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-sans text-sm font-bold text-white">{featuredEvent.speaker?.name}</span>
                    <span className="font-sans text-[11px] text-[#B8CCE0]/50">{featuredEvent.speaker?.role}</span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('events')}
                  className="px-6 py-2.5 bg-[#E8A020] hover:bg-white hover:text-[#0B1A2E] hover:shadow-[0_0_15px_rgba(232,160,32,0.5)] font-sans font-extrabold text-[#0B1A2E] text-xs uppercase tracking-widest rounded shadow-md cursor-pointer transition-all duration-300"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>

          {/* Three smaller upcoming events cards in a row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((evt) => (
              <div
                key={evt.id}
                id={`mini-event-${evt.id}`}
                className="bg-[#12243A] border border-[#1A3A6B]/40 rounded-xl p-6 relative flex flex-col justify-between items-start text-left hover:border-[#E8A020]/40 duration-200"
              >
                <div>
                  <div className="flex items-start justify-between w-full">
                    <span className="font-mono text-[9px] bg-[#1A3A6B] text-[#4AADCF] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest">
                      {evt.type}
                    </span>
                    <div className="bg-[#1A3A6B]/50 px-2.5 py-1 rounded text-center border border-[#1A3A6B]/40 shrink-0 select-none">
                      <span className="font-mono text-[10px] text-[#E8A020] font-bold block leading-none">{evt.month}</span>
                      <span className="font-display text-sm font-extrabold text-white block mt-0.5 leading-none">{evt.day}</span>
                    </div>
                  </div>

                  <h4 className="font-display text-base font-bold text-white mt-6 uppercase leading-snug hover:text-[#E8A020] transition-colors">
                    {evt.title}
                  </h4>
                  <p className="font-sans text-xs text-[#B8CCE0] mt-3 leading-relaxed min-h-[50px]">
                    {evt.description.slice(0, 90)}...
                  </p>
                </div>

                <div className="w-full border-t border-[#1A3A6B]/30 pt-4 mt-6 flex flex-col gap-2 font-sans text-[11px] text-[#B8CCE0]/60">
                  <span className="flex items-center gap-1.5"><Calendar size={12} className="text-[#E8A020]" /> {evt.time}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={12} className="text-[#E8A020]" /> {evt.location.split('&')[0]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MASCOTS STRIP */}
      <section id="mascots-preview" className="py-24 bg-[#07111F] border-b border-[#1A3A6B]/30 relative overflow-hidden">
        {/* Subtle wavy vector background pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
          <svg width="100%" height="100%">
            <pattern id="riverPattern" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 0,20 Q 20,40 40,20 T 80,20 T 120,20" fill="none" stroke="white" strokeWidth="1" />
              <path d="M 0,50 Q 20,30 40,50 T 80,50 T 120,50" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#riverPattern)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest">
            CLUB SYMBOLS
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-white uppercase mt-3 mb-16">
            Meet the Herons.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MASCOTS.map((mascot, i) => (
              <div
                key={i}
                id={`mascot-card-${i}`}
                className="bg-[#12243A] border border-[#1A3A6B]/40 rounded-xl p-8 flex flex-col items-center text-center relative overflow-hidden group hover:border-[#4AADCF]/40 duration-300"
              >
                {/* Embedded subtle wave pattern background inside card */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1A3A6B]/15 to-transparent pointer-events-none" />

                {/* Illustrated Avatar Letter circle */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#12243A] to-[#1A3A6B] border-2 border-[#1A3A6B]/60 group-hover:border-[#E8A020]/80 flex items-center justify-center shadow-md transition-all duration-300 transform group-hover:scale-105 mb-6 select-none leading-none">
                  {getMascotIcon(mascot.avatarLetter, "h-9 w-9 text-[#4AADCF] group-hover:text-[#E8A020] transition-colors duration-300")}
                </div>

                <span className="font-mono text-[10px] text-[#E8A020] uppercase font-bold tracking-widest mb-1.5 block">
                  {mascot.department}
                </span>

                <h3 className="font-display text-lg font-bold text-white uppercase group-hover:text-[#4AADCF] duration-200">
                  {mascot.name}
                </h3>

                <p className="font-sans text-xs text-[#B8CCE0] mt-4 leading-relaxed line-clamp-3">
                  {mascot.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. JOIN CTA BANNER */}
      <section id="join-banner" className="py-24 bg-[#1A3A6B] relative overflow-hidden text-left">
        {/* Diagonal Wave Overlay Layer */}
        <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,0 L100,100 L0,100 Z" fill="#4AADCF" />
            <path d="M100,0 L100,100 L0,100 Z" fill="#0B1A2E" opacity="0.3" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <h2 className="font-display font-extrabold text-4xl md:text-5xl text-white uppercase tracking-tight leading-none leading-tight">
              Your Day One <br />
              <span className="text-[#E8A020]">starts here.</span>
            </h2>
            <p className="font-sans text-[#B8CCE0] text-base md:text-lg mt-5 max-w-2xl leading-relaxed font-medium">
              Join AWS Learning Club - Heron today. Gain hands-on exposure to cloud architecture, solve engineering tasks with experts, and soar past legacy limitations.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={() => onNavigate('join')}
                className="px-8 py-4 bg-[#E8A020] hover:bg-white hover:text-[#0B1A2E] hover:shadow-[0_0_20px_rgba(232,160,32,0.5)] font-sans font-extrabold text-[#0B1A2E] text-xs uppercase tracking-wider rounded-lg shadow-lg active:scale-[0.98] transition-all duration-300 cursor-pointer"
              >
                Apply as Member
              </button>
              <button
                onClick={() => onNavigate('join')}
                className="px-8 py-4 bg-transparent hover:bg-white/10 border border-white/30 font-sans font-extrabold text-white text-xs uppercase tracking-wider rounded-lg active:scale-[0.98] transition-all duration-300 cursor-pointer"
              >
                Join a Department
              </button>
            </div>
          </div>

          {/* Decorative Heron silhouette at the right */}
          <div className="lg:col-span-4 relative hidden lg:flex items-center justify-end select-none opacity-20 transform translate-y-6 pointer-events-none">
            <svg
              width="240"
              height="240"
              viewBox="0 0 100 100"
              fill="none"
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
            >
              {/* Soaring graceful origami heron silhouette style */}
              <path d="M 10,80 L 40,40 L 70,5 L 45,45 Z" fill="none" />
              <path d="M 40,40 L 90,30 L 45,45 Z" fill="none" />
              <path d="M 45,45 L 35,95 L 40,40" fill="none" />
              <circle cx="70" cy="5" r="1.5" fill="white" />
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}
