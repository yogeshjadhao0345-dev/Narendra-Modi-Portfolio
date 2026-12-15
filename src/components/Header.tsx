import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { MonographSection } from '../data/modiData';

interface HeaderProps {
  activeSection: MonographSection;
  onNavigate: (section: MonographSection) => void;
  scrollProgress: number;
}

const NAV_ITEMS: { id: MonographSection; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'biography', label: 'Biography' },
  { id: 'governance', label: 'Governance' },
  { id: 'diplomacy', label: 'Diplomacy' },
  { id: 'honors', label: 'Honors' },
];

export function Header({ activeSection, onNavigate, scrollProgress }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (section: MonographSection) => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-white/95 backdrop-blur-sm">
      <div
        aria-hidden="true"
        className="h-[3px] bg-sandstone transition-[width] duration-75 ease-linear"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="shrink-0 whitespace-nowrap font-display text-xl font-bold tracking-tight text-navy transition-colors hover:text-sandstone sm:text-2xl"
        >
          Narendra Modi
        </button>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive ? 'text-navy font-semibold' : 'text-ink-muted hover:text-navy'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-sandstone transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleSelect('governance')}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-sandstone sm:inline-flex"
          >
            Policy Record
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-rule bg-white text-navy transition-colors hover:border-sandstone md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile Navigation"
          className="border-t border-rule bg-white px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-tint font-semibold text-navy'
                      : 'text-ink-body hover:bg-slate-tint/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="font-mono text-xs text-sandstone">Current</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('governance')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sandstone"
            >
              Policy Record
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
