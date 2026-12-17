import React from 'react';

/**
 * Custom theme-aware preschool SVG illustrations & milestone emblems.
 * Uses CSS variables (--cns-primary, --cns-nav-bg, --cns-accent) so every
 * graphic harmonizes seamlessly when the school color theme shifts.
 */

export const StageEmblem: React.FC<{
  stage: 'playgroup' | 'nursery' | 'kg' | 'prep';
  className?: string;
}> = ({ stage, className = 'w-10 h-10' }) => {
  if (stage === 'playgroup') {
    // Phulwari blooming flower / seedling
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="var(--cns-surface-tint)" stroke="var(--cns-border)" strokeWidth="1.5" />
        <path d="M24 36V23" stroke="var(--cns-green)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M24 31C19 31 16 28 16 24C20 24 23 27 24 31Z" fill="var(--cns-green)" fillOpacity="0.85" />
        <circle cx="24" cy="14" r="4" fill="var(--cns-nav-bg)" />
        <circle cx="19" cy="18" r="4" fill="var(--cns-accent)" fillOpacity="0.85" />
        <circle cx="29" cy="18" r="4" fill="var(--cns-accent)" fillOpacity="0.85" />
        <circle cx="24" cy="21" r="4" fill="var(--cns-primary)" fillOpacity="0.85" />
        <circle cx="24" cy="17.5" r="3" fill="#ffffff" />
      </svg>
    );
  }
  if (stage === 'nursery') {
    // Soft crayons & playful mark-making
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="var(--cns-surface-tint)" stroke="var(--cns-border)" strokeWidth="1.5" />
        <rect x="14" y="18" width="6" height="18" rx="1.5" transform="rotate(-12 14 18)" fill="var(--cns-accent)" />
        <path d="M14 18L16.2 12L19.8 16.8Z" fill="var(--cns-nav-bg)" />
        <rect x="24" y="16" width="6" height="19" rx="1.5" transform="rotate(8 24 16)" fill="var(--cns-primary)" />
        <path d="M24.2 16L27.8 10.5L30 16.8Z" fill="var(--cns-nav-bg)" />
        <path d="M13 35C18 32 30 32 35 35" stroke="var(--cns-green)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (stage === 'kg') {
    // Splash pool origami paper boat
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="var(--cns-surface-tint)" stroke="var(--cns-border)" strokeWidth="1.5" />
        <path d="M11 27L24 13L37 27H11Z" fill="var(--cns-nav-bg)" stroke="var(--cns-primary)" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M9 27H39L34 34H14L9 27Z" fill="var(--cns-primary)" />
        <path d="M24 13V27" stroke="var(--cns-primary)" strokeWidth="1.5" />
        <path d="M12 37C15 35.5 18 35.5 21 37C24 38.5 27 38.5 30 37C33 35.5 35 35.5 37 37" stroke="var(--cns-uor-blue)" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  // Prep: Open workbook & star of confidence
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="var(--cns-surface-tint)" stroke="var(--cns-border)" strokeWidth="1.5" />
      <path d="M12 18C16 16.5 20 17 24 19.5C28 17 32 16.5 36 18V33C32 31.5 28 32 24 34.5C20 32 16 31.5 12 33V18Z" fill="#ffffff" stroke="var(--cns-primary)" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M24 19.5V34.5" stroke="var(--cns-primary)" strokeWidth="1.5" />
      <path d="M24 9L25.6 12.2L29.1 12.7L26.5 15.2L27.1 18.7L24 17L20.9 18.7L21.5 15.2L18.9 12.7L22.4 12.2L24 9Z" fill="var(--cns-nav-bg)" stroke="var(--cns-accent)" strokeWidth="1" />
    </svg>
  );
};

export const BuntingGarland: React.FC<{ className?: string }> = ({ className = 'w-full h-5' }) => (
  <svg viewBox="0 0 360 28" preserveAspectRatio="none" fill="none" className={className} aria-hidden="true">
    <path d="M0 3 Q90 14 180 3 Q270 14 360 3" stroke="var(--cns-border)" strokeWidth="1.5" />
    <polygon points="18,6 34,22 50,7" fill="var(--cns-nav-bg)" />
    <polygon points="62,8 78,24 94,9" fill="var(--cns-accent)" fillOpacity="0.85" />
    <polygon points="106,8 122,24 138,7" fill="var(--cns-green)" fillOpacity="0.85" />
    <polygon points="150,5 166,21 182,4" fill="var(--cns-primary)" fillOpacity="0.85" />
    <polygon points="196,5 212,21 228,7" fill="var(--cns-nav-bg)" />
    <polygon points="240,8 256,24 272,8" fill="var(--cns-accent)" fillOpacity="0.85" />
    <polygon points="284,8 300,24 316,6" fill="var(--cns-green)" fillOpacity="0.85" />
    <polygon points="326,5 342,20 356,4" fill="var(--cns-primary)" fillOpacity="0.85" />
  </svg>
);

export const HeritageCrestMark: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="21" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
    <circle cx="24" cy="24" r="16" stroke="var(--cns-nav-bg)" strokeWidth="1.5" strokeDasharray="3 3" />
    <path d="M24 12C20 16 17 20 17 25C17 29.4 20.1 33 24 33C27.9 33 31 29.4 31 25C31 20 28 16 24 12Z" fill="var(--cns-nav-bg)" />
    <path d="M24 17V33" stroke="var(--cns-primary)" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M18 35H30" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
