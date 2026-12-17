import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { PageRoute, useSchoolApp } from '../context/ThemeContext';
import { useMediaConfig } from '../config/mediaConfig';
import { CLASS_PROGRAMS, ClassProgram } from '../data/schoolData';
import { StageEmblem } from './PreschoolMotifs';
import { SafeImage } from './SafeImage';

const CLASS_TO_ROUTE: Record<ClassProgram['id'], PageRoute> = {
  playgroup: 'classes-playgroup',
  nursery: 'classes-nursery',
  kg: 'classes-kg',
  prep: 'classes-prep',
};

const ROUTE_TO_CLASS: Partial<Record<PageRoute, ClassProgram['id']>> = {
  'classes-playgroup': 'playgroup',
  'classes-nursery': 'nursery',
  'classes-kg': 'kg',
  'classes-prep': 'prep',
};

/**
 * Dedicated Classes Page (playgroup.php, nursery.php, kg.php, prep.php)
 * Displays clean tab navigation between the 4 age groups and focuses on one class at a time.
 * Supports single or multiple collage photos configured in /media-config.json.
 */
export const ClassesSection: React.FC = () => {
  const { currentPage, navigateTo } = useSchoolApp();
  const media = useMediaConfig();
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);

  const activeId: ClassProgram['id'] = ROUTE_TO_CLASS[currentPage] ?? 'playgroup';
  const activeIndex = CLASS_PROGRAMS.findIndex((c) => c.id === activeId);
  const resolvedIndex = activeIndex >= 0 ? activeIndex : 0;
  const activeClass = CLASS_PROGRAMS[resolvedIndex];
  const prevClass = resolvedIndex > 0 ? CLASS_PROGRAMS[resolvedIndex - 1] : null;
  const nextClass =
    resolvedIndex < CLASS_PROGRAMS.length - 1 ? CLASS_PROGRAMS[resolvedIndex + 1] : null;

  const configuredPhotos = media.classes[activeId]?.photos;
  const photos =
    configuredPhotos && configuredPhotos.length > 0
      ? configuredPhotos
      : [{ src: activeClass.image.src, alt: activeClass.image.alt }];
  const heroPhoto = photos[selectedPhotoIdx] ?? photos[0];

  return (
    <section className="py-8 sm:py-12 cns-theme-transition bg-[var(--cns-surface-tint)]/45 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Breadcrumb + Sibling Class Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[var(--cns-border)]">
          <div>
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--cns-primary)] hover:underline mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home Summary
            </button>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#141915]">
              Classes &amp; Curriculum
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Select class"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ffffff] border border-[var(--cns-border)] rounded-lg self-start"
          >
            {CLASS_PROGRAMS.map((program) => {
              const isSelected = program.id === activeId;
              return (
                <button
                  key={program.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedPhotoIdx(0);
                    navigateTo(CLASS_TO_ROUTE[program.id]);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[var(--cns-primary)] text-white'
                      : 'text-[#363d38] hover:text-[var(--cns-primary)]'
                  }`}
                >
                  {program.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Class Card */}
        <motion.div
          key={activeId}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Image Column */}
            <div className="lg:col-span-5 flex flex-col bg-[#f4f7f5]">
              <div className="relative flex-1 min-h-[260px]">
                <SafeImage
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fallbackLabel={activeClass.alternateTitle ?? activeClass.title}
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                  <p className="text-xs font-mono-tabular text-white/85">
                    Source: {activeClass.route}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                    {activeClass.alternateTitle ?? activeClass.title}
                  </h2>
                  <p className="text-sm text-white/90 mt-1">{activeClass.ageApril1}</p>
                  <p className="text-xs font-mono-tabular text-white/80 mt-1">
                    Session 2027-28 Portal Criteria: {activeClass.agePortal2027}
                  </p>
                </div>
              </div>

              {photos.length > 1 && (
                <div className="p-3 bg-[#ffffff] border-t border-[var(--cns-border)] flex flex-wrap gap-2">
                  {photos.map((photo, idx) => (
                    <button
                      key={`${photo.src}-${idx}`}
                      type="button"
                      onClick={() => setSelectedPhotoIdx(idx)}
                      className={`w-16 h-12 rounded-md overflow-hidden border-2 transition ${
                        selectedPhotoIdx === idx
                          ? 'border-[var(--cns-primary)]'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
              {/* Stage Header with Custom Motif & Timings */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--cns-border)]">
                <div className="flex items-center gap-3.5">
                  <StageEmblem stage={activeId} className="w-12 h-12 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--cns-primary)]">
                      Stage {String(resolvedIndex + 1).padStart(2, '0')} of 04
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#141915]">
                      {activeClass.alternateTitle ?? activeClass.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
                  <div className="flex items-center gap-1.5 text-[#141915]">
                    <Clock className="w-4 h-4 text-[var(--cns-primary)]" />
                    <span>
                      <strong>Summer:</strong>{' '}
                      <span className="font-mono-tabular">{activeClass.summerTiming}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#141915]">
                    <Clock className="w-4 h-4 text-[var(--cns-accent-deep)]" />
                    <span>
                      <strong>Winter:</strong>{' '}
                      <span className="font-mono-tabular">{activeClass.winterTiming}</span>
                    </span>
                  </div>
                </div>
              </div>

              {activeClass.motto && (
                <div className="rounded-xl bg-[var(--cns-accent-soft)] border border-[var(--cns-border)] px-4 py-3 text-sm font-semibold text-center text-[var(--cns-accent-deep)] tracking-wide">
                  {activeClass.motto}
                </div>
              )}

              {/* Pedagogical Sections */}
              <div className="space-y-4">
                {activeClass.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="font-semibold text-[var(--cns-primary)] text-base">{sec.heading}</h3>
                    <p className="text-sm sm:text-base text-[#363d38] leading-relaxed text-justify mt-1">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Activities Checklist */}
              <div className="pt-4 border-t border-[var(--cns-border)]">
                <h3 className="font-semibold text-[#141915] text-sm mb-3">
                  Key Classroom &amp; Co-Curricular Activities
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeClass.activities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-2 text-sm text-[#363d38]"
                    >
                      <Check className="w-4 h-4 text-[var(--cns-primary)] shrink-0 mt-0.5" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
                {activeClass.note && (
                  <p className="text-xs text-[#5e5e5e] mt-3 italic">{activeClass.note}</p>
                )}
              </div>

              <div className="pt-5 border-t border-[var(--cns-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {prevClass && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPhotoIdx(0);
                        navigateTo(CLASS_TO_ROUTE[prevClass.id]);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#363d38] hover:text-[var(--cns-primary)] bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] rounded-lg transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      {prevClass.title}
                    </button>
                  )}
                  {nextClass && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPhotoIdx(0);
                        navigateTo(CLASS_TO_ROUTE[nextClass.id]);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#363d38] hover:text-[var(--cns-primary)] bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] rounded-lg transition-colors"
                    >
                      Next: {nextClass.title}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('admission')}
                  className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors self-start sm:self-auto"
                >
                  Check Eligibility &amp; Apply
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
