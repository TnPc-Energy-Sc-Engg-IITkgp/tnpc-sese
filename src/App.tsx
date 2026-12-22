import { useEffect, useState } from 'react';
import {
  CollaborationsAndRecruiters,
  LeadershipContactAndFooter,
} from './components/FooterAndDirectory';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { AboutAndCapabilities, OutcomesAndAcademics } from './components/OutcomesAndAcademics';
import { usePrefersReducedMotion } from './hooks/useMotion';

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('sese-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('sese-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in private browsing modes
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div className="app-shell">
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
      <main>
        <HeroSection reduced={reduced} />
        <AboutAndCapabilities reduced={reduced} />
        <OutcomesAndAcademics reduced={reduced} />
        <CollaborationsAndRecruiters />
        <LeadershipContactAndFooter />
      </main>
    </div>
  );
}
