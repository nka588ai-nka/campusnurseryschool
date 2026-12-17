import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Cake,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  Images,
  Lock,
  MapPin,
  Newspaper,
  Phone,
  Sparkles,
  Trees,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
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
import { BuntingGarland, StageEmblem } from './PreschoolMotifs';
import { SafeImage } from './SafeImage';

interface TodayBirthdayItem {
  id: number;
  full_name: string;
  role_or_class: string;
  date_of_birth: string;
  photo_url: string;
}

const ACTIVITY_DETAILS: Record<
  string,
  { space: string; summary: string; target: PageRoute }
> = {
  'Fun Fair / Role Play': {
    space: 'School Grounds & Large Activity Hall',
    summary:
      'Play-way role play, doll play, and festive fair stalls helping children build imagination, peer sharing, and joyful communication.',
    target: 'classes-playgroup',
  },
  'Science / Cultural Activities': {
    space: 'Outdoor Lawns & Activity Hall',
    summary:
      'Everyday nature inquiry with magnifying lenses, water-play boat experiments, and cultural showcases across the academic session.',
    target: 'photos',
  },
  'Educational Trip': {
    space: 'Field Trips & Safety Visits',
    summary:
      'Guided educational outings and on-campus demonstrations such as the Jaipur Fire Service engine and 108 Emergency Ambulance visits.',
    target: 'photos',
  },
  'Grandparents Day': {
    space: 'Campus Nursery School Hall',
    summary:
      'Intergenerational celebration welcoming families onto campus with songs, stories, and joyful student presentations.',
    target: 'photos',
  },
  Exhibitions: {
    space: 'Spacious Ventilated Classrooms',
    summary:
      'Showcasing children’s clay modelling, origami, craft sketchbooks, collage work, and hands-on theme projects to parents.',
    target: 'classes-prep',
  },
  'Non-Fire Cooking': {
    space: 'Dedicated Non-Fire Cooking Lab',
    summary:
      'Safe, supervised culinary discovery where young learners explore ingredients, hygiene, and everyday food skills.',
    target: 'about-infrastructure',
  },
  'Sand Play / Plantation': {
    space: '6,000 sq. ft. Green Garden & Sandpit',
    summary:
      'Tactile sandpit play and caring for potted saplings across the lush green campus lawn near Gandhi Bhawan.',
    target: 'about-infrastructure',
  },
  'Meditation / Health Check-Up': {
    space: 'Calm Indoor Hall & Wellness Sessions',
    summary:
      'Gentle mindfulness, personal health and hygiene awareness, and periodic child wellness check-ups.',
    target: 'classes-prep',
  },
  'National Festivals / Celebrations': {
    space: 'Campus Stage & School Grounds',
    summary:
      'Celebrating national days, Janmashtami, Baisakhi, and the Annual Function together with parents and educators.',
    target: 'photos',
  },
  'Self Help': {
    space: 'All Four Pre-Primary Stages',
    summary:
      'Building everyday independence—tidying play materials, basic courtesies, and caring for surroundings.',
    target: 'classes-playgroup',
  },
};

