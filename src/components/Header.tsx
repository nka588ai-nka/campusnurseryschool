import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Palette, X } from 'lucide-react';
import { PageRoute, SCHOOL_THEMES, useSchoolApp } from '../context/ThemeContext';
import { SCHOOL_IDENTITY } from '../data/schoolData';

interface NavDropdownItem {
  label: string;
  page: PageRoute;
  routeTag: string;
}

const ABOUT_ITEMS: NavDropdownItem[] = [
  { label: 'Background', page: 'about-background', routeTag: 'about.php' },
  { label: 'Vision and Mission', page: 'about-vision', routeTag: 'vision.php' },
  { label: 'Building and Infrastructure', page: 'about-infrastructure', routeTag: 'infrastructure.php' },
  { label: 'Management (Governing Council)', page: 'about-management', routeTag: 'management.php' },
  { label: 'Faculty / Staff', page: 'about-staff', routeTag: 'staff.php' },
];

const CLASS_ITEMS: NavDropdownItem[] = [
  { label: 'Play Group (Phulwari)', page: 'classes-playgroup', routeTag: 'playgroup.php' },
  { label: 'Nursery', page: 'classes-nursery', routeTag: 'nursery.php' },
  { label: 'KG', page: 'classes-kg', routeTag: 'kg.php' },
  { label: 'Prep', page: 'classes-prep', routeTag: 'prep.php' },
];

export const Header: React.FC = () => {
  const { currentPage, navigateTo, theme, themeIndex, setThemeIndex } = useSchoolApp();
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
    <header ref={navRef} className="sticky top-0 z-40 shadow-sm">
      {/* Top Institutional Banner matching original centered header layout */}
      <div className="cns-theme-transition bg-[var(--cns-primary)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-4">
          <div className="hidden md:block" aria-hidden="true" />

          <button
            type="button"
            onClick={() => handleGo('home')}
            className="text-left md:text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="block font-display text-xl sm:text-2xl lg:text-[26px] font-bold tracking-wide uppercase leading-tight">
              {SCHOOL_IDENTITY.name}
            </span>
            <span className="block text-xs sm:text-sm italic text-white/90">
              {SCHOOL_IDENTITY.campusSubtitle}
            </span>
          </button>

          {/* Compact Child-Friendly Theme Switcher (auto-cycles every 1 minute) */}
          <div className="flex items-center justify-end gap-2.5 shrink-0 md:justify-self-end">
            <div
              className="hidden sm:flex items-center gap-2 rounded-lg bg-black/20 px-2.5 py-1.5"
              title="Color theme automatically shifts every 1 minute, or choose one anytime"
            >
              <Palette className="w-3.5 h-3.5 text-white/90" />
              <span className="text-[11px] font-medium text-white/90 hidden lg:inline">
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
                    className={`w-4 h-4 rounded-full border transition-transform ${
                      idx === themeIndex
                        ? 'border-white scale-110 ring-2 ring-white/50'
                        : 'border-white/50 opacity-80 hover:opacity-100'
                    }`}
                    style={{ background: `linear-gradient(135deg, ${t.primary} 55%, ${t.navBg} 55%)` }}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Cheerful Theme Navigation Strip (Desktop) */}
      <div className="hidden md:block cns-theme-transition bg-[var(--cns-nav-bg)] text-[var(--cns-nav-ink)] border-b-2 border-[var(--cns-frame)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary School Navigation"
            className="flex items-center justify-center gap-1 lg:gap-2 py-1.5 text-xs lg:text-sm font-bold tracking-wide"
          >
            <button
              type="button"
              onClick={() => handleGo('home')}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'home'
                  ? 'bg-[var(--cns-nav-active-bg)] text-[var(--cns-primary)]'
                  : 'hover:bg-black/10'
              }`}
            >
              HOME
            </button>

            <span className="opacity-35 select-none" aria-hidden="true">|</span>

            {/* ABOUT US Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'about' ? null : prev))}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'about'}
                onClick={() => setOpenDropdown((prev) => (prev === 'about' ? null : 'about'))}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isAboutActive || openDropdown === 'about'
                    ? 'bg-[var(--cns-nav-active-bg)] text-[var(--cns-primary)]'
                    : 'hover:bg-black/10'
                }`}
              >
                ABOUT US
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-1 w-64 z-50">
                  <div className="rounded-lg bg-[#1c1917] text-white shadow-xl border border-white/15 py-1.5">
                    {ABOUT_ITEMS.map((item) => (
                      <button
                        key={item.page}
                        type="button"
                        onClick={() => handleGo(item.page)}
                        className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors flex items-center justify-between gap-2 ${
                          currentPage === item.page
                            ? 'bg-[var(--cns-primary)] text-white'
                            : 'hover:bg-white/10 text-white/90'
                        }`}
                      >
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <span className="opacity-35 select-none" aria-hidden="true">|</span>

            {/* CLASSES Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('classes')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'classes' ? null : prev))}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'classes'}
                onClick={() => setOpenDropdown((prev) => (prev === 'classes' ? null : 'classes'))}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isClassesActive || openDropdown === 'classes'
                    ? 'bg-[var(--cns-nav-active-bg)] text-[var(--cns-primary)]'
                    : 'hover:bg-black/10'
                }`}
              >
                CLASSES
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {openDropdown === 'classes' && (
                <div className="absolute left-0 top-full pt-1 w-56 z-50">
                  <div className="rounded-lg bg-[#1c1917] text-white shadow-xl border border-white/15 py-1.5">
                    {CLASS_ITEMS.map((item) => (
                      <button
                        key={item.page}
                        type="button"
                        onClick={() => handleGo(item.page)}
                        className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${
                          currentPage === item.page
                            ? 'bg-[var(--cns-primary)] text-white'
                            : 'hover:bg-white/10 text-white/90'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <span className="opacity-35 select-none" aria-hidden="true">|</span>

            <button
              type="button"
              onClick={() => handleGo('admission')}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'admission'
                  ? 'bg-[var(--cns-nav-active-bg)] text-[var(--cns-primary)]'
                  : 'hover:bg-black/10'
              }`}
            >
              ADMISSION
            </button>

            <span className="opacity-35 select-none" aria-hidden="true">|</span>

            <button
              type="button"
              onClick={() => handleGo('messages')}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'messages'
                  ? 'bg-[var(--cns-nav-active-bg)] text-[var(--cns-primary)]'
                  : 'hover:bg-black/10'
              }`}
            >
              MESSAGES
            </button>

            <span className="opacity-35 select-none" aria-hidden="true">|</span>

            <button
              type="button"
              onClick={() => handleGo('photos')}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'photos'
                  ? 'bg-[var(--cns-nav-active-bg)] text-[var(--cns-primary)]'
                  : 'hover:bg-black/10'
              }`}
            >
              PHOTOS
            </button>

            <span className="opacity-35 select-none" aria-hidden="true">|</span>

            <button
              type="button"
              onClick={() => handleGo('contact')}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'contact'
                  ? 'bg-[var(--cns-nav-active-bg)] text-[var(--cns-primary)]'
                  : 'hover:bg-black/10'
              }`}
            >
              CONTACT US
            </button>

            <span className="opacity-35 select-none" aria-hidden="true">|</span>

            <button
              type="button"
              onClick={() => handleGo('portal-login')}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'portal-login'
                  ? 'bg-[var(--cns-nav-active-bg)] text-[var(--cns-primary)]'
                  : 'bg-[var(--cns-primary)] text-white hover:opacity-90'
              }`}
            >
              PORTAL LOGIN
            </button>
          </nav>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#ffffff] border-b-2 border-[var(--cns-frame)] px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto">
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
