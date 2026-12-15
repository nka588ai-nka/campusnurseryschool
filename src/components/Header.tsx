import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SCHOOL_IDENTITY } from '../data/schoolData';

/**
 * Top Navigation Bar — Follows strict 3-zone layout:
 * [Brand Title] — [5 single-line nav links] — [1 primary CTA]
 * Uses exact primary green (#1d532f) from original index_in.php.
 */
export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Classes', href: '#classes' },
    { label: 'Campus', href: '#campus' },
    { label: 'Admissions', href: '#admissions' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#ffffff]/95 backdrop-blur-sm border-b border-[#1d532f]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#1d532f] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d532f]"
        >
          {SCHOOL_IDENTITY.name}
        </a>

        {/* Zone 2: Clean single-line typography navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#363d38]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#1d532f] hover:underline underline-offset-4 decoration-[#1d532f]/60 transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d532f]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#admissions"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#1d532f] hover:bg-[#153e23] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d532f]"
          >
            Admissions 2027-28
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#1d532f]/20 text-[#1d532f] hover:bg-[#f4f7f5] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1d532f]/15 bg-[#ffffff] px-4 py-4 space-y-2">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-[#141915] hover:bg-[#f4f7f5] hover:text-[#1d532f] rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#admissions"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#1d532f] hover:bg-[#153e23] rounded-lg transition-colors"
          >
            Admissions 2027-28
          </a>
        </div>
      )}
    </header>
  );
};
