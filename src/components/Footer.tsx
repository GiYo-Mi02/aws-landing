import React from 'react';
import { Facebook, Instagram, Linkedin, Github, Calendar, Mail, MapPin, GraduationCap } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (id: string) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="app-footer" className="bg-[#07111F] border-t border-[#1A3A6B]/40 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative ocean depth background radial gradient */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(circle_at_center,#1A3A6B_0%,transparent_80%)] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div id="footer-grid" className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12">
          {/* Column 1: Branding and Socials */}
          <div id="footer-branding-column" className="flex flex-col items-center md:items-start text-center md:text-left gap-5">
            <Logo size={56} showText={true} />
            <p className="font-sans text-sm text-[#B8CCE0] max-w-sm leading-relaxed">
              Rising above the cloud. Introducing enterprise cloud innovation, real-world DevOps mentoring, and continuous building to the next generation of engineers.
            </p>
            {/* Social Icons row */}
            <div id="footer-social-icons" className="flex items-center gap-4 mt-2">
              <a
                href="#facebook"
                aria-label="Facebook Link"
                className="w-10 h-10 rounded-full bg-[#12243A] border border-[#1A3A6B]/40 hover:border-[#E8A020] hover:text-[#E8A020] text-[#B8CCE0] flex items-center justify-center transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#instagram"
                aria-label="Instagram Link"
                className="w-10 h-10 rounded-full bg-[#12243A] border border-[#1A3A6B]/40 hover:border-[#E8A020] hover:text-[#E8A020] text-[#B8CCE0] flex items-center justify-center transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn Link"
                className="w-10 h-10 rounded-full bg-[#12243A] border border-[#1A3A6B]/40 hover:border-[#E8A020] hover:text-[#E8A020] text-[#B8CCE0] flex items-center justify-center transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#github"
                aria-label="GitHub Link"
                className="w-10 h-10 rounded-full bg-[#12243A] border border-[#1A3A6B]/40 hover:border-[#E8A020] hover:text-[#E8A020] text-[#B8CCE0] flex items-center justify-center transition-all duration-300"
              >
                <Github size={18} />
              </a>
              <a
                href="#meetup"
                aria-label="Meetup Link"
                className="w-10 h-10 rounded-full bg-[#12243A] border border-[#1A3A6B]/40 hover:border-[#E8A020] hover:text-[#E8A020] text-[#B8CCE0] flex items-center justify-center transition-all duration-300"
              >
                <Calendar size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div id="footer-links-column" className="flex flex-col items-center md:items-start text-center md:text-left gap-5">
            <h3 className="font-display text-sm font-extrabold tracking-wider text-white uppercase border-b-2 border-[#1A3A6B] pb-2 w-32">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3 font-sans text-sm">
              <li>
                <button
                  onClick={() => handleLinkClick('home')}
                  className="text-[#B8CCE0] hover:text-[#E8A020] duration-200 cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('about')}
                  className="text-[#B8CCE0] hover:text-[#E8A020] duration-200 cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('departments')}
                  className="text-[#B8CCE0] hover:text-[#E8A020] duration-200 cursor-pointer"
                >
                  Departments
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('events')}
                  className="text-[#B8CCE0] hover:text-[#E8A020] duration-200 cursor-pointer"
                >
                  Events
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('faq')}
                  className="text-[#B8CCE0] hover:text-[#E8A020] duration-200 cursor-pointer"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('join')}
                  className="text-[#B8CCE0] hover:text-[#E8A020] duration-200 cursor-pointer"
                >
                  Apply
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div id="footer-contact-column" className="flex flex-col items-center md:items-start text-center md:text-left gap-5">
            <h3 className="font-display text-sm font-extrabold tracking-wider text-white uppercase border-b-2 border-[#1A3A6B] pb-2 w-32 font-medium">
              Get In Touch
            </h3>
            <ul className="flex flex-col gap-4 font-sans text-sm text-[#B8CCE0] list-none p-0 m-0">
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Mail size={16} className="text-[#4_AAD_CF] text-[#4AADCF] shrink-0" />
                <a href="mailto:heron@awslearningclub.org" className="hover:text-white duration-200">
                  heron@awslearningclub.org
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <MapPin size={16} className="text-[#4_AAD_CF] text-[#4AADCF] shrink-0" />
                <span className="leading-snug">
                  Department of IT Labs, Science Hall
                </span>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <GraduationCap size={16} className="text-[#4_AAD_CF] text-[#4AADCF] shrink-0" />
                <span>
                  University of Technology Campus
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div id="footer-bottom" className="pt-8 mt-4 border-t border-[#1A3A6B]/30 flex flex-col sm:flex-row items-center justify-between text-[#B8CCE0]/60 text-xs">
          <p className="text-center sm:text-left mb-2 sm:mb-0">
            &copy; {currentYear} AWS Learning Club – Heron. All Rights Reserved.
          </p>
          <p className="flex items-center gap-2">
            <span>Powered by Students. Recognized by AWS.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
