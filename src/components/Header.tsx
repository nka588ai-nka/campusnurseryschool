import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Lock, Menu, Palette, Pause, Phone, Play, X } from 'lucide-react';
import { PageRoute, SCHOOL_THEMES, useSchoolApp } from '../context/ThemeContext';
import { SCHOOL_IDENTITY } from '../data/schoolData';
import { HeritageCrestMark } from './PreschoolMotifs';

interface NavDropdownItem {
  label: string;
  page: PageRoute;
}

const ABOUT_ITEMS: NavDropdownItem[] = [
  { label: 'Background (Est. 1964)', page: 'about-background' },
  { label: 'Vision and Mission', page: 'about-vision' },
  { label: 'Building and Infrastructure', page: 'about-infrastructure' },
  { label: 'Management (Governing Council)', page: 'about-management' },
  { label: 'Faculty / Staff', page: 'about-staff' },
];

const CLASS_ITEMS: NavDropdownItem[] = [
  { label: 'Play Group (Phulwari)', page: 'classes-playgroup' },
  { label: 'Nursery', page: 'classes-nursery' },
  { label: 'KG', page: 'classes-kg' },
  { label: 'Prep', page: 'classes-prep' },
];

export const Header: React.FC = () => {
  const {
    currentPage,
    navigateTo,
    theme,
    themeIndex,
    setThemeIndex,
    autoRotate,
    setAutoRotate,
    secondsLeft,
  } = useSchoolApp();
  const [openDropdown, setOpenDropdown] = useState<'about' | 'classes' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleGo = (page: PageRoute) => {
    navigateTo(page);
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  const isAboutActive = currentPage.startsWith('about-');
  const isClassesActive = currentPage.startsWith('classes-');

  return (
    <header ref={navRef} className="sticky top-0 z-40">
      {/* =====================================================================
          TIER 1: Solid Theme-Colored Utility Strip (JECRC Top Strip + Color Switcher)
         ===================================================================== */}
      <div className="cns-theme-transition bg-[var(--cns-primary)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-11 lg:h-10 flex items-center justify-between gap-4">
          {/* Desktop Left Quick Links */}
          <div className="hidden lg:flex items-center gap-5 text-xs font-medium text-white/90">
            <button
              type="button"
              onClick={() => handleGo('about-background')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Est. 1964 · Diamond Jubilee
            </button>
            <button
              type="button"
              onClick={() => handleGo('about-infrastructure')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Campus Life
            </button>
            <button
              type="button"
              onClick={() => handleGo('portal-login')}
              className="inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Lock className="w-3 h-3" />
              Portal Login
            </button>
          </div>

          {/* Mobile / Tablet Compact School Lockup */}
          <button
            type="button"
            onClick={() => handleGo('home')}
            className="lg:hidden flex items-center gap-2 text-left min-w-0"
          >
            <HeritageCrestMark className="w-7 h-7 shrink-0" />
            <div className="min-w-0">
              <span className="block font-display text-sm sm:text-base font-bold uppercase tracking-wide truncate">
                {SCHOOL_IDENTITY.name}
              </span>
            </div>
          </button>

          {/* Right Utility Controls: Phone + Dynamic Multi-Colour Switcher + Mobile Menu */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+911412711084"
              className="hidden xl:inline-flex items-center gap-1.5 text-xs font-mono-tabular text-white/90 hover:text-white whitespace-nowrap shrink-0"
            >
              <Phone className="w-3 h-3" />
              0141-2711084
            </a>

            <div
              className="hidden sm:flex items-center gap-2 rounded-md bg-black/20 px-2.5 py-1"
              title="Color theme automatically cycles every 60 seconds, or select/pause manually"
            >
              <Palette className="w-3.5 h-3.5 text-white/90 shrink-0" />
              <span className="text-[11px] font-medium text-white/95 hidden md:inline whitespace-nowrap">
                {theme.name}
              </span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Choose color theme">
                {SCHOOL_THEMES.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeIndex(idx)}
                    aria-label={`Switch to ${t.name} color theme`}
                    aria-pressed={idx === themeIndex}
                    className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                      idx === themeIndex
                        ? 'border-white scale-115 ring-2 ring-white/50'
                        : 'border-white/50 opacity-80 hover:opacity-100'
                    }`}
                    style={{ background: `linear-gradient(135deg, ${t.primary} 55%, ${t.navBg} 55%)` }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                aria-label={autoRotate ? 'Pause automatic theme rotation' : 'Resume automatic theme rotation'}
                title={
                  autoRotate
                    ? `Auto-switching in ${secondsLeft}s (click to pause)`
                    : 'Theme rotation paused (click to resume)'
                }
                className="inline-flex items-center gap-1 text-[10px] font-mono-tabular text-white/90 hover:text-white px-1.5 py-0.5 rounded bg-white/15 whitespace-nowrap"
              >
                {autoRotate ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5" />}
                <span>{autoRotate ? `${secondsLeft}s` : 'Paused'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================================
          TIER 2: White Navigation Bar with Centered JECRC-Style Overlapping Crest Shield (Desktop)
         ===================================================================== */}
      <div className="hidden lg:block relative bg-[#ffffff] border-b border-[var(--cns-border)] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left Navigation Links */}
          <nav
            aria-label="Primary School Navigation Left"
            className="flex items-center justify-end gap-1 xl:gap-3 text-xs xl:text-sm font-semibold text-[#141915]"
          >
            <button
              type="button"
              onClick={() => handleGo('home')}
              className={`px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'home'
                  ? 'text-[var(--cns-primary)] underline underline-offset-4 decoration-2'
                  : 'hover:text-[var(--cns-primary)]'
              }`}
            >
              Home
            </button>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'about' ? null : prev))}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'about'}
                onClick={() => setOpenDropdown((prev) => (prev === 'about' ? null : 'about'))}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isAboutActive || openDropdown === 'about'
                    ? 'text-[var(--cns-primary)] underline underline-offset-4 decoration-2'
                    : 'hover:text-[var(--cns-primary)]'
                }`}
              >
                About Us
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-2 w-64 z-50">
                  <div className="rounded-xl bg-[#ffffff] text-[#141915] shadow-xl border border-[var(--cns-border)] py-1.5">
                    {ABOUT_ITEMS.map((item) => (
                      <button
                        key={item.page}
                        type="button"
                        onClick={() => handleGo(item.page)}
                        className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors ${
                          currentPage === item.page
                            ? 'bg-[var(--cns-primary)] text-white'
                            : 'hover:bg-[var(--cns-surface-tint)] hover:text-[var(--cns-primary)]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Classes Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('classes')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'classes' ? null : prev))}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'classes'}
                onClick={() => setOpenDropdown((prev) => (prev === 'classes' ? null : 'classes'))}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isClassesActive || openDropdown === 'classes'
                    ? 'text-[var(--cns-primary)] underline underline-offset-4 decoration-2'
                    : 'hover:text-[var(--cns-primary)]'
                }`}
              >
                Classes
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'classes' && (
                <div className="absolute left-0 top-full pt-2 w-56 z-50">
                  <div className="rounded-xl bg-[#ffffff] text-[#141915] shadow-xl border border-[var(--cns-border)] py-1.5">
                    {CLASS_ITEMS.map((item) => (
                      <button
                        key={item.page}
                        type="button"
                        onClick={() => handleGo(item.page)}
                        className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors ${
                          currentPage === item.page
                            ? 'bg-[var(--cns-primary)] text-white'
                            : 'hover:bg-[var(--cns-surface-tint)] hover:text-[var(--cns-primary)]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleGo('admission')}
              className={`px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'admission'
                  ? 'text-[var(--cns-primary)] underline underline-offset-4 decoration-2'
                  : 'hover:text-[var(--cns-primary)]'
              }`}
            >
              Admission
            </button>
          </nav>

          {/* CENTER JECRC-STYLE OVERLAPPING SCHOOL CREST DISPLAY */}
          <div className="relative flex justify-center w-[280px] xl:w-[325px] h-14 z-50">
            <button
              type="button"
              onClick={() => handleGo('home')}
              aria-label="Campus Nursery School — University of Rajasthan Campus, Jaipur"
              className="group relative -mt-8 top-0 w-full focus-visible:outline-2 focus-visible:outline-[var(--cns-primary)] cns-crest-shadow"
            >
              <div className="cns-crest-shield bg-[#ffffff] border-x border-b border-[var(--cns-border)] px-4 pt-2.5 pb-4 rounded-b-2xl flex items-center justify-center gap-3 relative">
                <div className="w-10 h-10 rounded-full cns-theme-transition bg-[var(--cns-primary)] flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                  <HeritageCrestMark className="w-8 h-8" />
                </div>
                <div className="text-left min-w-0">
                  <span className="block font-display text-base xl:text-[17px] font-bold tracking-tight uppercase text-[var(--cns-primary)] leading-none whitespace-nowrap">
                    Campus Nursery
                  </span>
                  <span className="block font-display text-xs xl:text-[13px] font-bold tracking-wider uppercase text-[#141915] leading-tight mt-0.5 whitespace-nowrap">
                    School · Jaipur
                  </span>
                  <span className="block text-[10px] font-medium text-[#5e5e5e] leading-tight mt-0.5 whitespace-nowrap">
                    University of Rajasthan · Est. 1964
                  </span>
                </div>
              </div>
            </button>
          </div>

          {/* Right Navigation Links + Outlined Apply Now CTA */}
          <nav
            aria-label="Primary School Navigation Right"
            className="flex items-center justify-start gap-1 xl:gap-3 text-xs xl:text-sm font-semibold text-[#141915]"
          >
            <button
              type="button"
              onClick={() => handleGo('messages')}
              className={`px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'messages'
                  ? 'text-[var(--cns-primary)] underline underline-offset-4 decoration-2'
                  : 'hover:text-[var(--cns-primary)]'
              }`}
            >
              Messages
            </button>

            <button
              type="button"
              onClick={() => handleGo('photos')}
              className={`px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'photos'
                  ? 'text-[var(--cns-primary)] underline underline-offset-4 decoration-2'
                  : 'hover:text-[var(--cns-primary)]'
              }`}
            >
              Gallery
            </button>

            <button
              type="button"
              onClick={() => handleGo('contact')}
              className={`px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'contact'
                  ? 'text-[var(--cns-primary)] underline underline-offset-4 decoration-2'
                  : 'hover:text-[var(--cns-primary)]'
              }`}
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() => handleGo('admission')}
              className="ml-auto px-4 py-1.5 rounded-full border-2 border-[var(--cns-accent)] text-[var(--cns-accent)] hover:bg-[var(--cns-accent)] hover:text-white text-xs font-bold uppercase tracking-wide transition-colors whitespace-nowrap shrink-0"
            >
              Apply Now
            </button>
          </nav>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#ffffff] border-b-2 border-[var(--cns-frame)] px-4 py-4 space-y-3 max-h-[82vh] overflow-y-auto shadow-lg">
          <div className="flex items-center justify-between pb-2 border-b border-black/10">
            <span className="text-xs font-semibold text-[#5e5e5e]">Color Theme ({theme.name})</span>
            <div className="flex items-center gap-2">
              {SCHOOL_THEMES.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeIndex(idx)}
                  aria-label={`Switch to ${t.name}`}
                  className={`w-5 h-5 rounded-full border ${
                    idx === themeIndex ? 'ring-2 ring-black/40 scale-110' : 'opacity-80'
                  }`}
                  style={{ background: `linear-gradient(135deg, ${t.primary} 55%, ${t.navBg} 55%)` }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-1 text-sm font-semibold">
            <button
              type="button"
              onClick={() => handleGo('home')}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--cns-surface-tint)]"
            >
              Home
            </button>

            <p className="px-3 pt-2 text-xs uppercase tracking-wider text-[#5e5e5e]">About Us</p>
            {ABOUT_ITEMS.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => handleGo(item.page)}
                className="w-full text-left pl-6 pr-3 py-1.5 rounded-lg text-[#363d38] hover:bg-[var(--cns-surface-tint)]"
              >
                {item.label}
              </button>
            ))}

            <p className="px-3 pt-2 text-xs uppercase tracking-wider text-[#5e5e5e]">Classes</p>
            {CLASS_ITEMS.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => handleGo(item.page)}
                className="w-full text-left pl-6 pr-3 py-1.5 rounded-lg text-[#363d38] hover:bg-[var(--cns-surface-tint)]"
              >
                {item.label}
              </button>
            ))}

            <div className="pt-2 border-t border-black/10 space-y-1">
              <button
                type="button"
                onClick={() => handleGo('admission')}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--cns-surface-tint)]"
              >
                Admission &amp; /cns/ Portal
              </button>
              <button
                type="button"
                onClick={() => handleGo('messages')}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--cns-surface-tint)]"
              >
                Messages
              </button>
              <button
                type="button"
                onClick={() => handleGo('photos')}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--cns-surface-tint)]"
              >
                Photos &amp; Community Voices
              </button>
              <button
                type="button"
                onClick={() => handleGo('contact')}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--cns-surface-tint)]"
              >
                Contact Us
              </button>
              <button
                type="button"
                onClick={() => handleGo('portal-login')}
                className="w-full text-left px-3 py-2 rounded-lg font-bold text-[var(--cns-primary)] hover:bg-[var(--cns-surface-tint)]"
              >
                Portal Login (Student / Parent / Exam)
              </button>
              <button
                type="button"
                onClick={() => handleGo('admin-media')}
                className="w-full text-left px-3 py-2 rounded-lg text-xs text-[#5e5e5e] hover:bg-[var(--cns-surface-tint)]"
              >
                Admin Media &amp; Birthdays (/admin/media)
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
