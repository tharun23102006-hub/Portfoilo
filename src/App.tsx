import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { TechnicalSkills } from './components/TechnicalSkills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { CoreSkills } from './components/CoreSkills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060913] text-slate-100 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <TechnicalSkills />
          <Projects />
          <Certifications />
          <Education />
          <CoreSkills />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
