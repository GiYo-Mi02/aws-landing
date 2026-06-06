import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export default function Logo({ className = '', size = 44, showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`} style={{ height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-md"
      >
        {/* Definitions for paths, shadows, gradients and text curves */}
        <defs>
          <radialGradient id="skyGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#81D4FA" />
            <stop offset="60%" stopColor="#0288D1" />
            <stop offset="100%" stopColor="#01579B" />
          </radialGradient>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD54F" />
            <stop offset="50%" stopColor="#E8A020" />
            <stop offset="100%" stopColor="#FF8F00" />
          </linearGradient>
          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E0F7FA" />
            <stop offset="50%" stopColor="#4FC3F7" />
            <stop offset="100%" stopColor="#0288D1" />
          </linearGradient>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1A3A6B" />
            <stop offset="50%" stopColor="#12243A" />
            <stop offset="100%" stopColor="#0B1A2E" />
          </linearGradient>

          {/* Paths for text curving */}
          {/* Top arch for "AWS LEARNING CLUB" */}
          <path id="chordTop" d="M 24 100 A 76 76 0 1 1 176 100" fill="none" />
          {/* Bottom arch for "HERON" */}
          <path id="chordBottom" d="M 176 100 A 76 76 0 0 1 24 100" fill="none" />
        </defs>

        {/* Outer White Border Ring */}
        <circle cx="100" cy="100" r="98" fill="white" stroke="#E8A020" strokeWidth="2" />

        {/* Brand Dark Navy Ring */}
        <circle cx="100" cy="100" r="92" fill="url(#ringGrad)" />

        {/* Main Inner Circular Artwork Window */}
        <circle cx="100" cy="100" r="68" fill="url(#skyGrad)" stroke="white" strokeWidth="3" />

        {/* Background Sandy Coast Shoreline & Mountains */}
        <path d="M 32 120 C 60 120, 80 135, 100 130 C 130 120, 150 115, 168 120 L 168 140 L 32 140 Z" fill="#FFE082" opacity="0.9" />
        <path d="M 100 130 C 120 122, 140 112, 168 120 L 168 135 L 100 135 Z" fill="#4CAF50" opacity="0.8" /> {/* Greenery on coast */}

        {/* Golden Sun setting / rising */}
        <circle cx="135" cy="85" r="14" fill="url(#goldGrad)" />
        <circle cx="135" cy="85" r="20" fill="#FFEB3B" opacity="0.3" />

        {/* Ocean Waves */}
        <path
          d="M 32 135 C 50 125, 70 122, 90 132 C 110 142, 130 132, 145 125 C 158 120, 163 125, 168 135 L 168 168 L 32 168 Z"
          fill="url(#waveGrad)"
        />
        {/* Secondary wave crest */}
        <path
          d="M 32 145 C 55 137, 75 145, 100 142 C 125 138, 145 146, 168 140 L 168 168 L 32 168 Z"
          fill="#0097A7"
          opacity="0.6"
        />

        {/* Text on Circular Band: AWS LEARNING CLUB (along top) */}
        <text fill="white" fontSize="13.5" fontWeight="bold" fontFamily="system-ui, sans-serif" letterSpacing="2.5">
          <textPath href="#chordTop" startOffset="50%" textAnchor="middle">
            AWS LEARNING CLUB
          </textPath>
        </text>

        {/* Text on Circular Band: HERON (along bottom, reversed direction) */}
        <text fill="#E8A020" fontSize="17px" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="4">
          <textPath href="#chordBottom" startOffset="50%" textAnchor="middle" dominantBaseline="hanging">
            HERON
          </textPath>
        </text>

        {/* Graceful White Heron (Centered Foreground) */}
        <g id="heron-soaring">
          {/* Wing Left - expansive, soaring */}
          <path
            d="M 100 120 C 70 115, 45 92, 35 72 C 30 62, 31 52, 38 50 C 45 48, 55 58, 68 70 C 80 82, 92 100, 100 110 Z"
            fill="white"
            stroke="#1A3A6B"
            strokeWidth="1.5"
          />
          {/* Feathers highlights left */}
          <path d="M 40 68 C 48 78, 58 88, 70 96" stroke="#4FC3F7" strokeWidth="1" strokeLinecap="round" />
          <path d="M 48 60 C 58 72, 68 82, 80 90" stroke="#4FC3F7" strokeWidth="1" strokeLinecap="round" />

          {/* Wing Right - expansive, rising */}
          <path
            d="M 100 120 C 130 115, 155 92, 165 72 C 170 62, 169 52, 162 50 C 155 48, 145 58, 132 70 C 120 82, 108 100, 100 110 Z"
            fill="white"
            stroke="#1A3A6B"
            strokeWidth="1.5"
          />
          {/* Feathers highlights right */}
          <path d="M 160 68 C 152 78, 142 88, 130 96" stroke="#4FC3F7" strokeWidth="1" strokeLinecap="round" />
          <path d="M 152 60 C 142 72, 132 82, 120 90" stroke="#4FC3F7" strokeWidth="1" strokeLinecap="round" />

          {/* Heron Body & Curve of Neck */}
          <path
            d="M 100 135 C 90 120, 92 90, 102 82 C 108 78, 115 80, 118 72 C 120 66, 115 58, 128 54 C 124 64, 114 68, 110 74 C 106 82, 106 100, 110 115 L 112 135 Z"
            fill="white"
            stroke="#1A3A6B"
            strokeWidth="1"
          />

          {/* Golden Sharp Beak (reaches out gracefully) */}
          <path d="M 125 55 L 164 45 L 126 59 Z" fill="url(#goldGrad)" stroke="#E8A020" strokeWidth="0.5" />

          {/* Eye - bright anime-tech style (cyan pupil, reflecting look) */}
          <ellipse cx="120" cy="56" rx="2" ry="3.5" fill="#1A3A6B" />
          <circle cx="119.5" cy="55" r="0.8" fill="white" />
          <path d="M 117 52 C 120 49, 123 52, 125 55" stroke="#E8A020" strokeWidth="1" fill="none" /> {/* head feather plume */}
        </g>

        {/* Extra Water Splash waves at very bottom of inner loop */}
        <path d="M 60 145 Q 80 135, 100 145 Q 120 155, 140 145" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        <path d="M 75 152 Q 100 144, 125 152" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className="font-serif font-black tracking-tighter text-white leading-none text-base md:text-lg uppercase">
            AWS <span className="text-[#E8A020]">Heron</span>
          </span>
          <span className="font-sans font-bold text-[9px] md:text-[10px] text-[#4AADCF] tracking-[0.22em] uppercase leading-none mt-1">
            Learning Club
          </span>
        </div>
      )}
    </div>
  );
}
