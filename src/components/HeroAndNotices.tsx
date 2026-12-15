import React, { useState } from 'react';
import { ArrowRight, Calendar, MapPin, Phone } from 'lucide-react';
import {
  GENERATED_IMAGES,
  HERITAGE_HIGHLIGHTS,
  NOTICES_AND_EVENTS,
  SCHOOL_IDENTITY,
} from '../data/schoolData';

/**
 * Hero Section & Notices Strip
 * Maps index_in.php (banner carousel, admissions open notice, birthday wish, latest news/events)
 * into a crisp, contemporary parent-friendly opening layout.
 */
export const HeroAndNotices: React.FC = () => {
  const [noticeFilter, setNoticeFilter] = useState<'All' | 'News' | 'Event' | 'Celebration'>('All');
  const [showAllNotices, setShowAllNotices] = useState(false);

  const filteredNotices = NOTICES_AND_EVENTS.filter((item) =>
    noticeFilter === 'All' ? true : item.type === noticeFilter
  );
  const displayedNotices = showAllNotices ? filteredNotices : filteredNotices.slice(0, 3);

  return (
    <section id="top" className="bg-[#fcfcfc]">
      {/* Hero Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Headline, Heritage Context & Single Primary CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#1d532f] mb-3">
                {SCHOOL_IDENTITY.campusSubtitle} · Est. {SCHOOL_IDENTITY.establishedYear} · {SCHOOL_IDENTITY.journeyLabel}
              </p>

              <h1
                className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141915] leading-[1.12] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Joyful Active Learning for Ages 2 to 6 Inside the University Campus
              </h1>

              <p className="text-base sm:text-lg text-[#363d38] leading-relaxed max-w-xl mb-6">
                Founded in 1964 by three campus mothers and run by the non-profit{' '}
                <strong className="font-semibold text-[#141915]">{SCHOOL_IDENTITY.societyName}</strong>{' '}
                (Regd. 1967), Campus Nursery School nurtures Play Group (Phulwari), Nursery, KG, and
                Prep learners in an inclusive, exam-free environment near Gandhi Bhawan.
              </p>

              {/* Admissions Session Notice Line (Uses #f2dbdb / #622423 secondary accent from PDF) */}
              <div className="rounded-xl border border-[#c0504d]/30 bg-[#f2dbdb]/45 px-4 py-3.5 mb-7 max-w-xl">
                <p className="text-sm font-semibold text-[#622423]">
                  Admissions Open Session 2027-28 · Notice dated 01-12-2026
                </p>
                <p className="text-sm text-[#363d38] mt-1">
                  Apply online via the <span className="font-mono-tabular text-xs">/cns/</span> portal
                  or collect forms at the school office from the first week of January.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#admissions"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#1d532f] hover:bg-[#153e23] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d532f]"
                >
                  Apply for Session 2027-28
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#classes"
                  className="inline-flex items-center justify-center px-4 py-3 text-sm sm:text-base font-semibold text-[#1d532f] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Explore Age Groups
                </a>
              </div>

              {/* Clean Contact Quick Metadata */}
              <div className="pt-4 border-t border-[#1d532f]/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#5e5e5e]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#1d532f] shrink-0" />
                  Near Gandhi Bhawan, University of Rajasthan Campus, Jaipur-302004
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                  <Phone className="w-4 h-4 text-[#1d532f] shrink-0" />
                  +91 0141 2711084 · 9413011084
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 Architectural Campus Photo */}
          <div className="lg:col-span-6 flex">
            <figure className="relative w-full rounded-2xl overflow-hidden border border-[#1d532f]/20 bg-[#f4f7f5] flex flex-col">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[360px]">
                <img
                  src={GENERATED_IMAGES.campusBuilding.src}
                  alt={GENERATED_IMAGES.campusBuilding.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                  <p className="text-xs font-medium text-white/85">
                    60th Diamond Jubilee (2024–2025) · Near Gandhi Bhawan
                  </p>
                  <p className="font-display text-lg sm:text-xl font-semibold mt-1">
                    6,000 sq. ft. of open-air lawns, safe play zones, and ventilated classrooms
                  </p>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Operational & Heritage Ribbon */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {HERITAGE_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#1d532f]/20 bg-[#ffffff] p-4 sm:p-5"
            >
              <p className="text-xs font-medium text-[#5e5e5e]">{item.label}</p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#1d532f] mt-1 font-mono-tabular">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-[#363d38] mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Latest News, Events & Celebrations (from index_in.php & activities.php) */}
      <div id="notices" className="border-y border-[#1d532f]/15 bg-[#f4f7f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#622423]">
                Latest News & Events · activities.php
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141915] mt-1">
                Campus Notice Board
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter campus notices"
              className="inline-flex items-center gap-1 p-1 bg-[#ffffff] border border-[#1d532f]/15 rounded-lg self-start sm:self-auto"
            >
              {(['All', 'News', 'Event', 'Celebration'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={noticeFilter === tab}
                  onClick={() => setNoticeFilter(tab)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    noticeFilter === tab
                      ? 'bg-[#1d532f] text-white'
                      : 'text-[#363d38] hover:text-[#1d532f]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {displayedNotices.map((notice) => (
              <article
                key={notice.id}
                className="rounded-xl border border-[#1d532f]/20 bg-[#ffffff] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5e5e5e] font-mono-tabular mb-2">
                    <Calendar className="w-3.5 h-3.5 text-[#1d532f]" />
                    <span>{notice.date}</span>
                    {notice.time && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{notice.time}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="font-sans font-semibold text-[#622423]">{notice.type}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#141915] leading-snug">
                    {notice.title}
                  </h3>
                  <p className="text-xs font-medium text-[#1d532f] mt-1">
                    {notice.locationOrSubtitle}
                  </p>
                  <p className="text-sm text-[#363d38] leading-relaxed mt-2.5">
                    {notice.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#1d532f]/10 text-xs font-mono-tabular text-[#5e5e5e]">
                  Source route: {notice.route}
                </p>
              </article>
            ))}
          </div>

          {filteredNotices.length > 3 && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setShowAllNotices((prev) => !prev)}
                className="px-4 py-2 text-sm font-semibold text-[#1d532f] bg-[#ffffff] border border-[#1d532f]/25 hover:bg-[#1d532f] hover:text-white rounded-lg transition-colors"
              >
                {showAllNotices
                  ? 'Show Fewer Notices'
                  : `View All ${filteredNotices.length} Verified Notices & Events`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
