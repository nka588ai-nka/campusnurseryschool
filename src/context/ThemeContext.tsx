import React, { createContext, useContext, useEffect, useState } from 'react';

export interface SchoolColorTheme {
  id: string;
  name: string;
  primary: string;
  primaryDark: string;
  navBg: string;
  navInk: string;
  navActiveBg: string;
  frame: string;
  accent: string;
  accentDeep: string;
  accentSoft: string;
  surfaceTint: string;
  border: string;
}

export const SCHOOL_THEMES: SchoolColorTheme[] = [
  {
    id: 'plum-sunshine',
    name: 'Royal Plum & Sunshine',
    primary: '#660066',
    primaryDark: '#4a004a',
    navBg: '#f5d800',
    navInk: '#141915',
    navActiveBg: '#f5e6f8',
    frame: '#c40046',
    accent: '#c40046',
    accentDeep: '#7a002b',
    accentSoft: '#fdf2f8',
    surfaceTint: '#faf5fa',
    border: 'rgba(102, 0, 102, 0.22)',
  },
  {
    id: 'forest-marigold',
    name: 'Campus Green & Marigold',
    primary: '#1d532f',
    primaryDark: '#153e23',
    navBg: '#ffd54f',
    navInk: '#141915',
    navActiveBg: '#e8f5e9',
    frame: '#c0504d',
    accent: '#c0504d',
    accentDeep: '#622423',
    accentSoft: '#f2dbdb',
    surfaceTint: '#f4f7f5',
    border: 'rgba(29, 83, 47, 0.22)',
  },
  {
    id: 'uor-sky-sunny',
    name: 'Academic Blue & Buttercup',
    primary: '#1b4aa4',
    primaryDark: '#13367a',
    navBg: '#fde047',
    navInk: '#141915',
    navActiveBg: '#eff6ff',
    frame: '#e11d48',
    accent: '#e11d48',
    accentDeep: '#881337',
    accentSoft: '#fff1f2',
    surfaceTint: '#f0f7ff',
    border: 'rgba(27, 74, 164, 0.22)',
  },
  {
    id: 'berry-meadow',
    name: 'Festive Berry & Meadow',
    primary: '#9e1946',
    primaryDark: '#741032',
    navBg: '#fef08a',
    navInk: '#141915',
    navActiveBg: '#fff1f5',
    frame: '#1d532f',
    accent: '#1d532f',
    accentDeep: '#153e23',
    accentSoft: '#ecfdf5',
    surfaceTint: '#fdf4f7',
    border: 'rgba(158, 25, 70, 0.22)',
  },
];

export type PageRoute =
  | 'home'
  | 'about-background'
  | 'about-vision'
  | 'about-infrastructure'
  | 'about-management'
  | 'about-staff'
  | 'classes-playgroup'
  | 'classes-nursery'
  | 'classes-kg'
  | 'classes-prep'
  | 'admission'
  | 'messages'
  | 'photos'
  | 'contact'
  | 'portal-login'
  | 'admin-media';

interface AppContextValue {
  theme: SchoolColorTheme;
  themeIndex: number;
  setThemeIndex: (idx: number) => void;
  nextTheme: () => void;
  autoRotate: boolean;
  setAutoRotate: React.Dispatch<React.SetStateAction<boolean>>;
  secondsLeft: number;
  currentPage: PageRoute;
  navigateTo: (page: PageRoute) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const VALID_PAGES: PageRoute[] = [
  'home',
  'about-background',
  'about-vision',
  'about-infrastructure',
  'about-management',
  'about-staff',
  'classes-playgroup',
  'classes-nursery',
  'classes-kg',
  'classes-prep',
  'admission',
  'messages',
  'photos',
  'contact',
  'portal-login',
  'admin-media',
];

function getInitialPage(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const pathname = window.location.pathname.replace(/\/+$/, '');
  if (pathname === '/admin/media') return 'admin-media';
  if (pathname === '/portal-login') return 'portal-login';
  const rawHash = window.location.hash.replace(/^#\/?/, '');
  if (rawHash === 'admin/media' || rawHash === 'admin-media') return 'admin-media';
  const hash = rawHash as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeIndex, setThemeIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);

  const theme = SCHOOL_THEMES[themeIndex] ?? SCHOOL_THEMES[0];

  // Apply active theme variables onto :root cleanly
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--cns-primary', theme.primary);
    root.style.setProperty('--cns-primary-dark', theme.primaryDark);
    root.style.setProperty('--cns-nav-bg', theme.navBg);
    root.style.setProperty('--cns-nav-ink', theme.navInk);
    root.style.setProperty('--cns-nav-active-bg', theme.navActiveBg);
    root.style.setProperty('--cns-frame', theme.frame);
    root.style.setProperty('--cns-accent', theme.accent);
    root.style.setProperty('--cns-accent-deep', theme.accentDeep);
    root.style.setProperty('--cns-accent-soft', theme.accentSoft);
    root.style.setProperty('--cns-surface-tint', theme.surfaceTint);
    root.style.setProperty('--cns-border', theme.border);
  }, [theme]);

  // Auto-cycle color theme every 60 seconds (1 minute)
  useEffect(() => {
    if (!autoRotate) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setThemeIndex((idx) => (idx + 1) % SCHOOL_THEMES.length);
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [autoRotate]);

  // Listen to browser hashchange & popstate for back/forward navigation
  useEffect(() => {
    const onRouteChange = () => {
      setCurrentPage(getInitialPage());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  const nextTheme = () => {
    setThemeIndex((idx) => (idx + 1) % SCHOOL_THEMES.length);
    setSecondsLeft(60);
  };

  const selectThemeIndex = (idx: number) => {
    setThemeIndex(idx % SCHOOL_THEMES.length);
    setSecondsLeft(60);
  };

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    if (page === 'admin-media') {
      if (window.location.pathname !== '/admin/media') {
        window.history.pushState(null, '', '/admin/media');
      }
    } else if (page === 'portal-login') {
      if (window.location.pathname !== '/portal-login') {
        window.history.pushState(null, '', '/portal-login');
      }
    } else {
      const targetUrl = page === 'home' ? '/' : `/#${page}`;
      if (`${window.location.pathname}${window.location.hash}` !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        themeIndex,
        setThemeIndex: selectThemeIndex,
        nextTheme,
        autoRotate,
        setAutoRotate,
        secondsLeft,
        currentPage,
        navigateTo,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useSchoolApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useSchoolApp must be used inside AppProvider');
  }
  return ctx;
}
