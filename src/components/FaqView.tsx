import React, { useState } from 'react';
import { ChevronDown, MessageSquare, Send, Mail, HelpCircle, Check, MapPin, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';

interface FaqViewProps {
  onNavigate: (page: string) => void;
}

export default function FaqView({ onNavigate }: FaqViewProps) {
  // Store array of indices representing currently expanded items
  const [expandedIndices, setExpandedIndices] = useState<string[]>([]);
  const [chatSuccess, setChatSuccess] = useState(false);

  const toggleAccordion = (id: string) => {
    if (expandedIndices.includes(id)) {
      setExpandedIndices(expandedIndices.filter(item => item !== id));
    } else {
      setExpandedIndices([...expandedIndices, id]);
    }
  };

  const handleChatJoin = () => {
    setChatSuccess(true);
    setTimeout(() => setChatSuccess(false), 3000);
  };

  // Split FAQs into columns based on their category
  const membershipFaqs = FAQS.filter(f => f.category === 'membership');
  const eventsFaqs = FAQS.filter(f => f.category === 'events');

  return (
    <div id="faq-view" className="relative text-white overflow-hidden pt-16">
      {/* 5.1 HERO BANNER */}
      <section id="faq-hero" className="relative min-h-[40vh] flex flex-col justify-center py-20 px-4 md:px-0 bg-[#0B1A2E] border-b border-[#1A3A6B]/30">
        <div className="absolute inset-0 bg-[#12243A]/15 pointer-events-none" />
        <div className="absolute top-10 right-1/4 w-80 h-80 rounded-full bg-[#1A3A6B]/15 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <nav id="breadcrumb" className="text-xs font-sans text-white/50 tracking-wide mb-4">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-[#E8A020] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="mx-2">›</span>
            <span className="text-[#B8CCE0]">FAQ</span>
          </nav>

          <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-3xl text-white uppercase tracking-tight max-w-4xl leading-tight font-medium">
            Got Questions? <br />
            <span className="text-[#E8A020]">We've Got Answers.</span>
          </h1>
          <p className="font-sans text-xs md:text-sm text-[#B8CCE0] mt-6 max-w-2xl leading-relaxed">
            AWS Learning Club - Heron is open to all actively enrolled student majors on campus. No prior coding or cloud background needed.
          </p>
        </div>
      </section>

      {/* 5.2 FAQ GRID ACCORDION */}
      <section id="faq-accordion-section" className="py-24 bg-[#0B1A2E] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Column: Membership & Applications */}
            <div id="membership-faqs-col" className="space-y-6 text-left">
              <div className="flex items-center gap-3.5 mb-6 border-b border-[#1A3A6B]/40 pb-3">
                <HelpCircle className="text-[#E8A020]" size={20} />
                <h2 className="font-display text-sm font-black text-white uppercase tracking-wider">
                  Membership & SBD Application
                </h2>
              </div>

              {membershipFaqs.map((faq, i) => {
                const itemId = `members-${i}`;
                const isExpanded = expandedIndices.includes(itemId);

                return (
                  <div
                    key={itemId}
                    id={`faq-item-${itemId}`}
                    className="bg-[#12243A] border border-[#1A3A6B]/40 rounded-xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      id={`faq-trigger-${itemId}`}
                      onClick={() => toggleAccordion(itemId)}
                      className="w-full flex items-center justify-between p-5 text-left font-sans font-bold text-sm text-white select-none cursor-pointer hover:bg-[#12243A]/65"
                    >
                      <span className="font-display font-bold leading-snug">{faq.question}</span>
                      <motion.div
                        id={`faq-chevron-${itemId}`}
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        className="text-[#E8A020] shrink-0 ml-4 h-5 w-5 flex items-center justify-center"
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={`faq-content-${itemId}`}
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="p-5 pt-0 border-t border-[#1A3A6B]/20 font-sans text-xs text-[#B8CCE0] leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Events & Department questions */}
            <div id="events-faqs-col" className="space-y-6 text-left">
              <div className="flex items-center gap-3.5 mb-6 border-b border-[#1A3A6B]/40 pb-3">
                <Send className="text-[#4_AAD_CF] text-[#4AADCF]" size={20} />
                <h2 className="font-display text-sm font-black text-white uppercase tracking-wider">
                  Events, Formats & Scheduling
                </h2>
              </div>

              {eventsFaqs.map((faq, i) => {
                const itemId = `events-${i}`;
                const isExpanded = expandedIndices.includes(itemId);

                return (
                  <div
                    key={itemId}
                    id={`faq-item-${itemId}`}
                    className="bg-[#12243A] border border-[#1A3A6B]/40 rounded-xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      id={`faq-trigger-${itemId}`}
                      onClick={() => toggleAccordion(itemId)}
                      className="w-full flex items-center justify-between p-5 text-left font-sans font-bold text-sm text-white select-none cursor-pointer hover:bg-[#12243A]/65"
                    >
                      <span className="font-display font-bold leading-snug">{faq.question}</span>
                      <motion.div
                        id={`faq-chevron-${itemId}`}
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        className="text-[#E8A020] shrink-0 ml-4 h-5 w-5 flex items-center justify-center"
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={`faq-content-${itemId}`}
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="p-5 pt-0 border-t border-[#1A3A6B]/20 font-sans text-xs text-[#B8CCE0] leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* 5.3 STILL HAVE QUESTIONS BANNER */}
      <section id="faq-chat-cta" className="py-24 bg-[#12243A]/10 border-t border-[#1A3A6B]/30 text-center relative">
        <div className="max-w-4xl mx-auto px-4 z-10 relative">
          <span className="font-display font-bold text-[#4AADCF] text-xs uppercase tracking-widest">
            STILL HAVE QUESTIONS?
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-3xl text-white uppercase mt-4">
            Connect With Leaders
          </h2>
          <p className="font-sans text-xs text-[#B8CCE0] max-w-md mx-auto mt-4 leading-relaxed">
            If you need help resolving application bottlenecks or want custom academic guidance, our student managers are completely reachable!
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <a
              href="mailto:heron@awslearningclub.org"
              className="flex items-center gap-2 px-6 py-3.5 bg-[#E8A020] hover:bg-white hover:text-[#0B1A2E] hover:shadow-[0_0_20px_rgba(232,160,32,0.6)] font-sans font-extrabold text-[#0B1A2E] text-xs uppercase tracking-widest rounded-lg transition-all duration-300 cursor-pointer"
            >
              <Mail size={14} /> Contact Us
            </a>
            
            <button
              onClick={handleChatJoin}
              className="flex items-center gap-2 px-6 py-3.5 bg-transparent hover:bg-white/10 active:scale-[0.98] border border-white/30 font-sans font-bold text-white text-xs uppercase tracking-widest rounded-lg transition-all duration-300 cursor-pointer"
            >
              <MessageSquare size={14} /> Join our Group Chat
            </button>
          </div>

          <AnimatePresence>
            {chatSuccess && (
              <motion.div
                id="chat-success-toast"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6 p-4 bg-[#12243A] border border-emerald-500/50 rounded-lg inline-flex items-center gap-3 text-xs max-w-sm"
              >
                <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-[#0B1A2E] shrink-0">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="text-[#B8CCE0] font-sans">
                  Discord invitation linked! Redirecting you to our digital campus channels.
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
