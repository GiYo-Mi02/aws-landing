import React, { useState } from 'react';
import { Calendar, MapPin, Tag, ArrowRight, CheckCircle2, Cloud, Sparkles, SlidersHorizontal, SquarePlay, BookOpenCheck, ChevronRight } from 'lucide-react';
import { EVENTS, PAST_EVENTS } from '../data';
import { Event } from '../types';

interface EventsViewProps {
  onNavigate: (page: string) => void;
}

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'Workshop', label: 'Workshops' },
  { id: 'Webinar', label: 'Webinars' },
  { id: 'Hackathon', label: 'Hackathons' },
  { id: 'General Assembly', label: 'General Assembly' }
];

// Helper to color tags dynamically
function getTypeBadgeStyles(type: string) {
  switch (type) {
    case 'Workshop':
      return 'bg-sky-500/10 text-[#4AADCF] border-sky-500/20';
    case 'Webinar':
      return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    case 'Hackathon':
      return 'bg-[#E8A020]/10 text-[#E8A020] border-[#E8A020]/20';
    case 'General Assembly':
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    default:
      return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  }
}

export default function EventsView({ onNavigate }: EventsViewProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [registeredEvent, setRegisteredEvent] = useState<string | null>(null);

  // Filter events (excluding featured event if filter is active, unless filter is 'all')
  const filteredEvents = activeFilter === 'all'
    ? EVENTS
    : EVENTS.filter(e => e.type === activeFilter);

  const featured = EVENTS.find(e => e.id === 'evt-f-1') || EVENTS[0];

  const handleRegister = (title: string) => {
    setRegisteredEvent(title);
    setTimeout(() => {
      setRegisteredEvent(null);
    }, 4000);
  };

  return (
    <div id="events-view" className="relative text-white overflow-hidden pt-16">
      {/* 4.1 HERO BANNER */}
      <section id="events-hero" className="relative min-h-[40vh] flex flex-col justify-center py-20 px-4 md:px-0 bg-[#0B1A2E] border-b border-[#1A3A6B]/30">
        <div className="absolute inset-0 bg-[#12243A]/15 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1A3A6B_0%,transparent_60%)] opacity-20 pointer-events-none animate-pulse duration-5000" />

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <nav id="breadcrumb" className="text-xs font-sans text-white/50 tracking-wide mb-4">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-[#E8A020] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="mx-2">›</span>
            <span className="text-[#B8CCE0]">Events</span>
          </nav>

          <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-tight max-w-4xl leading-tight">
            Explore, Learn <br />
            <span className="text-[#E8A020]">& Build.</span>
          </h1>
          <p className="font-sans text-sm md:text-base text-[#B8CCE0] mt-6 max-w-2xl leading-relaxed">
            Attend active hands-on workshops, webinars, technology syncs, and regional student hackathons designed to accelerate your deployment credentials.
          </p>
        </div>
      </section>

      {/* 4.1.1 EVENT FILTER BUTTON ROW */}
      <section id="events-filter-bar" className="bg-[#12243A]/40 border-b border-[#1A3A6B]/30 sticky top-16 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-4">
          <SlidersHorizontal size={14} className="text-[#4AADCF] shrink-0" />
          <span className="font-sans text-xs font-bold text-white/50 uppercase tracking-widest hidden md:inline-block">
            Filter:
          </span>
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar scroll-smooth">
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`filter-btn-${cat.id.replace(' ', '-')}`}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-4 py-1.5 font-sans font-bold text-[10px] md:text-xs uppercase tracking-wider rounded-md border duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#E8A020] text-[#0B1A2E] border-[#E8A020] font-extrabold'
                      : 'bg-[#12243A]/50 text-[#B8CCE0] border-[#1A3A6B]/20 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Premium Toast notification for registration */}
      {registeredEvent && (
        <div id="register-success-toast" className="fixed bottom-6 right-6 z-50 bg-[#12243A] border-2 border-emerald-500 p-5 rounded-xl shadow-2xl max-w-sm flex items-start gap-4 transition-all animate-bounce">
          <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={22} />
          <div className="text-left font-sans">
            <span className="font-bold text-sm text-white">Registration Successful!</span>
            <p className="text-xs text-[#B8CCE0] mt-1">
              You are officially registered for "{registeredEvent}". We have dispatched a confirmation receipt with login tokens to your email!
            </p>
          </div>
        </div>
      )}

      {/* 4.2 FEATURED EVENT CARD (Shown if 'all' or matches the hackathon filter) */}
      {(activeFilter === 'all' || activeFilter === 'Hackathon') && (
        <section id="featured-event-block" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest block text-left mb-6">
            FEATURED EVENT
          </span>
          <div className="bg-[#1A3A6B] border border-[#4AADCF]/40 rounded-2xl overflow-hidden shadow-2xl relative">
            {/* Background wave texture lines styling */}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B1A2E]/20 to-transparent pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Date Box Block (Left) */}
              <div className="lg:col-span-3 bg-[#12243A]/80 p-8 flex flex-col justify-center items-center text-center border-b lg:border-b-0 lg:border-r border-[#1A3A6B]/50">
                <span className="font-mono text-xs text-[#E8A020] tracking-widest uppercase font-black">
                  {featured.month}
                </span>
                <span className="font-display text-7xl md:text-8xl font-black text-white mt-1 leading-none">
                  {featured.day}
                </span>
                <span className="font-sans text-xs text-[#B8CCE0] tracking-wide mt-2">
                  Summer {featured.year}
                </span>
                <span className="font-mono text-[9px] bg-[#E8A020] text-[#0B1A2E] font-bold px-2.5 py-0.5 rounded uppercase mt-4 tracking-wider">
                  BIGGEST EVENT
                </span>
              </div>

              {/* Event detail block (Center) */}
              <div className="lg:col-span-6 p-8 md:p-10 text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Tag size={13} className="text-[#E8A020]" />
                    <span className="font-mono text-[10px] text-[#4AADCF] font-bold uppercase tracking-widest">
                      {featured.type}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white uppercase mt-4 leading-tight">
                    {featured.title}
                  </h3>
                  <p className="font-sans text-sm text-[#B8CCE0] mt-4 leading-relaxed">
                    {featured.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[#1A3A6B]/20">
                  <div className="w-10 h-10 rounded-full bg-[#12243A] border border-[#E8A020]/20 flex items-center justify-center font-display font-bold text-xs">
                    {featured.speaker?.avatarInitials}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-sans text-xs font-bold text-white">
                      Host: {featured.speaker?.name}
                    </span>
                    <span className="font-sans text-[10.5px] text-[#B8CCE0]/50">
                      {featured.speaker?.role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Registration and Metadata details (Right) */}
              <div className="lg:col-span-3 bg-[#0B1A2E]/40 p-8 md:p-10 flex flex-col justify-between items-start text-left border-t lg:border-t-0 lg:border-l border-[#1A3A6B]/50">
                <div className="space-y-4 w-full">
                  <span className="font-sans text-[10px] text-[#B8CCE0]/40 uppercase tracking-wider font-extrabold block">
                    EVENT DETAILS
                  </span>
                  
                  <div className="flex items-start gap-2.5 font-sans text-xs text-[#B8CCE0]">
                    <Calendar size={14} className="text-[#E8A020] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">Time Sync:</span>
                      <span>{featured.time}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 font-sans text-xs text-[#B8CCE0]">
                    <MapPin size={14} className="text-[#E8A020] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">Venue Location:</span>
                      <span>{featured.location}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleRegister(featured.title)}
                  className="w-full mt-8 py-4 bg-[#E8A020] hover:bg-white hover:text-[#0B1A2E] hover:shadow-[0_0_20px_rgba(232,160,32,0.6)] font-sans font-extrabold text-[#0B1A2E] text-xs uppercase tracking-wider rounded-lg shadow-lg transition-all duration-300 cursor-pointer text-center"
                >
                  Register Now
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4.3 UPCOMING UN-FEATURED EVENTS */}
      <section id="upcoming-events-grid" className="py-12 bg-[#12243A]/10 border-t border-[#1A3A6B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left mb-12">
            <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest">
              UPCOMING SESSIONS {activeFilter !== 'all' ? `— ${activeFilter}s` : ''}
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-3xl text-white uppercase mt-3">
              Scheduled Labs & Assemblies
            </h2>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="py-20 text-center bg-[#12243A]/30 border border-[#1A3A6B]/30 rounded-xl max-w-lg mx-auto">
              <Calendar size={44} className="text-[#E8A020] mx-auto opacity-40 mb-4 animate-bounce" />
              <h3 className="font-display text-lg font-bold">No upcoming {activeFilter.toLowerCase()}s found</h3>
              <p className="font-sans text-xs text-[#B8CCE0] mt-2 px-6">
                All scheduled events for this filter are completed. Please head over to past events recap or adjust filters to explore further.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((evt) => (
                <div
                  key={evt.id}
                  id={`upcoming-evt-${evt.id}`}
                  className="bg-[#12243A] border border-[#1A3A6B]/40 rounded-xl p-8 relative flex flex-col justify-between items-start text-left hover:shadow-xl hover:shadow-[#1a3a6b]/10 hover:border-[#E8A020]/30 transition-all duration-300 group"
                >
                  {/* Subtle hover gold line accent */}
                  <div className="absolute top-0 left-0 w-0 group-hover:w-full h-1 bg-[#E8A020] transition-all duration-300" />

                  <div className="w-full">
                    {/* Header Row */}
                    <div className="flex items-start justify-between w-full">
                      <span className={`font-mono text-[9px] px-2.5 py-1 rounded border uppercase font-bold tracking-widest ${getTypeBadgeStyles(evt.type)}`}>
                        {evt.type}
                      </span>
                      <div className="bg-[#1A3A6B]/50 px-2.5 py-1.5 rounded text-center border border-[#1A3A6B]/30 shrink-0 select-none">
                        <span className="font-mono text-[9.5px] text-[#E8A020] font-bold block leading-none">{evt.month}</span>
                        <span className="font-display text-base font-extrabold text-white block mt-0.5 leading-none">{evt.day}</span>
                      </div>
                    </div>

                    <h3 className="font-display text-base font-bold text-white mt-6 uppercase leading-snug group-hover:text-[#E8A020] duration-200">
                      {evt.title}
                    </h3>

                    <p className="font-sans text-xs text-[#B8CCE0] mt-3 leading-relaxed min-h-[50px]">
                      {evt.description}
                    </p>
                  </div>

                  {/* Metadata and Details Trigger */}
                  <div className="w-full border-t border-[#1A3A6B]/30 pt-4 mt-8 flex flex-col gap-2 font-sans text-[11px] text-[#B8CCE0]/60">
                    <span className="flex items-center gap-1.5"><Calendar size={13} className="text-[#E8A020]" /> {evt.time}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={13} className="text-[#E8A020]" /> {evt.location}</span>
                    
                    <button
                      onClick={() => handleRegister(evt.title)}
                      className="flex items-center gap-1.5 font-sans font-bold text-[#E8A020] hover:text-[#FFB733] transition-colors mt-4 text-[11px] uppercase tracking-wider cursor-pointer border-none bg-none p-0"
                    >
                      View Details & Register <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4.4 PAST EVENTS SLIDER */}
      <section id="past-events" className="py-24 bg-[#0B1A2E] border-t border-b border-[#1A3A6B]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="mb-12">
            <span className="font-display font-medium text-[#4AADCF] text-xs uppercase tracking-widest">
              HISTORY LOCK
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-3xl text-white uppercase mt-3">
              Past Event Recaps
            </h2>
          </div>

          {/* Horizontal scroll container */}
          <div id="past-scroll-row" className="flex items-stretch gap-6 overflow-x-auto py-4 no-scrollbar scroll-smooth">
            {PAST_EVENTS.map((pe) => (
              <div
                key={pe.id}
                id={`past-evt-${pe.id}`}
                className="bg-[#12243A]/45 border border-[#1A3A6B]/30 rounded-xl p-6 min-w-[280px] md:min-w-[340px] max-w-sm flex flex-col justify-between items-start opacity-75 hover:opacity-100 duration-200 text-left shrink-0"
              >
                <div>
                  <span className="font-mono text-[9px] text-white/40 tracking-wider font-extrabold block mb-3">
                    COMPLETED • {pe.date}
                  </span>
                  <h4 className="font-display text-sm font-bold text-white/80 uppercase tracking-wide leading-snug">
                    {pe.title}
                  </h4>
                </div>

                <a
                  href="#recap-link"
                  onClick={(e) => { e.preventDefault(); handleRegister(pe.title + " (Recap Request)"); }}
                  className="flex items-center gap-1 text-[11px] font-sans font-bold text-[#4AADCF] hover:text-[#E8A020] duration-200 mt-6 uppercase tracking-wider"
                >
                  Recap & Materials <ArrowRight size={12} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 MEETUP PLATFORM CROSS CALLOUT */}
      <section id="meetup-callout-block" className="py-20 bg-[#12243A]/10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-[#12243A] border-2 border-dashed border-[#1A3A6B] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-left">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={16} className="text-[#E8A020]" />
                <span className="font-sans text-[11px] text-[#E8A020] uppercase font-black tracking-widest">
                  COMMURITY HUB OVERLAY
                </span>
              </div>
              <h3 className="font-display text-xl md:text-2xl font-extrabold text-white uppercase leading-snug">
                Meetup Integration Hub
              </h3>
              <p className="font-sans text-xs md:text-sm text-[#B8CCE0] mt-3 leading-relaxed">
                All open hackathons, webinars, general assemblies, and mixer barbecues are double-listed on our university Meetup page! Head over to subscribe to real-time calendar reminders and event checklists.
              </p>
            </div>

            <button
              onClick={() => handleRegister("Meetup Community Join Request")}
              className="px-6 py-4 bg-[#E8A020] hover:bg-white hover:text-[#0B1A2E] hover:shadow-[0_0_20px_rgba(232,160,32,0.6)] font-sans font-extrabold text-[#0B1A2E] text-xs uppercase tracking-widest rounded-lg shadow-lg shrink-0 transition-all duration-300 cursor-pointer"
            >
              Join on Meetup →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
