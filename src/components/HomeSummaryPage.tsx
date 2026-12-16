import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Cake,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Images,
  MapPin,
  Newspaper,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import { PageRoute, useSchoolApp } from '../context/ThemeContext';
import { useMediaConfig } from '../config/mediaConfig';
import {
  CLASS_PROGRAMS,
  HERITAGE_HIGHLIGHTS,
  HOME_HIGHLIGHT_TABS,
  HomeHighlightTab,
  LEADERSHIP_MESSAGES,
  NOTICES_AND_EVENTS,
  SCHOOL_ACTIVITIES,
  SCHOOL_IDENTITY,
} from '../data/schoolData';
import { SafeImage } from './SafeImage';

/**
 * Dynamic, Scannable Front Page Summary (index_in.php structure)
 * - Reads all photos dynamically from /media-config.json (via useMediaConfig)
 * - Surfaces verified PDF key highlights via crisp interactive tabs, bullet cards,
 *   stat highlights, and activity tags without walls of heavy text.
 */
interface TodayBirthdayItem {
  id: number;
  full_name: string;
  role_or_class: string;
  date_of_birth: string;
  photo_url: string;
}

export const HomeSummaryPage: React.FC = () => {
  const { navigateTo } = useSchoolApp();
  const media = useMediaConfig();
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [activeHighlightId, setActiveHighlightId] =
    useState<HomeHighlightTab['id']>('pedagogy');
  const [todayBirthdays, setTodayBirthdays] = useState<TodayBirthdayItem[]>([]);
  const [todayLabel, setTodayLabel] = useState<string>('15-12-2026');

  const slides = media.heroSlides;
  const safeSlideIdx = heroSlideIdx % slides.length;
  const activeSlide = slides[safeSlideIdx] ?? slides[0];

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [slides.length]);

  useEffect(() => {
    let active = true;
    let midnightTimer: number | undefined;

    const fetchBirthdays = () => {
      fetch('/api/birthdays/today', { cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { dateFormatted?: string; birthdays?: TodayBirthdayItem[] } | null) => {
          if (!active || !data) return;
          setTodayBirthdays(Array.isArray(data.birthdays) ? data.birthdays : []);
          if (data.dateFormatted) {
            setTodayLabel(data.dateFormatted);
          }
        })
        .catch(() => {
          // Graceful fallback to general birthday greeting
        });
    };

    const scheduleMidnightFetch = () => {
      const now = new Date();
      const next = new Date(now);
      next.setHours(24, 0, 5, 0);
      const delay = Math.max(10_000, next.getTime() - now.getTime());
      midnightTimer = window.setTimeout(() => {
        fetchBirthdays();
        scheduleMidnightFetch();
      }, delay);
    };

    fetchBirthdays();
    scheduleMidnightFetch();

    return () => {
      active = false;
      if (midnightTimer !== undefined) window.clearTimeout(midnightTimer);
    };
  }, []);

  const director = LEADERSHIP_MESSAGES.find((m) => m.id === 'director') ?? LEADERSHIP_MESSAGES[0];
  const latestEvents = NOTICES_AND_EVENTS.filter((n) => n.type === 'Event').slice(0, 3);
  const latestNews = NOTICES_AND_EVENTS.filter((n) => n.type === 'News');
  const birthdayNotice = NOTICES_AND_EVENTS.find((n) => n.type === 'Celebration');
  const activeHighlight =
    HOME_HIGHLIGHT_TABS.find((t) => t.id === activeHighlightId) ?? HOME_HIGHLIGHT_TABS[0];

  const classPageMap: Record<string, PageRoute> = {
    playgroup: 'classes-playgroup',
    nursery: 'classes-nursery',
    kg: 'classes-kg',
    prep: 'classes-prep',
  };

  return (
    <div className="cns-theme-transition bg-[var(--cns-surface-tint)]/55">
      {/* Top Admissions & Portal Notice Strip */}
      <div className="cns-theme-transition bg-[var(--cns-frame)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <p className="font-semibold text-center sm:text-left">
            Admissions Open Session 2027-28 (Ages 2+ to 6 as on 31st March, 2027) · Notice dated 01-12-2026
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('portal-login')}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white text-[var(--cns-primary)] font-bold text-xs whitespace-nowrap shrink-0 hover:bg-white/90 transition"
            >
              Student / Parent / Exam Login
            </button>
            <button
              type="button"
              onClick={() => navigateTo('admission')}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[var(--cns-nav-bg)] text-[var(--cns-nav-ink)] font-bold text-xs whitespace-nowrap shrink-0 hover:brightness-95 transition"
            >
              Apply Online (/cns/) &amp; Policy
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Front Page Summary Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* ROW 1: Photo Carousel (8 cols) + Happy Birthday Card (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <figure className="lg:col-span-8 relative rounded-xl overflow-hidden border-2 border-[var(--cns-primary)]/35 bg-[#ffffff] shadow-sm min-h-[270px] sm:min-h-[340px]">
            <SafeImage
              src={activeSlide.src}
              alt={activeSlide.alt}
              className={`w-full h-full lg:absolute lg:inset-0 object-cover ${
                safeSlideIdx === 0 ? 'object-top' : 'object-center'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />

            <button
              type="button"
              onClick={() => setHeroSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#141915] flex items-center justify-center shadow"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setHeroSlideIdx((prev) => (prev + 1) % slides.length)}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#141915] flex items-center justify-center shadow"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <figcaption className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-white/90">{activeSlide.caption}</p>
                <span className="text-xs font-mono-tabular text-white/80 shrink-0">
                  {safeSlideIdx + 1} / {slides.length}
                </span>
              </div>
              <p className="font-display text-base sm:text-xl font-bold mt-1">{activeSlide.alt}</p>
            </figcaption>
          </figure>

          {/* Automated Today's Birthday Wishes Card */}
          <div className="lg:col-span-4 rounded-xl border-2 border-[var(--cns-primary)]/35 bg-[#ffffff] overflow-hidden shadow-sm flex flex-col">
            <div className="cns-theme-transition bg-[var(--cns-primary)] text-white px-4 py-2.5 flex items-center justify-center gap-2">
              <Cake className="w-4 h-4" />
              <h2 className="font-display text-base font-bold">Today&apos;s Birthday Wishes</h2>
            </div>
            {todayBirthdays.length > 0 ? (
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
                  {todayBirthdays.map((person) => (
                    <div
                      key={person.id}
                      className="flex items-center gap-3 rounded-xl bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] p-3"
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden border border-[var(--cns-border)] bg-[#ffffff] shrink-0">
                        <SafeImage
                          src={person.photo_url || media.birthdayCard.src}
                          alt={person.full_name}
                          fallbackLabel={person.full_name.slice(0, 2).toUpperCase()}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[var(--cns-primary)] truncate">
                          {person.full_name}
                        </p>
                        <p className="text-xs font-medium text-[#363d38] truncate">
                          {person.role_or_class}
                        </p>
                        <p className="text-[11px] text-[#5e5e5e] mt-0.5">
                          Wishing you a joyful &amp; bright birthday!
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] font-mono-tabular text-[#5e5e5e] text-center border-t border-black/10 pt-2">
                  Auto-updated daily · {todayLabel}
                </p>
              </div>
            ) : (
              <div className="p-5 flex-1 flex flex-col items-center justify-center text-center space-y-3">
                <div className="w-44 h-32 rounded-xl overflow-hidden border border-black/10">
                  <SafeImage
                    src={media.birthdayCard.src}
                    alt={media.birthdayCard.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-[var(--cns-primary)]">
                    {birthdayNotice?.title ?? 'Happy Birthday — Playgroup (Phulwari)'}
                  </p>
                  <p className="text-xs sm:text-sm text-[#363d38] mt-1.5 leading-relaxed">
                    Praying that your special day brings joy and happiness to you!
                  </p>
                  <p className="text-[11px] font-mono-tabular text-[#5e5e5e] mt-2">
                    {todayLabel} · {SCHOOL_IDENTITY.diamondJubileeLabel}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ROW 2: Original 3-Card Summary Grid (Director Desk · Latest Events · Latest News) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* Card 1: From the Desk of Director */}
          <article className="rounded-xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div className="cns-theme-transition bg-[var(--cns-primary)] text-white px-4 py-2.5">
                <h2 className="font-display text-base font-bold">From the Desk of Director</h2>
              </div>
              <div className="p-5 flex items-start gap-4">
                <div className="shrink-0 text-center">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--cns-accent)] mb-1.5">
                    Director
                  </p>
                  <div className="w-20 h-24 rounded-lg overflow-hidden border border-black/15">
                    <SafeImage
                      src={media.messages.director.src}
                      alt={media.messages.director.alt}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <p className="text-xs font-bold text-[var(--cns-accent-deep)] mt-1.5">
                    {director.author}
                  </p>
                </div>
                <div className="space-y-2 text-xs sm:text-sm text-[#363d38] leading-relaxed">
                  <p className="font-semibold text-[var(--cns-primary)] text-center">
                    || Welcome to the Campus Nursery School ||
                  </p>
                  <p className="text-justify">{director.paragraphs[0]}</p>
                </div>
              </div>
            </div>
            <div className="px-5 py-3 bg-[var(--cns-surface-tint)] border-t border-black/10 flex items-center justify-between">
              <span className="text-xs text-[#5e5e5e]">VC, President &amp; Director</span>
              <button
                type="button"
                onClick={() => navigateTo('messages')}
                className="text-xs font-bold text-[var(--cns-uor-blue)] hover:underline inline-flex items-center gap-1"
              >
                Read All Messages
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>

          {/* Card 2: Latest Events */}
          <article className="rounded-xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div className="cns-theme-transition bg-[var(--cns-primary)] text-white px-4 py-2.5 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <h2 className="font-display text-base font-bold">Latest Events</h2>
              </div>
              <div className="p-5 divide-y divide-black/10">
                {latestEvents.map((ev) => (
                  <div key={ev.id} className="py-2.5 first:pt-0 last:pb-0">
                    <p className="text-xs font-mono-tabular text-[var(--cns-uor-blue)] font-semibold">
                      {ev.date}
                      {ev.time ? ` · ${ev.time}` : ''}
                    </p>
                    <p className="text-sm font-bold text-[#141915] mt-0.5">{ev.title}</p>
                    <p className="text-xs text-[#5e5e5e]">{ev.locationOrSubtitle}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-5 py-3 bg-[var(--cns-surface-tint)] border-t border-black/10 flex items-center justify-between">
              <span className="text-xs text-[#5e5e5e]">60th Diamond Jubilee (2024–25)</span>
              <button
                type="button"
                onClick={() => navigateTo('photos')}
                className="text-xs font-bold text-[var(--cns-uor-blue)] hover:underline inline-flex items-center gap-1"
              >
                View Event Photos
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>

          {/* Card 3: Latest News */}
          <article className="rounded-xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div className="cns-theme-transition bg-[var(--cns-primary)] text-white px-4 py-2.5 flex items-center gap-2">
                <Newspaper className="w-4 h-4" />
                <h2 className="font-display text-base font-bold">Latest News</h2>
              </div>
              <div className="p-5 divide-y divide-black/10">
                {latestNews.map((item) => (
                  <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-xs font-mono-tabular text-[var(--cns-uor-blue)] font-semibold">
                      {item.date}
                      {item.time ? ` · ${item.time}` : ''}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateTo('admission')}
                      className="text-left text-sm font-bold text-[var(--cns-uor-blue)] hover:underline mt-0.5 block"
                    >
                      {item.title}
                    </button>
                    <p className="text-xs text-[#363d38] mt-1">{item.locationOrSubtitle}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-5 py-3 bg-[var(--cns-surface-tint)] border-t border-black/10 flex items-center justify-between">
              <span className="text-xs text-[#5e5e5e]">NEP 2020 &amp; Portal Guide</span>
              <button
                type="button"
                onClick={() => navigateTo('admission')}
                className="text-xs font-bold text-[var(--cns-uor-blue)] hover:underline inline-flex items-center gap-1"
              >
                Admission &amp; Eligibility
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        </div>

        {/* ROW 3: Dynamic Scannable Preschool Classes Summary */}
        <section aria-label="Our Four Early Learning Classes">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#141915]">
                Classes at a Glance (Ages 2 to 6)
              </h2>
              <p className="text-sm text-[#5e5e5e]">
                Four stress-free stages — select any class to open full timings, pedagogy, and activities.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CLASS_PROGRAMS.map((cls) => {
              const firstPhoto = media.classes[cls.id]?.photos?.[0] ?? cls.image;
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => navigateTo(classPageMap[cls.id])}
                  className="text-left rounded-xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm hover:border-[var(--cns-primary)] transition-all group flex flex-col"
                >
                  <div className="h-36 w-full overflow-hidden bg-[#f4f7f5]">
                    <SafeImage
                      src={firstPhoto.src}
                      alt={firstPhoto.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono-tabular text-[var(--cns-accent-deep)] font-semibold">
                        {cls.agePortal2027}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[var(--cns-primary)] mt-0.5">
                        {cls.alternateTitle ?? cls.title}
                      </h3>
                      <p className="text-xs text-[#363d38] mt-1 line-clamp-2">{cls.emphasis}</p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-black/10 text-[11px] font-mono-tabular text-[#5e5e5e] flex items-center justify-between">
                      <span>Summer: {cls.summerTiming}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--cns-primary)]" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ROW 4: Dynamic Scannable "School Highlights at a Glance" Interactive Tabs */}
        <section
          aria-label="School Highlights at a Glance"
          className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm"
        >
          <div className="p-5 sm:p-6 border-b border-[var(--cns-border)] bg-[var(--cns-surface-tint)]/70 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--cns-primary)]">
                <Sparkles className="w-3.5 h-3.5" />
                Key School Facts · Quick Scan
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141915] mt-0.5">
                Why Families Trust Campus Nursery School
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="School highlights categories"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ffffff] border border-[var(--cns-border)] rounded-lg self-start"
            >
              {HOME_HIGHLIGHT_TABS.map((tab) => {
                const isActive = tab.id === activeHighlight.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveHighlightId(tab.id)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[var(--cns-primary)] text-white'
                        : 'text-[#363d38] hover:text-[var(--cns-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#141915]">
                  {activeHighlight.headline}
                </h3>
                <span className="inline-block px-3 py-1 rounded-md bg-[var(--cns-accent-soft)] text-[var(--cns-accent-deep)] text-xs font-semibold">
                  {activeHighlight.keyBadge}
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeHighlight.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 rounded-xl bg-[var(--cns-surface-tint)]/75 border border-black/10 p-3.5 text-xs sm:text-sm text-[#363d38] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--cns-primary)] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div>
                <button
                  type="button"
                  onClick={() => navigateTo(activeHighlight.targetPage)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors"
                >
                  {activeHighlight.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Compact Co-Curricular Strip */}
            <div className="lg:col-span-4 rounded-xl bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-sm font-bold text-[#141915]">
                  Co-Curricular Activities
                </h4>
                <button
                  type="button"
                  onClick={() => navigateTo('photos')}
                  className="text-xs font-bold text-[var(--cns-uor-blue)] hover:underline"
                >
                  Gallery →
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SCHOOL_ACTIVITIES.map((act) => (
                  <span
                    key={act}
                    className="px-2.5 py-1 rounded-md bg-[#ffffff] border border-black/10 text-[11px] font-medium text-[#363d38]"
                  >
                    {act}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ROW 5: Heritage Stats & Quick Section Navigator */}
        <section className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-5 sm:p-6 shadow-sm space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {HERITAGE_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-[var(--cns-surface-tint)] border border-black/10 p-4"
              >
                <p className="text-xs font-medium text-[#5e5e5e]">{item.label}</p>
                <p className="font-display text-2xl font-bold text-[var(--cns-primary)] mt-1 font-mono-tabular">
                  {item.value}
                </p>
                <p className="text-xs text-[#363d38] mt-0.5">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-black/10">
            <h3 className="font-display text-lg font-bold text-[#141915] mb-3">
              Explore School Sections
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: 'Background (1964)', page: 'about-background' as PageRoute, icon: GraduationCap },
                { label: 'Vision & Mission', page: 'about-vision' as PageRoute, icon: GraduationCap },
                { label: 'Infrastructure', page: 'about-infrastructure' as PageRoute, icon: MapPin },
                { label: 'Management & Staff', page: 'about-management' as PageRoute, icon: Users },
                { label: 'Photo Gallery & Voices', page: 'photos' as PageRoute, icon: Images },
                { label: 'Contact & Map', page: 'contact' as PageRoute, icon: Phone },
              ].map((shortcut) => {
                const Icon = shortcut.icon;
                return (
                  <button
                    key={shortcut.page}
                    type="button"
                    onClick={() => navigateTo(shortcut.page)}
                    className="rounded-lg border border-[var(--cns-border)] bg-[#fcfcfc] hover:bg-[var(--cns-primary)] hover:text-white p-3 text-left transition-colors flex flex-col justify-between gap-2 group"
                  >
                    <Icon className="w-4 h-4 text-[var(--cns-primary)] group-hover:text-white" />
                    <span className="text-xs font-semibold">{shortcut.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
