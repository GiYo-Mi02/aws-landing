export interface Mascot {
  name: string;
  department: string;
  bio: string;
  avatarLetter: string;
}

export interface Department {
  id: string;
  name: string;
  emoji: string;
  description: string;
  longDescription: string;
  skills: string[];
  whoItIsFor: string;
  accentColor: string; // Tailwind class color or color code
}

export interface Officer {
  name: string;
  role: string;
  department: string;
  initials: string;
}

export interface Event {
  id: string;
  title: string;
  type: 'Workshop' | 'Webinar' | 'Hackathon' | 'General Assembly' | 'Social';
  date: string;
  day: string;
  month: string;
  year: string;
  time: string;
  location: string;
  description: string;
  speaker?: {
    name: string;
    role: string;
    avatarInitials: string;
  };
  link?: string;
  departmentId?: string;
}

export interface PastEvent {
  id: string;
  title: string;
  date: string;
  recapUrl: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface Office {
  name: string;
  description: string;
  iconName: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'membership' | 'events';
}

export interface Testimonial {
  name: string;
  details: string;
  quote: string;
  departmentTag: string;
}
