import { useEffect, useRef, useState } from 'react';
import {
  NAV_ITEMS,
  PORTFOLIO_DATA,
  type SectionId,
} from '../data/portfolioData';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
  MenuIcon,
} from './Icons';

export function BackgroundBackdrop() {
  const dotIndices = Array.from({ length: 32 }, (_, i) => i);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-[#ECFDF5] via-white to-[#D9F9E6]"
      aria-hidden="true"
    >
      {/* Soft top-left mint wash */}
      <div className="absolute -top-36 -left-32 h-[460px] w-[460px] rounded-full bg-gradient-to-br from-[#BBF7D0]/55 via-[#DCFCE7]/40 to-transparent blur-3xl" />

      {/* Top-right luminous light-green ambient glow */}
      <div className="absolute -top-44 -right-36 h-[600px] w-[600px] rounded-full bg-gradient-to-bl from-[#86EFAC]/55 via-[#CCFCE0]/50 to-transparent blur-2xl" />
      <div className="absolute -top-24 -right-12 h-[340px] w-[340px] rounded-full bg-gradient-to-bl from-[#D1FAE5]/70 to-transparent" />

      {/* Bottom-left soft emerald-mint radial glow */}
      <div className="absolute -bottom-48 -left-40 h-[560px] w-[560px] rounded-full bg-gradient-to-tr from-[#A7F3D0]/60 via-[#DCFCE7]/50 to-transparent blur-2xl" />

      {/* Subtle center-right gentle wash for depth */}
      <div className="hidden lg:block absolute top-1/3 right-1/4 h-[380px] w-[380px] rounded-full bg-gradient-to-tr from-[#ECFDF5]/80 via-[#F0FDF4]/60 to-transparent blur-3xl" />

      {/* Top-right subtle dot grid matching reference layout */}
      <div className="hidden sm:grid absolute top-20 right-14 grid-cols-8 gap-3.5 opacity-60">
        {dotIndices.map((idx) => (
          <span
            key={idx}
            className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]/70"
          />
        ))}
      </div>
    </div>
  );
}

interface TopNavProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

export function TopNav({ activeSection, onNavigate }: TopNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  const activeLabel =
    NAV_ITEMS.find((item) => item.id === activeSection)?.label ?? 'Home';

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const handleSelect = (id: SectionId) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <header className="w-full max-w-[1140px] mx-auto px-5 sm:px-10 pt-4 sm:pt-5 pb-2 flex items-center justify-between gap-4 relative z-30">
      <button
        type="button"
        onClick={() => handleSelect('home')}
        className="inline-flex items-center gap-3 text-left group cursor-pointer focus:outline-none min-h-[44px]"
        aria-label="Go to Home"
      >
        <span className="h-9 w-9 rounded-full bg-[#4ADE80] text-[#052E16] font-extrabold text-[15px] flex items-center justify-center shadow-[0_4px_12px_-3px_rgba(34,197,94,0.45)] group-hover:bg-[#22C55E] transition-colors shrink-0">
          {PORTFOLIO_DATA.brand.initial}
        </span>
        <span className="text-[17px] font-bold tracking-tight text-[#0B2619]">
          {PORTFOLIO_DATA.brand.name}
        </span>
      </button>

      {/* Desktop horizontal tab bar */}
      <nav
        aria-label="Primary navigation"
        className="hidden sm:flex items-center gap-1.5"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = item.id === activeSection;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`rounded-full px-4 py-1.5 text-sm transition-all cursor-pointer ${
                isActive
                  ? 'border border-[#22C55E] bg-[#ECFDF5] text-[#15803D] font-semibold shadow-[0_2px_10px_-4px_rgba(22,163,74,0.3)]'
                  : 'border border-transparent text-[#446353] hover:text-[#0B2619] hover:bg-[#F0FDF4] font-medium'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Compact mobile menu (< 640px) */}
      <div className="sm:hidden relative" ref={menuContainerRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center gap-2 rounded-full border border-[#22C55E] bg-[#ECFDF5] px-4 min-h-[44px] text-sm font-semibold text-[#15803D] shadow-[0_2px_10px_-4px_rgba(22,163,74,0.28)] cursor-pointer"
        >
          <span>{activeLabel}</span>
          {menuOpen ? (
            <CloseIcon className="h-4 w-4" />
          ) : (
            <MenuIcon className="h-4 w-4" />
          )}
        </button>

        {menuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="absolute right-0 mt-2 w-48 rounded-2xl border border-[#CBEAD8] bg-white p-1.5 shadow-[0_16px_36px_-12px_rgba(11,38,25,0.18)] flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left rounded-xl px-4 min-h-[44px] text-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#DCFCE7] text-[#14532D] font-semibold'
                      : 'text-[#446353] hover:bg-[#F0FDF4] hover:text-[#0B2619] font-medium'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}

interface SlideFooterProps {
  currentIndex: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
}

export function SlideFooter({
  currentIndex,
  totalSlides,
  onPrev,
  onNext,
}: SlideFooterProps) {
  const formattedIndex = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <footer className="shrink-0 z-20 w-full bg-gradient-to-t from-[#E8FAEF]/75 via-[#F4FCF7]/40 to-transparent backdrop-blur-[2px]">
      <div className="w-full max-w-[1140px] mx-auto px-5 sm:px-10 pt-2 pb-4 sm:pb-5 flex items-center justify-between">
        <div
          className="text-sm tracking-widest text-[#5C7D6C]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {formattedIndex} / {formattedTotal}
        </div>

        <div className="flex items-center gap-2.5">
          {currentIndex > 0 && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous section"
              className="h-11 w-11 rounded-full border border-[#BBF7D0] bg-white text-[#15803D] hover:bg-[#DCFCE7] hover:border-[#4ADE80] transition-all shadow-xs flex items-center justify-center cursor-pointer"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </button>
          )}

          {currentIndex < totalSlides - 1 && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next section"
              className="h-11 w-11 rounded-full border border-[#BBF7D0] bg-white text-[#15803D] hover:bg-[#DCFCE7] hover:border-[#4ADE80] transition-all shadow-xs flex items-center justify-center cursor-pointer"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
