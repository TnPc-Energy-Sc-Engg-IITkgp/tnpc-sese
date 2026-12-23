import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CollaborationsPage,
  ContactPage,
  HeadOfSchoolSection,
  RecruitersPage,
  SiteFooter,
} from './components/FooterAndDirectory';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  AboutSchoolContent,
  CurriculumPage,
  ExpertisePage,
  OutcomesPage,
} from './components/OutcomesAndAcademics';
import { PageHeader } from './components/PageHeader';
import { getRouteHref, useHashRoute } from './hooks/useHashRoute';
import { usePrefersReducedMotion } from './hooks/useMotion';

function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About Us"
        eyebrow="01 / About & Leadership"
        title="About the School"
        description="Founded in 2013 at IIT Kharagpur, the School of Energy Science & Engineering brings together interdisciplinary research, technology demonstration, and clean energy education."
      />
      <AboutSchoolContent />
      <HeadOfSchoolSection />
      <section className="cross-link-section">
        <div className="container">
          <div className="cross-link-panel">
            <div className="cross-link-copy">
              <h3>Explore our technical expertise and laboratory facilities</h3>
              <p>
                Learn about our six core research areas and sixteen specialized instruments across
                four experimental labs.
              </p>
            </div>
            <div className="cross-link-row">
              <a href={getRouteHref('expertise')} className="cross-link-btn">
                Expertise &amp; Labs
                <ArrowRight size={15} />
              </a>
              <a href={getRouteHref('contact')} className="cross-link-btn is-secondary">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [route] = useHashRoute();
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

  const renderPage = () => {
    switch (route) {
      case 'about':
        return <AboutPage />;
      case 'expertise':
        return <ExpertisePage />;
      case 'outcomes':
        return <OutcomesPage reduced={reduced} />;
      case 'curriculum':
        return <CurriculumPage />;
      case 'collaborations':
        return <CollaborationsPage />;
      case 'recruiters':
        return <RecruitersPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HeroSection reduced={reduced} />;
    }
  };

  return (
    <div className="app-shell">
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} activeRoute={route} />
      <main key={route} className="page-transition">
        {renderPage()}
      </main>
      <SiteFooter />
    </div>
  );
}
