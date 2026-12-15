import React, { useState } from 'react';
import { BookOpen, Sparkles, Trees, Utensils, ShieldCheck, Quote } from 'lucide-react';
import {
  ALUMNI_AND_PARENTS,
  BACKGROUND_AND_VISION,
  GALLERY_COLLECTIONS,
  GENERATED_IMAGES,
  INFRASTRUCTURE_DETAILS,
  LEADERSHIP_MESSAGES,
  LeadershipMessage,
  SCHOOL_ACTIVITIES,
} from '../data/schoolData';

/**
 * Leadership Messages, Heritage (about.php & vision.php), Infrastructure (infrastructure.php),
 * Gallery (gallery.php), Activities, and Alumni & Parents Speak.
 */
export const MessagesAndHeritage: React.FC = () => {
  const [activeMessageId, setActiveMessageId] = useState<LeadershipMessage['id']>('vc');
  const [heritageTab, setHeritageTab] = useState<'background' | 'vision'>('background');
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'celebrations' | 'active-learning' | 'visits'>('all');

  const activeMessage =
    LEADERSHIP_MESSAGES.find((m) => m.id === activeMessageId) ?? LEADERSHIP_MESSAGES[0];

  const visibleGallery =
    galleryFilter === 'all'
      ? GALLERY_COLLECTIONS
      : GALLERY_COLLECTIONS.filter((g) => g.id === galleryFilter);

  return (
    <>
      {/* SECTION 1: LEADERSHIP MESSAGES (message.php & message.php?message=VC) */}
      <section id="messages" className="py-16 lg:py-20 bg-[#f4f7f5] border-b border-[#1d532f]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#1d532f]">
                Leadership Messages · message.php
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#141915] mt-1.5"
                style={{ textWrap: 'balance' }}
              >
                From the Desk of Patron, President &amp; Director
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Select leadership message"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ffffff] border border-[#1d532f]/15 rounded-lg self-start"
            >
              {LEADERSHIP_MESSAGES.map((msg) => (
                <button
                  key={msg.id}
                  type="button"
                  role="tab"
                  aria-selected={activeMessageId === msg.id}
                  onClick={() => setActiveMessageId(msg.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeMessageId === msg.id
                      ? 'bg-[#1d532f] text-white'
                      : 'text-[#363d38] hover:text-[#1d532f]'
                  }`}
                >
                  {msg.roleTab}
                </button>
              ))}
            </div>
          </div>

          <article className="rounded-2xl border border-[#1d532f]/25 bg-[#ffffff] p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Author Identity & Letterhead Context */}
              <div className="lg:col-span-4 pb-6 lg:pb-0 lg:pr-8 border-b lg:border-b-0 lg:border-r border-[#1d532f]/15">
                <div className="w-16 h-16 rounded-xl bg-[#1d532f] text-white font-display text-xl font-bold flex items-center justify-center mb-4">
                  {activeMessage.author
                    .replace(/^(Prof\.|Dr\.|Mrs\.)\s*(\(Dr\.\)\s*)?/, '')
                    .split(' ')
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join('')}
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141915]">
                  {activeMessage.author}
                </h3>
                <p className="text-sm font-medium text-[#1d532f] mt-1 leading-snug">
                  {activeMessage.designation}
                </p>

                {activeMessage.date && (
                  <p className="text-xs font-mono-tabular text-[#5e5e5e] mt-3">
                    Dated: {activeMessage.date} · {activeMessage.route}
                  </p>
                )}

                {activeMessage.letterheadMeta && (
                  <div className="mt-5 pt-4 border-t border-[#1d532f]/15 space-y-1.5 text-xs text-[#363d38]">
                    {activeMessage.letterheadMeta.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* Message Prose */}
              <div className="lg:col-span-8 space-y-5">
                {activeMessage.quote && (
                  <blockquote className="py-4 border-y border-[#1d532f]/15">
                    <div className="flex items-start gap-3">
                      <Quote className="w-5 h-5 text-[#c0504d] shrink-0 mt-1" />
                      <div>
                        <p className="font-display text-xl sm:text-2xl italic text-[#141915] leading-snug">
                          “{activeMessage.quote}”
                        </p>
                        {activeMessage.quoteAuthor && (
                          <footer className="text-xs sm:text-sm text-[#5e5e5e] mt-1.5">
                            — {activeMessage.quoteAuthor}
                          </footer>
                        )}
                      </div>
                    </div>
                  </blockquote>
                )}

                <div className="space-y-4 max-w-2xl text-base text-[#363d38] leading-relaxed">
                  {activeMessage.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {activeMessage.completenessNote && (
                  <p className="text-xs text-[#622423] bg-[#f2dbdb]/40 border border-[#c0504d]/25 rounded-lg px-3.5 py-2.5">
                    {activeMessage.completenessNote}
                  </p>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 2: HERITAGE, BACKGROUND & VISION (about.php & vision.php) */}
      <section id="about" className="py-16 lg:py-20 bg-[#ffffff] border-b border-[#1d532f]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Sticky Editorial Summary + Garden Image */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#1d532f]">
                  Heritage &amp; Philosophy · about.php · vision.php
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-[#141915] mt-2"
                  style={{ textWrap: 'balance' }}
                >
                  A Cooperative Venture Since 1964
                </h2>
                <p className="text-base text-[#363d38] leading-relaxed mt-3">
                  From 12 children and 3 voluntary teachers to ~200 children and 10 teachers and
                  volunteers—built on voluntary service, zero government aid, and inclusive care.
                </p>
              </div>

              <figure className="rounded-2xl overflow-hidden border border-[#1d532f]/20 bg-[#f4f7f5]">
                <img
                  src={GENERATED_IMAGES.campusGarden.src}
                  alt={GENERATED_IMAGES.campusGarden.alt}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-video object-cover"
                />
                <figcaption className="px-4 py-3 text-xs text-[#5e5e5e] bg-[#fcfcfc] border-t border-[#1d532f]/15">
                  University of Rajasthan Campus environment · Used as M.Sc. Human Development lab
                </figcaption>
              </figure>
            </div>

            {/* Right: Background vs Vision & Mission Switcher */}
            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label="Switch between Background and Vision & Mission"
                className="inline-flex items-center gap-1 p-1 bg-[#f4f7f5] border border-[#1d532f]/15 rounded-lg mb-6"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={heritageTab === 'background'}
                  onClick={() => setHeritageTab('background')}
                  className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    heritageTab === 'background'
                      ? 'bg-[#1d532f] text-white'
                      : 'text-[#363d38] hover:text-[#1d532f]'
                  }`}
                >
                  Background (about.php)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={heritageTab === 'vision'}
                  onClick={() => setHeritageTab('vision')}
                  className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    heritageTab === 'vision'
                      ? 'bg-[#1d532f] text-white'
                      : 'text-[#363d38] hover:text-[#1d532f]'
                  }`}
                >
                  Vision &amp; Mission (vision.php)
                </button>
              </div>

              {heritageTab === 'background' ? (
                <div className="space-y-4 text-base text-[#363d38] leading-relaxed">
                  {BACKGROUND_AND_VISION.backgroundParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {BACKGROUND_AND_VISION.visionMilestones.map((item) => (
                    <div
                      key={item.year}
                      className="pb-6 border-b border-[#1d532f]/15 last:border-b-0 last:pb-0"
                    >
                      <p className="text-xs font-semibold font-mono-tabular text-[#622423]">
                        {item.year}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#141915] mt-1">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#363d38] leading-relaxed mt-2">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: BUILDING & INFRASTRUCTURE (infrastructure.php — 6,000 sq. ft.) */}
      <section id="campus" className="py-16 lg:py-20 bg-[#fcfcfc] border-b border-[#1d532f]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-[#1d532f]">
              Building &amp; Infrastructure · infrastructure.php · {INFRASTRUCTURE_DETAILS.area}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#141915] mt-2"
              style={{ textWrap: 'balance' }}
            >
              Designed for Safe Play, Curiosity &amp; Nature Connection
            </h2>
            <p className="text-base text-[#363d38] leading-relaxed mt-3">
              {INFRASTRUCTURE_DETAILS.summary}
            </p>
          </div>

          {/* 4-Photo Infrastructure Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {[
              {
                img: GENERATED_IMAGES.outdoorPlay,
                title: 'Garden, Swings, Jungle Gym & Sandpit',
                icon: Trees,
              },
              {
                img: GENERATED_IMAGES.activeLearning,
                title: 'Spacious Well-Ventilated Classrooms',
                icon: Sparkles,
              },
              {
                img: GENERATED_IMAGES.nonFireCooking,
                title: 'Non-Fire Cooking Lab & Craft Space',
                icon: Utensils,
              },
              {
                img: GENERATED_IMAGES.libraryHall,
                title: 'Activity Hall & Preschool/Parent Library',
                icon: BookOpen,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <figure
                  key={card.title}
                  className="rounded-xl overflow-hidden border border-[#1d532f]/20 bg-[#ffffff] flex flex-col"
                >
                  <img
                    src={card.img.src}
                    alt={card.img.alt}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <figcaption className="p-4 flex items-start gap-2.5">
                    <Icon className="w-4 h-4 text-[#1d532f] shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-[#141915] leading-snug">
                      {card.title}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          {/* Complete Facility Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INFRASTRUCTURE_DETAILS.facilities.map((fac) => (
              <div
                key={fac.name}
                className="rounded-xl border border-[#1d532f]/15 bg-[#ffffff] p-4"
              >
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1d532f] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#141915]">{fac.name}</h3>
                    <p className="text-xs sm:text-sm text-[#5e5e5e] mt-1 leading-relaxed">
                      {fac.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: ACTIVITIES, GALLERY (gallery.php) & ALUMNI/PARENTS SPEAK */}
      <section id="gallery" className="py-16 lg:py-20 bg-[#ffffff] border-b border-[#1d532f]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Gallery & Activities */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs font-semibold text-[#1d532f]">
                  Student Life &amp; Photo Collections · gallery.php
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-[#141915] mt-1.5"
                  style={{ textWrap: 'balance' }}
                >
                  Celebrations, Active Learning &amp; Field Visits
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter gallery sections"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#f4f7f5] border border-[#1d532f]/15 rounded-lg self-start"
              >
                {[
                  { id: 'all', label: 'All Sections' },
                  { id: 'celebrations', label: 'Celebrations & Functions' },
                  { id: 'active-learning', label: 'Active Learning' },
                  { id: 'visits', label: 'Visits & Demonstrations' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={galleryFilter === tab.id}
                    onClick={() =>
                      setGalleryFilter(
                        tab.id as 'all' | 'celebrations' | 'active-learning' | 'visits'
                      )
                    }
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      galleryFilter === tab.id
                        ? 'bg-[#1d532f] text-white'
                        : 'text-[#363d38] hover:text-[#1d532f]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
              {visibleGallery.map((col) => (
                <article
                  key={col.id}
                  className="rounded-xl border border-[#1d532f]/20 bg-[#fcfcfc] overflow-hidden flex flex-col"
                >
                  <img
                    src={col.image.src}
                    alt={col.image.alt}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-mono-tabular text-[#5e5e5e]">{col.route}</p>
                      <h3 className="font-display text-xl font-bold text-[#141915] mt-1">
                        {col.title}
                      </h3>
                      <p className="text-sm text-[#363d38] leading-relaxed mt-2">{col.summary}</p>
                      <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-[#363d38]">
                        {col.observedMomentsInPdf.map((moment) => (
                          <li key={moment} className="flex items-start gap-2">
                            <span className="text-[#1d532f] font-bold">·</span>
                            <span>{moment}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-4 pt-3 border-t border-[#1d532f]/10 text-xs text-[#5e5e5e]">
                      Archival school photos: [Add original photo files from gallery archive if needed]
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* 10 Core School Activities (from index_in.php) */}
            <div className="rounded-xl border border-[#1d532f]/20 bg-[#f4f7f5] p-6">
              <h3 className="font-display text-xl font-bold text-[#141915]">
                Regular Co-Curricular Activities (index_in.php)
              </h3>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {SCHOOL_ACTIVITIES.map((act, index) => (
                  <div
                    key={act}
                    className="rounded-lg bg-[#ffffff] border border-[#1d532f]/15 px-3.5 py-2.5 text-sm font-medium text-[#141915]"
                  >
                    <span className="text-xs font-mono-tabular text-[#1d532f] mr-1.5">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    {act}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Alumni & Parents Speak */}
          <div>
            <div className="mb-6">
              <p className="text-xs font-semibold text-[#622423]">
                Community Voices · index_in.php
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141915] mt-1">
                Alumni &amp; Parents Speak
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ALUMNI_AND_PARENTS.map((voice) => (
                <div
                  key={voice.name}
                  className="rounded-xl border border-[#1d532f]/20 bg-[#fcfcfc] p-5"
                >
                  <p className="text-xs font-semibold text-[#1d532f]">{voice.group}</p>
                  <h4 className="font-display text-lg font-bold text-[#141915] mt-0.5">
                    {voice.name}
                  </h4>
                  <p className="text-sm text-[#5e5e5e] mt-2 leading-relaxed">{voice.quote}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
