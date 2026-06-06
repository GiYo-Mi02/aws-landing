import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

interface NavbarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'departments', label: 'Departments' },
  { id: 'events', label: 'Events' },
  { id: 'faq', label: 'FAQ' },
  { id: 'join', label: 'Join' }
];

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav 
        id="navbar-container"
        className="fixed top-0 left-0 w-full z-50 bg-[#0B1A2E]/80 backdrop-blur-md border-b border-[#1A3A6B]/50 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left aligned circular logo */}
            <div 
              id="navbar-logo"
              className="cursor-pointer flex items-center" 
              onClick={() => handleLinkClick('home')}
            >
              <Logo size={44} showText={true} />
            </div>

            {/* Desktop Navigation Links */}
            <div id="desktop-nav-links" className="hidden md:flex items-center gap-1 bg-[#12243A]/40 px-2 py-1.5 rounded-full border border-[#1A3A6B]/30">
              {NAV_LINKS.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    onClick={() => handleLinkClick(link.id)}
                    className={`relative px-4 py-1.5 text-xs lg:text-sm font-sans font-medium tracking-wide rounded-full transition-colors duration-200 cursor-pointer ${
                      isActive 
                        ? 'text-white' 
                        : 'text-[#B8CCE0] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavBg"
                        id="active-nav-bg-indicator"
                        className="absolute inset-0 bg-[#1A3A6B] rounded-full -z-10"
                        transition={{ duration: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                    {link.label}
                  </button>
                );
              })}
            </div>

            {/* CTA Button */}
            <div id="navbar-cta" className="hidden md:block">
              <button
                id="apply-pill-btn-desktop"
                onClick={() => handleLinkClick('join')}
                className="group flex items-center gap-2 px-5 py-2.5 hover:scale-[1.03] active:scale-[0.98] bg-[#E8A020] font-sans font-extrabold text-[#0B1A2E] text-xs uppercase tracking-wider rounded-full shadow-lg shadow-[#E8A020]/10 hover:shadow-[0_0_20px_rgba(232,160,32,0.6)] hover:bg-white transition-all duration-300 cursor-pointer"
              >
                Apply Now
                <ArrowRight size={14} className="group-hover:translate-x-1 duration-200" />
              </button>
            </div>

            {/* Mobile Hamburger Trigger */}
            <div id="mobile-nav-toggle" className="md:hidden">
              <button
                id="hamburger-btn"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-[#B8CCE0] hover:text-white focus:outline-none cursor-pointer"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hamburger Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#0B1A2E] md:hidden pt-20"
          >
            {/* Subtle decorative elements for the drawer */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,#1A3A6B_0%,transparent_70%)] opacity-30 pointer-events-none" />
            
            <div id="mobile-drawer-content" className="flex flex-col items-center justify-between h-[80vh] px-6 py-12">
              <div className="flex flex-col items-center gap-6 w-full">
                {NAV_LINKS.map((link, i) => {
                  const isActive = activePage === link.id;
                  return (
                    <motion.button
                      key={link.id}
                      id={`mobile-nav-link-${link.id}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => handleLinkClick(link.id)}
                      className="w-full text-center py-3"
                    >
                      <span className={`font-display text-2xl font-bold tracking-wider uppercase ${
                        isActive 
                          ? 'text-[#E8A020] border-b-2 border-[#E8A020] pb-1' 
                          : 'text-white/80 hover:text-white'
                      }`}>
                        {link.label}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <motion.div 
                id="mobile-drawer-cta"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-full flex justify-center"
              >
                <button
                  id="apply-pill-btn-mobile"
                  onClick={() => handleLinkClick('join')}
                  className="w-full max-w-xs flex items-center justify-center gap-2.5 px-6 py-4 bg-[#E8A020] hover:bg-white active:scale-[0.98] font-sans font-extrabold text-[#0B1A2E] text-sm uppercase tracking-wider rounded-full shadow-xl shadow-[#E8A020]/20 hover:shadow-[0_0_20px_rgba(232,160,32,0.6)] transition-all duration-300 cursor-pointer"
                >
                  Apply Now
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
