import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { ScanPortfolioQR } from './components/ScanPortfolioQR';
import { Footer } from './components/Footer';
import { portfolioData, type SectionId } from './data/portfolioData';

function resolveSectionFromHash(hash: string): SectionId {
  const normalized = hash.replace(/^#/, '').toLowerCase();
  if (normalized === 'top' || normalized === 'home') return 'home';
  const match = portfolioData.navigation.find((item) => item.id === normalized);
  return match ? match.id : 'home';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(() =>
    resolveSectionFromHash(window.location.hash)
  );
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActiveSection(resolveSectionFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
    const targetHash = `#${section}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Hero onExploreProjects={() => handleNavigate('projects')} />;
      case 'about':
        return <About />;
      case 'skills':
        return <Skills />;
      case 'projects':
        return <Projects />;
      case 'certifications':
        return <Certifications />;
      case 'achievements':
        return <Achievements />;
      case 'education':
        return <Education />;
      case 'contact':
        return <Contact />;
      case 'qr':
        return <ScanPortfolioQR />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="h-dvh bg-[#060913] text-slate-100 flex flex-col overflow-hidden">
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main
          ref={mainRef}
          className="flex-1 min-h-0 overflow-y-auto flex flex-col"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="my-auto w-full"
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onOpenQr={() => handleNavigate('qr')} />
      </div>
    </MotionConfig>
  );
}
