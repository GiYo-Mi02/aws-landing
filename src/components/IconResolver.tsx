import React from 'react';
import { 
  Cloud, 
  Cpu, 
  Globe, 
  Database, 
  Plug, 
  Lightbulb, 
  Rocket, 
  Eye, 
  Users, 
  Award,
  Palette,
  Sparkles,
  ChevronRight,
  ChevronDown,
  PenTool
} from 'lucide-react';

interface IconProps {
  className?: string;
  size?: number;
}

/**
 * Resolves standard Lucide icons for each SBD Specialization Department
 */
export function getDeptIcon(id: string, className = "h-8 w-8 text-[#4AADCF]") {
  const iconId = id.toLowerCase();
  switch (iconId) {
    case 'cloud':
      return <Cloud className={className} />;
    case 'ai':
      return <Cpu className={className} />;
    case 'web':
      return <Globe className={className} />;
    case 'data':
      return <Database className={className} />;
    case 'iot':
      return <Plug className={className} />;
    case 'entrepreneurship':
      return <Lightbulb className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

/**
 * Resolves standard Lucide icons for the About Preview Tiles
 */
export function getTileIcon(title: string, className = "h-8 w-8 text-[#E8A020]") {
  const cleanTitle = title.toLowerCase();
  switch (cleanTitle) {
    case 'mission':
      return <Rocket className={className} />;
    case 'vision':
      return <Eye className={className} />;
    case 'community':
      return <Users className={className} />;
    case 'impact':
      return <Award className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

/**
 * Resolves standard Lucide icons for the Mascot profiles
 */
export function getMascotIcon(avatarLetter: string, className = "h-10 w-10 text-[#4AADCF]") {
  // Matches based on the original emoji configuration
  if (avatarLetter.includes('☁') || avatarLetter.includes('cloud')) {
    return <Cloud className={className} />;
  }
  if (avatarLetter.includes('🤖') || avatarLetter.includes('bot') || avatarLetter.includes('ai')) {
    return <Cpu className={className} />;
  }
  if (avatarLetter.includes('🎨') || avatarLetter.includes('palette') || avatarLetter.includes('web')) {
    return <Palette className={className} />;
  }
  return <Sparkles className={className} />;
}
