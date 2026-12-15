import { useEffect, useState } from 'react';
import { AwardsView } from './components/AwardsView';
import { BackToTop } from './components/BackToTop';
import { BiographyView } from './components/BiographyView';
import { DiplomacyView } from './components/DiplomacyView';
import { Footer } from './components/Footer';
import { GovernanceView } from './components/GovernanceView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LightboxModal } from './components/LightboxModal';
import type { ArchivalPhoto, MonographSection } from './data/modiData';

const SECTION_TITLES: Record<MonographSection, string> = {
  overview: 'Narendra Modi — Biographical Profile & Public Record',
  biography: 'Biography — Narendra Modi Biographical Profile',
  governance: 'Governance & Policy — Narendra Modi Biographical Profile',
  diplomacy: 'Global Diplomacy — Narendra Modi Biographical Profile',
  honors: 'International Honors & Sources — Narendra Modi Biographical Profile',
};

export default function App() {
  const [activeSection, setActiveSection] = useState<MonographSection>('overview');
  const [lightboxPhoto, setLightboxPhoto] = useState<ArchivalPhoto | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.title = SECTION_TITLES[activeSection];
  }, [activeSection]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [activeSection]);

  const handleNavigate = (section: MonographSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        scrollProgress={scrollProgress}
      />

      <main id="main-content" className="w-full flex-1">
        {activeSection === 'overview' && (
          <HomeView onNavigate={handleNavigate} onExpandPhoto={setLightboxPhoto} />
        )}
        {activeSection === 'biography' && (
          <BiographyView onExpandPhoto={setLightboxPhoto} />
        )}
        {activeSection === 'governance' && <GovernanceView />}
        {activeSection === 'diplomacy' && (
          <DiplomacyView onExpandPhoto={setLightboxPhoto} />
        )}
        {activeSection === 'honors' && <AwardsView />}
      </main>

      <Footer onNavigate={handleNavigate} />
      <BackToTop />
      <LightboxModal photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
    </div>
  );
}
