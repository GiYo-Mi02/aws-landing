import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import DepartmentsView from './components/DepartmentsView';
import EventsView from './components/EventsView';
import FaqView from './components/FaqView';
import JoinView from './components/JoinView';

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');

  // Sync scroll on mount/navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activePage]);

  // Page switcher
  const renderActiveView = () => {
    switch (activePage) {
      case 'home':
        return <HomeView onNavigate={setActivePage} />;
      case 'about':
        return <AboutView onNavigate={setActivePage} />;
      case 'departments':
        return <DepartmentsView onNavigate={setActivePage} />;
      case 'events':
        return <EventsView onNavigate={setActivePage} />;
      case 'faq':
        return <FaqView onNavigate={setActivePage} />;
      case 'join':
        return <JoinView onNavigate={setActivePage} />;
      default:
        return <HomeView onNavigate={setActivePage} />;
    }
  };

  return (
    <div id="app-root-wrapper" className="min-h-screen bg-[#0B1A2E] flex flex-col justify-between font-sans relative antialiased selección-none">
      {/* Dynamic continuous decorative background glow */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-[radial-gradient(circle_at_top,#1A3A6B_0%,transparent_75%)] opacity-20 pointer-events-none z-0" />

      {/* Header Backdrops */}
      <Navbar activePage={activePage} onNavigate={setActivePage} />

      {/* Transitions area wrapper */}
      <main id="main-content-flow" className="flex-grow z-10 w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="w-full"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Block */}
      <Footer onNavigate={setActivePage} />
    </div>
  );
}