export const HomeSummaryPage: React.FC = () => {
  const { navigateTo } = useSchoolApp();
  const media = useMediaConfig();
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [heroCardTab, setHeroCardTab] = useState<'eligibility' | 'portal'>('eligibility');
  const [quickDob, setQuickDob] = useState('2023-08-15');
  const [activeHighlightId, setActiveHighlightId] =
    useState<HomeHighlightTab['id']>('pedagogy');
  const [selectedActivity, setSelectedActivity] = useState<string>(SCHOOL_ACTIVITIES[0]);
  const [selectedAgeFilter, setSelectedAgeFilter] = useState<string | null>(null);
  const [todayBirthdays, setTodayBirthdays] = useState<TodayBirthdayItem[]>([]);
  const [todayLabel, setTodayLabel] = useState<string>('15-12-2026');

  const slides = media.heroSlides;
  const safeSlideIdx = slides.length > 0 ? heroSlideIdx % slides.length : 0;
  const activeSlide = slides[safeSlideIdx] ?? slides[0];

  const getHeroObjectPositionClass = (src?: string) => {
    if (!src) return 'object-center';
    if (src.includes('celebrations-1.jpg')) return 'object-[50%_20%]';
    if (src.includes('WhatsApp_Image_2026-12-15_at_20.23.37_38d77657.jpeg')) return 'object-[50%_22%]';
    if (src.includes('DSC_8259_ac3c65ac.JPG')) return 'object-[50%_38%]';
    if (src.includes('NUR6-min_ed885655.jpg')) return 'object-[50%_38%]';
    if (src.includes('CNS-0-2023-11-05-21-08-33_4d391f0f.jpg')) return 'object-[50%_38%]';
    if (src.includes('DSC_7939_41f46587.JPG')) return 'object-[50%_52%]';
    if (src.includes('DSC_7840_30106712.JPG')) return 'object-[50%_58%]';
    return 'object-center';
  };

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = window.setTimeout(() => {
      setHeroSlideIdx((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearTimeout(id);
  }, [heroSlideIdx, slides.length]);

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

  const computeQuickAge = (dobStr: string) => {
    if (!dobStr) return null;
    const dob = new Date(dobStr);
    if (Number.isNaN(dob.getTime())) return null;
    const cutoff = new Date('2027-03-31');
    let years = cutoff.getFullYear() - dob.getFullYear();
    let months = cutoff.getMonth() - dob.getMonth();
    if (cutoff.getDate() < dob.getDate()) months -= 1;
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    const matched = CLASS_PROGRAMS.find((c) => years >= c.minAgeYears && years < c.maxAgeYears);
    return { years, months, matched };
  };

  const quickAgeResult = computeQuickAge(quickDob);
  const director = LEADERSHIP_MESSAGES.find((m) => m.id === 'director') ?? LEADERSHIP_MESSAGES[0];
  const latestEvents = NOTICES_AND_EVENTS.filter((n) => n.type === 'Event').slice(0, 3);
  const latestNews = NOTICES_AND_EVENTS.filter((n) => n.type === 'News');
  const birthdayNotice = NOTICES_AND_EVENTS.find((n) => n.type === 'Celebration');
  const activeHighlight =
    HOME_HIGHLIGHT_TABS.find((t) => t.id === activeHighlightId) ?? HOME_HIGHLIGHT_TABS[0];
  const activeActivityMeta = ACTIVITY_DETAILS[selectedActivity] ?? ACTIVITY_DETAILS[SCHOOL_ACTIVITIES[0]];

  const classPageMap: Record<string, PageRoute> = {
    playgroup: 'classes-playgroup',
    nursery: 'classes-nursery',
    kg: 'classes-kg',
    prep: 'classes-prep',
  };

  const campusStoryTiles = [
    {
      img: media.campusInfrastructure.buildingCollage,
      title: 'Gandhi Bhawan Campus & Jungle Gym',
      subtitle: '6,000 sq. ft. dedicated learning grounds',
      route: 'about-infrastructure' as PageRoute,
      featured: true,
    },
    {
      img: media.campusInfrastructure.outdoorLawn,
      title: 'Open Green Lawn Play',
      subtitle: 'Hula hoops & free outdoor movement',
      route: 'about-infrastructure' as PageRoute,
    },
    {
      img: media.campusInfrastructure.plantation,
      title: 'Garden Plantation',
      subtitle: 'Hands-on sapling care',
      route: 'photos' as PageRoute,
    },
    {
      img: media.campusInfrastructure.natureObservation,
      title: 'Nature Observation',
      subtitle: 'Guided outdoor curiosity',
      route: 'photos' as PageRoute,
    },
    {
      img: media.gallery.visits.photos[0],
      title: 'Safety & Community Visits',
      subtitle: 'Jaipur Fire Service & 108 Ambulance',
      route: 'photos' as PageRoute,
    },
  ];

  const handleSelectAgeFilterAndScroll = (stageId: string | null) => {
    setSelectedAgeFilter(stageId);
    const el = document.getElementById('cns-learning-stages');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="cns-theme-transition bg-[#ffffff]">
      {/* =====================================================================
          HERO STAGE: Merged EuroKids Preschool Showcase + JECRC Slider & Ticker
         ===================================================================== */}
      <section className="relative overflow-hidden cns-theme-transition bg-gradient-to-br from-[#ffffff] via-[var(--cns-surface-tint)] to-[var(--cns-nav-bg)]/20">
        {/* Theme-aware playful preschool accent curve backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        >
          <path
            d="M820,-40 C980,80 960,260 1120,380 C1230,460 1350,500 1480,520 L1480,-40 Z"
            fill="var(--cns-nav-bg)"
            fillOpacity="0.28"
          />
          <circle cx="775" cy="92" r="24" fill="var(--cns-nav-bg)" fillOpacity="0.45" />
          <circle cx="885" cy="435" r="14" fill="var(--cns-accent)" fillOpacity="0.25" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            {/* LEFT ZONE: EuroKids-style Headline + 3 Verified Preschool Pillars */}
            <div className="lg:col-span-4 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--cns-accent-deep)] mb-2">
                  University of Rajasthan Campus · Est. 1964
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#141915] leading-[1.15] text-balance">
                  Give Your Child the{' '}
                  <span className="text-[var(--cns-primary)]">Right Start</span> at Campus Nursery
                  School
                </h1>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full cns-theme-transition bg-[var(--cns-nav-bg)] text-[var(--cns-nav-ink)] flex items-center justify-center shrink-0 shadow-xs">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#141915]">
                      Play-Way &amp; NEP 2020 Curriculum
                    </p>
                    <p className="text-xs text-[#363d38]">
                      Four-tier progression · No exams · Regular joyful assessment
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full cns-theme-transition bg-[var(--cns-nav-bg)] text-[var(--cns-nav-ink)] flex items-center justify-center shrink-0 shadow-xs">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#141915]">
                      60+ Years Cooperative Care (Since 1964)
                    </p>
                    <p className="text-xs text-[#363d38]">
                      Faculty, parents &amp; M.Sc. Human Development guidance
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full cns-theme-transition bg-[var(--cns-nav-bg)] text-[var(--cns-nav-ink)] flex items-center justify-center shrink-0 shadow-xs">
                    <Trees className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#141915]">
                      6,000 sq. ft. Open Campus Grounds
                    </p>
                    <p className="text-xs text-[#363d38]">
                      Near Gandhi Bhawan · Jungle gym, sandpit &amp; splash pool
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CENTER ZONE: Campus Showcase Slider with JECRC Chevrons + EuroKids Circular Badge */}
            <div className="lg:col-span-4 relative">
              <div className="relative w-full h-[310px] sm:h-[360px] lg:h-[372px] rounded-2xl overflow-hidden border-2 border-[var(--cns-primary)]/30 bg-[#141915] shadow-lg">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeSlide.src}-${safeSlideIdx}`}
                    initial={{ opacity: 0.35 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <SafeImage
                      src={activeSlide.src}
                      alt={activeSlide.alt}
                      className={`block w-full h-full object-cover ${getHeroObjectPositionClass(
                        activeSlide.src
                      )}`}
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                <button
                  type="button"
                  onClick={() =>
                    setHeroSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
                  }
                  aria-label="Previous campus slide"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#141915] flex items-center justify-center shadow transition-transform hover:scale-105"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setHeroSlideIdx((prev) => (prev + 1) % slides.length)}
                  aria-label="Next campus slide"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#141915] flex items-center justify-center shadow transition-transform hover:scale-105"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-0 inset-x-0 z-10 p-4 text-white">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-xs text-[11px] font-semibold font-mono-tabular text-white/95 shrink-0">
                      Campus Moments ({safeSlideIdx + 1} / {slides.length})
                    </span>
                    <div className="flex items-center gap-1 shrink-0" role="tablist" aria-label="Hero slide dots">
                      {slides.map((s, idx) => (
                        <button
                          key={`${s.src}-${idx}`}
                          type="button"
                          role="tab"
                          aria-selected={idx === safeSlideIdx}
                          aria-label={`Slide ${idx + 1} of ${slides.length}`}
                          onClick={() => setHeroSlideIdx(idx)}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === safeSlideIdx ? 'w-4 bg-[var(--cns-nav-bg)]' : 'w-1.5 bg-white/60 hover:bg-white/85'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="font-display text-sm sm:text-base font-bold leading-snug line-clamp-2">
                    {activeSlide.caption || activeSlide.alt}
                  </p>
                </div>
              </div>

              {/* Tilted circular green Admissions badge inspired by EuroKids */}
              <div
                aria-hidden="true"
                className="hidden sm:flex flex-col items-center justify-center text-center w-24 h-24 rounded-full bg-[var(--cns-green)] text-white shadow-lg border-2 border-white -rotate-6 absolute -top-3 -left-3 pointer-events-none px-2"
              >
                <span className="text-[10px] font-semibold uppercase tracking-wide leading-tight">
                  Admissions Open
                </span>
                <span className="font-display text-base font-bold leading-none mt-1 font-mono-tabular">
                  2027-28
                </span>
              </div>
            </div>

            {/* RIGHT ZONE: EuroKids-Style Floating Theme-Colored Admissions & Portal Card */}
            <div className="lg:col-span-4 rounded-2xl cns-theme-transition bg-[var(--cns-primary)] text-white shadow-xl border border-white/15 overflow-hidden">
              <div className="bg-[var(--cns-primary-dark)] px-5 py-3.5 text-center border-b border-white/15">
                <p className="font-display text-lg font-bold tracking-wide">
                  Admissions Open 2027-28
                </p>
                <div className="mt-2.5 inline-flex items-center gap-1 p-1 rounded-lg bg-black/25">
                  <button
                    type="button"
                    onClick={() => setHeroCardTab('eligibility')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      heroCardTab === 'eligibility'
                        ? 'bg-white text-[var(--cns-primary)]'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    Age Eligibility
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroCardTab('portal')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      heroCardTab === 'portal'
                        ? 'bg-white text-[var(--cns-primary)]'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    Portal Logins
                  </button>
                </div>
              </div>

              {heroCardTab === 'eligibility' ? (
                <div className="p-5 space-y-4">
                  <div>
                    <label
                      htmlFor="hero-dob"
                      className="block text-xs font-semibold text-white/90 mb-1.5"
                    >
                      Check Child&apos;s Class Eligibility (as on 31 March, 2027)
                    </label>
                    <input
                      id="hero-dob"
                      type="date"
                      value={quickDob}
                      onChange={(e) => setQuickDob(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white text-[#141915] rounded-lg font-mono-tabular focus:outline-2 focus:outline-[var(--cns-nav-bg)]"
                    />
                  </div>

                  <div className="rounded-xl bg-black/20 border border-white/15 p-3.5">
                    {quickAgeResult ? (
                      <>
                        <p className="text-[11px] font-mono-tabular text-white/80">
                          Age on 31-03-2027: {quickAgeResult.years} yrs, {quickAgeResult.months} mos
                        </p>
                        {quickAgeResult.matched ? (
                          <div className="mt-1">
                            <p className="font-display text-lg font-bold text-[var(--cns-nav-bg)]">
                              Eligible: {quickAgeResult.matched.alternateTitle ?? quickAgeResult.matched.title}
                            </p>
                            <p className="text-xs text-white/90 mt-0.5">
                              {quickAgeResult.matched.summerTiming} (Summer) ·{' '}
                              {quickAgeResult.matched.winterTiming} (Winter)
                            </p>
                          </div>
                        ) : (
                          <p className="text-xs font-semibold text-[var(--cns-nav-bg)] mt-1">
                            Admissions cover ages 2+ to under 6 years across Play Group to Prep.
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="text-xs text-white/80">
                        Select child&apos;s date of birth to match a class.
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('admission')}
                      className="w-full py-2.5 px-4 rounded-lg cns-theme-transition bg-[var(--cns-accent)] hover:brightness-110 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition"
                    >
                      Apply Online (/cns/) &amp; Policy
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className="text-[11px] text-center text-white/80">
                      Notice dated 01-12-2026 · Fee refund &amp; concession rules included
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-5 space-y-3">
                  <p className="text-xs text-white/90 leading-relaxed">
                    Direct portal access for Admissions, Exam users, and Photo &amp; Birthday
                    administration:
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateTo('portal-login')}
                    className="w-full py-2.5 px-4 rounded-lg bg-white text-[var(--cns-primary)] font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/90 transition"
                  >
                    <Lock className="w-4 h-4" />
                    Student / Parent / Exam Login
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('admission')}
                    className="w-full py-2.5 px-4 rounded-lg bg-[var(--cns-nav-bg)] text-[var(--cns-nav-ink)] font-bold text-sm flex items-center justify-center gap-2 hover:brightness-95 transition"
                  >
                    Session 2027-28 Online Form (/cns/)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('admin-media')}
                    className="w-full py-2 px-4 rounded-lg bg-black/25 hover:bg-black/35 text-white/90 text-xs font-semibold transition"
                  >
                    Admin Media &amp; Birthday Manager (/admin/media)
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* JECRC Bottom Hero Full-Width Accent Announcement Bar */}
        <div className="cns-theme-transition bg-[var(--cns-frame)] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold">
            <p className="text-center sm:text-left">
              Applications Open for Session 2027-28 · Play Group (2+), Nursery (3+), KG (4+), Prep
              (5+)
            </p>
            <div className="flex items-center gap-4 shrink-0 font-mono-tabular">
              <span>Contact Us: +91 0141 2711084, 9413011084</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          EUROKIDS-STYLE MIDDLE QUICK-STAGE FINDER BAR
         ===================================================================== */}
      <section
        aria-label="Quick Class Stage Finder"
        className="cns-theme-transition bg-[var(--cns-surface-tint)] border-b border-[var(--cns-border)] py-7"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--cns-primary)]">
            Find the Right Early Learning Stage for Your Child
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { id: 'playgroup', label: 'Play Group (2+ to 3 yrs)' },
              { id: 'nursery', label: 'Nursery (3+ to 4 yrs)' },
              { id: 'kg', label: 'KG (4+ to 5 yrs)' },
              { id: 'prep', label: 'Prep (5+ to 6 yrs)' },
            ].map((pill) => {
              const active = selectedAgeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => handleSelectAgeFilterAndScroll(pill.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white shadow-xs transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[var(--cns-primary)] ring-2 ring-offset-2 ring-[var(--cns-primary)]'
                      : 'bg-[var(--cns-accent)] hover:brightness-110'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => navigateTo('admission')}
              className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] shadow-xs transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              Check Eligibility &amp; Fee Policy
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MAIN FRONT PAGE CONTENT SECTIONS
         ===================================================================== */}
      <div className="cns-theme-transition bg-[var(--cns-surface-tint)]/45 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* ROW 1: 2x2 Editorial Grid — Birthday Wishes, Director's Desk, Latest Events & Latest News */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Automated Today's Birthday Wishes Card with Bunting Garland */}
            <article className="cns-lift-card rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm flex flex-col">
              <div className="cns-theme-transition bg-[var(--cns-primary)] text-white px-5 py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Cake className="w-4 h-4" />
                  <h2 className="font-display text-base font-bold">
                    Today&apos;s Birthday Wishes
                  </h2>
                </div>
                <span className="text-[11px] font-mono-tabular text-white/85">{todayLabel}</span>
              </div>
              <div className="bg-[var(--cns-surface-tint)] px-3 pt-1">
                <BuntingGarland className="w-full h-5" />
              </div>
              {todayBirthdays.length > 0 ? (
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[250px] overflow-y-auto pr-1">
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
                            Joyful birthday wishes!
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] font-mono-tabular text-[#5e5e5e] text-center border-t border-black/10 pt-2.5">
                    Auto-updated daily · {todayLabel}
                  </p>
                </div>
              ) : (
                <div className="p-5 flex-1 flex flex-col sm:flex-row items-center gap-5">
                  <div className="w-44 h-32 rounded-xl overflow-hidden border border-[var(--cns-border)] shrink-0 shadow-xs">
                    <SafeImage
                      src={media.birthdayCard.src}
                      alt={media.birthdayCard.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center sm:text-left space-y-1.5">
                    <p className="font-display text-lg font-bold text-[var(--cns-primary)]">
                      {birthdayNotice?.title ?? 'Happy Birthday — Playgroup (Phulwari)'}
                    </p>
                    <p className="text-xs sm:text-sm text-[#363d38] leading-relaxed">
                      Praying that your special day brings joy and happiness to you!
                    </p>
                    <p className="text-xs font-mono-tabular text-[#5e5e5e]">
                      {todayLabel} · {SCHOOL_IDENTITY.diamondJubileeLabel}
                    </p>
                  </div>
                </div>
              )}
            </article>

            {/* From the Desk of Director */}
            <article className="cns-lift-card rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <div className="cns-theme-transition bg-[var(--cns-primary)] text-white px-5 py-3">
                  <h2 className="font-display text-base font-bold">From the Desk of Director</h2>
                </div>
                <div className="p-5 flex items-start gap-4">
                  <div className="shrink-0 text-center">
                    <div className="w-20 h-24 rounded-xl overflow-hidden border border-black/15">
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
                    <p className="font-semibold text-[var(--cns-primary)]">
                      {director.letterTitle ?? 'Welcome to the Campus Nursery School'}
                    </p>
                    <p className="text-justify">{director.paragraphs[0]}</p>
                    {director.paragraphs[2] && (
                      <p className="text-justify font-medium text-[#141915]">
                        {director.paragraphs[2]}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <div className="px-5 py-3 bg-[var(--cns-surface-tint)] border-t border-black/10 flex items-center justify-between">
                <span className="text-xs text-[#5e5e5e]">Patron (VC), President &amp; Director</span>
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

            {/* Latest Events */}
            <article className="cns-lift-card rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <div className="cns-theme-transition bg-[var(--cns-primary)] text-white px-5 py-3 flex items-center gap-2">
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

            {/* Latest News */}
            <article className="cns-lift-card rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <div className="cns-theme-transition bg-[var(--cns-primary)] text-white px-5 py-3 flex items-center gap-2">
                  <Newspaper className="w-4 h-4" />
                  <h2 className="font-display text-base font-bold">Latest News &amp; Notices</h2>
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

          {/* ROW 2: Four-Stage Learning Journey with Custom Stage Emblems */}
          <section
            id="cns-learning-stages"
            aria-label="Our Four Early Learning Classes"
            className="space-y-4 scroll-mt-28"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[var(--cns-primary)]">
                  Four-Tier Stress-Free System · No Exams · Regular Assessment
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141915] text-balance mt-0.5">
                  Early Learning Journey (Ages 2 to 6)
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#ffffff] border border-[var(--cns-border)] rounded-lg self-start">
                <span className="px-2.5 text-xs font-semibold text-[#5e5e5e] whitespace-nowrap">
                  Filter Age:
                </span>
                {[
                  { id: null, label: 'All Stages' },
                  { id: 'playgroup', label: '2+ to 3 yrs' },
                  { id: 'nursery', label: '3+ to 4 yrs' },
                  { id: 'kg', label: '4+ to 5 yrs' },
                  { id: 'prep', label: '5+ to 6 yrs' },
                ].map((opt) => {
                  const isSelected = selectedAgeFilter === opt.id;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSelectedAgeFilter(opt.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[var(--cns-primary)] text-white'
                          : 'text-[#363d38] hover:text-[var(--cns-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CLASS_PROGRAMS.map((cls, stepIdx) => {
                const firstPhoto = media.classes[cls.id]?.photos?.[0] ?? cls.image;
                const isHighlighted = selectedAgeFilter === cls.id;
                const isDimmed = selectedAgeFilter !== null && selectedAgeFilter !== cls.id;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => navigateTo(classPageMap[cls.id])}
                    className={`cns-lift-card text-left rounded-2xl border bg-[#ffffff] overflow-hidden shadow-sm transition-all group flex flex-col ${
                      isHighlighted
                        ? 'border-[var(--cns-primary)] ring-2 ring-[var(--cns-primary)]/30'
                        : 'border-[var(--cns-border)] hover:border-[var(--cns-primary)]'
                    } ${isDimmed ? 'opacity-65' : 'opacity-100'}`}
                  >
                    <div className="relative h-40 w-full overflow-hidden bg-[#f4f7f5]">
                      <SafeImage
                        src={firstPhoto.src}
                        alt={firstPhoto.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute top-3 left-3">
                        <StageEmblem stage={cls.id} className="w-10 h-10 drop-shadow-sm" />
                      </div>
                      <span className="absolute bottom-2.5 left-3 text-xs font-mono-tabular text-white font-semibold">
                        Stage 0{stepIdx + 1} · {cls.minAgeYears}+ to {cls.maxAgeYears} yrs
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        {isHighlighted && (
                          <p className="text-xs font-bold text-[var(--cns-accent-deep)] mb-1">
                            Recommended Stage for Age {cls.minAgeYears}+ to {cls.maxAgeYears}
                          </p>
                        )}
                        <h3 className="font-display text-lg font-bold text-[var(--cns-primary)]">
                          {cls.alternateTitle ?? cls.title}
                        </h3>
                        <p className="text-xs text-[#363d38] mt-1 line-clamp-2 leading-relaxed">
                          {cls.emphasis}
                        </p>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-black/10 text-[11px] font-mono-tabular text-[#5e5e5e] flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 truncate">
                          <Clock className="w-3 h-3 shrink-0 text-[var(--cns-primary)]" />
                          {cls.summerTiming}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--cns-primary)] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ROW 3: Asymmetric "Inside Campus Life" Visual Photo Story Bento Grid */}
          <section aria-label="Inside Campus Life Photo Showcase" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[var(--cns-primary)]">
                  Real Moments on Campus · University of Rajasthan
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141915] text-balance mt-0.5">
                  6,000 sq. ft. of Open Air, Curiosity &amp; Joy
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('photos')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--cns-uor-blue)] hover:underline self-start sm:self-auto"
              >
                Open Full Photo Gallery
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {campusStoryTiles.map((tile) => (
                <button
                  key={tile.title}
                  type="button"
                  onClick={() => navigateTo(tile.route)}
                  className={`group relative rounded-2xl overflow-hidden border border-[var(--cns-border)] bg-[#ffffff] text-left shadow-sm ${
                    tile.featured
                      ? 'md:col-span-2 md:row-span-2 min-h-[260px] md:min-h-[340px]'
                      : 'min-h-[162px]'
                  }`}
                >
                  <SafeImage
                    src={tile.img.src}
                    alt={tile.img.alt}
                    className="w-full h-full md:absolute md:inset-0 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                    <p className="text-[11px] text-white/85">{tile.subtitle}</p>
                    <p className="font-display text-base sm:text-lg font-bold leading-snug mt-0.5">
                      {tile.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* ROW 4: Dynamic Scannable "School Highlights at a Glance" + Interactive Activity Explorer */}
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
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#141915]">
                    {activeHighlight.headline}
                  </h3>
                  <span className="text-xs font-semibold text-[var(--cns-accent-deep)]">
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

              {/* Interactive Co-Curricular Activity Explorer */}
              <div className="lg:col-span-5 rounded-xl bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-base font-bold text-[#141915]">
                    Explore Co-Curricular Activities
                  </h4>
                  <button
                    type="button"
                    onClick={() => navigateTo('photos')}
                    className="text-xs font-bold text-[var(--cns-uor-blue)] hover:underline"
                  >
                    Gallery →
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="School activities">
                  {SCHOOL_ACTIVITIES.map((act) => {
                    const active = selectedActivity === act;
                    return (
                      <button
                        key={act}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedActivity(act)}
                        className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors ${
                          active
                            ? 'bg-[var(--cns-primary)] text-white border-[var(--cns-primary)]'
                            : 'bg-[#ffffff] text-[#363d38] border-black/10 hover:border-[var(--cns-primary)]'
                        }`}
                      >
                        {act}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-lg bg-[#ffffff] border border-[var(--cns-border)] p-3.5 space-y-1.5">
                  <p className="text-[11px] font-semibold text-[var(--cns-primary)]">
                    {activeActivityMeta.space}
                  </p>
                  <p className="text-sm font-bold text-[#141915]">{selectedActivity}</p>
                  <p className="text-xs text-[#363d38] leading-relaxed">
                    {activeActivityMeta.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateTo(activeActivityMeta.target)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--cns-uor-blue)] hover:underline pt-1"
                  >
                    Explore Related Section
                    <ArrowRight className="w-3 h-3" />
                  </button>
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
    </div>
  );
};
