import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, type SectionId } from './data/portfolioData';
import {
  BackgroundBackdrop,
  SlideFooter,
  TopNav,
} from './components/SlideChrome';
import { HomeSlide } from './components/HomeSlide';
import { ProjectsSlide } from './components/ProjectsSlide';
import { ExperienceSlide } from './components/ExperienceSlide';
import { SkillsSlide } from './components/SkillsSlide';
import { ContactSlide } from './components/ContactSlide';

function getSectionFromHash(): SectionId {
  const hash = window.location.hash.replace('#', '') as SectionId;
  if (NAV_ITEMS.some((item) => item.id === hash)) {
    return hash;
  }
  return 'home';
}

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(getSectionFromHash);
  const mainRef = useRef<HTMLElement>(null);

  const currentIndex = NAV_ITEMS.findIndex((item) => item.id === activeSection);

  const navigateTo = useCallback((section: SectionId) => {
    setActiveSection(section);
    const targetHash = `#${section}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    mainRef.current?.scrollTo({ top: 0 });
  }, []);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      navigateTo(NAV_ITEMS[currentIndex - 1].id);
    }
  }, [currentIndex, navigateTo]);

  const goNext = useCallback(() => {
    if (currentIndex < NAV_ITEMS.length - 1) {
      navigateTo(NAV_ITEMS[currentIndex + 1].id);
    }
  }, [currentIndex, navigateTo]);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#home');
    }

    const syncFromUrl = () => {
      setActiveSection(getSectionFromHash());
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowRight') {
        goNext();
      } else if (event.key === 'ArrowLeft') {
        goPrev();
      }
    };

    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [goNext, goPrev]);

  return (
    <div className="h-dvh flex flex-col overflow-hidden relative">
      <BackgroundBackdrop />

      <TopNav activeSection={activeSection} onNavigate={navigateTo} />

      <main
        ref={mainRef}
        className="flex-1 overflow-y-auto w-full flex flex-col"
      >
        <div className="my-auto w-full max-w-[1140px] mx-auto px-5 sm:px-10 py-3 sm:py-4">
          {activeSection === 'home' && <HomeSlide onNavigate={navigateTo} />}
          {activeSection === 'projects' && <ProjectsSlide />}
          {activeSection === 'experience' && <ExperienceSlide />}
          {activeSection === 'skills' && <SkillsSlide />}
          {activeSection === 'contact' && (
            <ContactSlide onNavigate={navigateTo} />
          )}
        </div>
      </main>

      <SlideFooter
        currentIndex={currentIndex}
        totalSlides={NAV_ITEMS.length}
        onPrev={goPrev}
        onNext={goNext}
      />
    </div>
  );
}

export default App;
