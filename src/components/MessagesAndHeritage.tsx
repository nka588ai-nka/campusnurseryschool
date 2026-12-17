import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  Quote,
  ShieldCheck,
  Sparkles,
  Trees,
  X,
  ZoomIn,
} from 'lucide-react';
import { PageRoute, useSchoolApp } from '../context/ThemeContext';
import { useMediaConfig } from '../config/mediaConfig';
import {
  ALUMNI_AND_PARENTS,
  BACKGROUND_AND_VISION,
  GALLERY_COLLECTIONS,
  INFRASTRUCTURE_DETAILS,
  LEADERSHIP_MESSAGES,
  LeadershipMessage,
  SCHOOL_ACTIVITIES,
} from '../data/schoolData';
import { SafeImage } from './SafeImage';

const ABOUT_TABS: { label: string; page: PageRoute }[] = [
  { label: 'Background', page: 'about-background' },
  { label: 'Vision & Mission', page: 'about-vision' },
  { label: 'Infrastructure', page: 'about-infrastructure' },
  { label: 'Management', page: 'about-management' },
  { label: 'Faculty / Staff', page: 'about-staff' },
];

export const AboutSubNav: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => {
  const { currentPage, navigateTo } = useSchoolApp();
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[var(--cns-border)] mb-6">
      <div>
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--cns-primary)] hover:underline mb-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home Summary
        </button>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#141915]">{title}</h1>
        <p className="text-xs font-mono-tabular text-[#5e5e5e] mt-0.5">{subtitle}</p>
      </div>

      <div
        role="tablist"
        aria-label="About Us Sections"
        className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ffffff] border border-[var(--cns-border)] rounded-lg self-start"
      >
        {ABOUT_TABS.map((tab) => {
          const isActive = currentPage === tab.page;
          return (
            <button
              key={tab.page}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => navigateTo(tab.page)}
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
  );
};

/**
 * Dedicated Page Renderer for:
 * - messages (VC, President, Director)
 * - about-background & about-vision
 * - about-infrastructure
 * - photos (Gallery, School Activities & Alumni/Parents Speak)
 */
export const MessagesAndHeritage: React.FC = () => {
  const { currentPage, navigateTo } = useSchoolApp();
  const media = useMediaConfig();
  const [activeMessageId, setActiveMessageId] = useState<LeadershipMessage['id']>('vc');
  const [showLetterScanModal, setShowLetterScanModal] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'celebrations' | 'active-learning' | 'visits'>('all');
  const [photosSubTab, setPhotosSubTab] = useState<'gallery' | 'activities' | 'voices'>('gallery');
  const [lightbox, setLightbox] = useState<{
    photos: { src: string; alt: string; caption?: string }[];
    index: number;
    collectionTitle: string;
  } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
            : null
        );
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const activeMessage =
    LEADERSHIP_MESSAGES.find((m) => m.id === activeMessageId) ?? LEADERSHIP_MESSAGES[0];
  const activeMediaMsg = media.messages[activeMessage.id];

  const resolvedGalleryCollections = GALLERY_COLLECTIONS.map((col) => {
    const remotePhotos = media.gallery[col.id]?.photos;
    return {
      ...col,
      photos: remotePhotos && remotePhotos.length > 0 ? remotePhotos : col.photos,
    };
  });

  const visibleGallery =
    galleryFilter === 'all'
      ? resolvedGalleryCollections
      : resolvedGalleryCollections.filter((g) => g.id === galleryFilter);

  if (currentPage === 'messages') {
    return (
      <section className="py-8 sm:py-12 cns-theme-transition bg-[var(--cns-surface-tint)]/45 min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[var(--cns-border)] mb-6">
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
                From the Desk of Patron, President &amp; Director
              </h1>
              <p className="text-xs font-mono-tabular text-[#5e5e5e] mt-0.5">
                message.php · message.php?message=VC
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Select leadership message"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ffffff] border border-[var(--cns-border)] rounded-lg self-start"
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
                      ? 'bg-[var(--cns-primary)] text-white'
                      : 'text-[#363d38] hover:text-[var(--cns-primary)]'
                  }`}
                >
                  {msg.roleTab}
                </button>
              ))}
            </div>
          </div>

          {activeMessage.hindiHeader ? (
            <article className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 sm:p-10 shadow-sm max-w-4xl mx-auto">
              {/* Centered University of Rajasthan Letterhead */}
              <div className="text-center pb-3 border-b-2 border-[var(--cns-primary)]/40">
                <p className="font-display text-lg sm:text-xl font-bold text-[#141915]">
                  {activeMessage.hindiHeader.centerLines[0]}
                </p>
                <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[var(--cns-primary)]">
                  {activeMessage.hindiHeader.centerLines[1]}
                </p>
              </div>

              {/* Left VC Designation / Right University Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-b border-[var(--cns-border)] text-xs sm:text-sm">
                <div className="text-left space-y-0.5 text-[#141915]">
                  <p className="font-bold">{activeMessage.hindiHeader.leftLines[0]}</p>
                  <p className="text-[#5e5e5e]">{activeMessage.hindiHeader.leftLines[1]}</p>
                  <p className="font-semibold pt-1">{activeMessage.hindiHeader.leftLines[2]}</p>
                  <p className="text-[var(--cns-primary)] font-medium">
                    {activeMessage.hindiHeader.leftLines[3]}
                  </p>
                </div>
                <div className="text-left sm:text-right space-y-0.5 text-[#363d38]">
                  {activeMessage.hindiHeader.rightLines.map((line, i) => (
                    <p key={line} className={i === 0 ? 'font-bold text-[var(--cns-accent-deep)]' : ''}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* Right-aligned Date */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                {(activeMediaMsg?.letterScanSrc ?? activeMessage.letterScanSrc) && (
                  <button
                    type="button"
                    onClick={() => setShowLetterScanModal(true)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[var(--cns-primary)] bg-[var(--cns-surface-tint)] hover:bg-[var(--cns-primary)] hover:text-white border border-[var(--cns-border)] rounded-lg transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    View Official VC Letterhead Scan
                  </button>
                )}
                <p className="text-xs sm:text-sm font-mono-tabular font-semibold text-[#141915] ml-auto text-right">
                  {activeMessage.hindiHeader.dateHindi}
                </p>
              </div>

              {/* Centered VC Photo + Message Heading */}
              <div className="mt-5 flex flex-col items-center text-center">
                <div className="w-36 h-44 rounded-xl overflow-hidden border border-[var(--cns-border)] bg-[#f4f7f5] shadow-sm">
                  <SafeImage
                    src={activeMediaMsg?.src ?? activeMessage.photoSrc}
                    alt={activeMediaMsg?.alt ?? activeMessage.author}
                    className="w-full h-full object-contain bg-[#ffffff]"
                  />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141915] underline underline-offset-4 mt-5">
                  {activeMessage.letterTitle ?? 'Message'}
                </h2>
              </div>

              {/* Justified Body Paragraphs */}
              <div className="mt-6 space-y-4 text-base text-[#363d38] leading-relaxed text-justify">
                {activeMessage.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Left Closing + Right Signature */}
              <div className="mt-8 pt-4 space-y-6">
                {activeMessage.closingLine && (
                  <p className="text-left text-base font-medium text-[#141915]">
                    {activeMessage.closingLine}
                  </p>
                )}
                {activeMessage.signOffLines && (
                  <div className="text-right space-y-0.5 text-sm sm:text-base font-bold text-[#141915]">
                    {activeMessage.signOffLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ) : (
            <article className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 sm:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 pb-6 lg:pb-0 lg:pr-8 border-b lg:border-b-0 lg:border-r border-[var(--cns-border)] flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="w-28 h-32 rounded-xl overflow-hidden border border-[var(--cns-border)] bg-[#f4f7f5] mb-4">
                    <SafeImage
                      src={activeMediaMsg?.src ?? activeMessage.photoSrc}
                      alt={activeMediaMsg?.alt ?? activeMessage.author}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141915] leading-snug">
                    {activeMessage.author}
                  </h2>
                  <p className="text-sm font-medium text-[var(--cns-primary)] mt-1 leading-snug">
                    {activeMessage.designation}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-5">
                  {activeMessage.letterTitle && (
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--cns-primary)] text-center">
                      {activeMessage.letterTitle}
                    </h3>
                  )}

                  {activeMessage.quote && (
                    <blockquote
                      className={`py-4 border-y border-[var(--cns-border)] ${
                        activeMessage.id === 'president' ? 'text-center' : ''
                      }`}
                    >
                      <div
                        className={`flex items-start gap-3 ${
                          activeMessage.id === 'president' ? 'justify-center' : ''
                        }`}
                      >
                        <Quote className="w-5 h-5 text-[var(--cns-accent)] shrink-0 mt-1" />
                        <div className="w-full">
                          <p
                            className={`font-display text-lg sm:text-xl italic text-[#141915] leading-relaxed ${
                              activeMessage.id === 'president' ? 'text-center' : 'text-justify'
                            }`}
                          >
                            “{activeMessage.quote}”
                          </p>
                          {activeMessage.quoteAuthor && (
                            <footer
                              className={`text-xs sm:text-sm font-semibold text-[#5e5e5e] mt-2 ${
                                activeMessage.id === 'president' ? 'text-center' : 'text-right'
                              }`}
                            >
                              — {activeMessage.quoteAuthor}
                            </footer>
                          )}
                        </div>
                      </div>
                    </blockquote>
                  )}

                  <div className="space-y-4 text-base text-[#363d38] leading-relaxed text-justify">
                    {activeMessage.paragraphs.map((p, idx) => {
                      const isBoldPara = activeMessage.boldParagraphIndexes?.includes(idx);
                      const highlight = activeMessage.highlightPhrase;
                      if (highlight && p.includes(highlight)) {
                        const [before, after] = p.split(highlight);
                        return (
                          <p key={idx} className={isBoldPara ? 'font-semibold text-[#141915]' : ''}>
                            {before}
                            <strong className="font-semibold text-[#141915]">{highlight}</strong>
                            {after}
                          </p>
                        );
                      }
                      return (
                        <p key={idx} className={isBoldPara ? 'font-semibold text-[#141915]' : ''}>
                          {p}
                        </p>
                      );
                    })}
                  </div>

                  {activeMessage.signOffLines && (
                    <div className="pt-4 text-right space-y-0.5 text-sm sm:text-base text-[#141915]">
                      {activeMessage.signOffLines.map((line, i) => (
                        <p key={line} className={i === 0 ? 'font-bold' : 'font-medium text-[#363d38]'}>
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          )}
        </div>

        {showLetterScanModal && (activeMediaMsg?.letterScanSrc ?? activeMessage.letterScanSrc) && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Official Vice-Chancellor Letterhead Scan"
            className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
            onClick={() => setShowLetterScanModal(false)}
          >
            <div
              className="relative max-w-2xl w-full rounded-2xl bg-[#ffffff] border border-[var(--cns-border)] p-4 sm:p-6 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-black/10 mb-4">
                <div>
                  <p className="text-xs font-semibold text-[var(--cns-primary)]">
                    Official Signed Message · 01.12.2026
                  </p>
                  <p className="font-display text-lg font-bold text-[#141915]">{activeMessage.author}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLetterScanModal(false)}
                  aria-label="Close letter scan"
                  className="p-2 rounded-lg text-[#363d38] hover:bg-[var(--cns-surface-tint)]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <SafeImage
                src={activeMediaMsg?.letterScanSrc ?? activeMessage.letterScanSrc}
                alt={`Official signed letterhead by ${activeMessage.author}`}
                className="w-full rounded-lg border border-black/10"
              />
            </div>
          </div>
        )}
      </section>
    );
  }

  if (currentPage === 'about-background' || currentPage === 'about-vision') {
    const isVision = currentPage === 'about-vision';
    return (
      <section className="py-8 sm:py-12 cns-theme-transition bg-[var(--cns-surface-tint)]/45 min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AboutSubNav
            title={isVision ? 'Vision and Mission' : 'Background & Heritage (Est. 1964)'}
            subtitle={isVision ? 'vision.php' : 'about.php'}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 shadow-sm">
                <h2 className="font-display text-2xl font-bold text-[var(--cns-primary)]">
                  A Cooperative Venture Since 1964
                </h2>
                <p className="text-sm sm:text-base text-[#363d38] leading-relaxed mt-3">
                  From 12 children and 3 voluntary teachers to ~200 children and 10 teachers and
                  volunteers—built on voluntary service, zero government aid, and inclusive care.
                </p>
              </div>

              <figure className="rounded-2xl overflow-hidden border border-[var(--cns-border)] bg-[#ffffff] shadow-sm">
                <SafeImage
                  src={media.campusInfrastructure.buildingCollage.src}
                  alt={media.campusInfrastructure.buildingCollage.alt}
                  className="w-full aspect-video object-cover"
                />
                <figcaption className="px-4 py-3 text-xs text-[#5e5e5e] border-t border-black/10">
                  University of Rajasthan Campus environment · Used as M.Sc. Human Development lab
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 sm:p-8 shadow-sm">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141915] text-center pb-4 mb-5 border-b border-[var(--cns-border)]">
                {isVision ? 'Vision and Mission' : 'Background'}
              </h2>
              {!isVision ? (
                <div className="space-y-4 text-base text-[#363d38] leading-relaxed text-justify">
                  {BACKGROUND_AND_VISION.backgroundParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {BACKGROUND_AND_VISION.visionMilestones.map((item) => (
                    <div
                      key={item.year}
                      className="pb-6 border-b border-[var(--cns-border)] last:border-b-0 last:pb-0"
                    >
                      <p className="text-xs font-semibold font-mono-tabular text-[var(--cns-accent-deep)]">
                        {item.year}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#141915] mt-1">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#363d38] leading-relaxed text-justify mt-2">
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
    );
  }

  if (currentPage === 'about-infrastructure') {
    return (
      <section className="py-8 sm:py-12 cns-theme-transition bg-[var(--cns-surface-tint)]/45 min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AboutSubNav
            title={`Building and Infrastructure (${INFRASTRUCTURE_DETAILS.area})`}
            subtitle="infrastructure.php · University of Rajasthan Campus"
          />

          <p className="text-base text-[#363d38] leading-relaxed text-justify max-w-4xl mb-8">
            {INFRASTRUCTURE_DETAILS.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {(() => {
              const infraCards = [
                {
                  img: media.campusInfrastructure.buildingCollage,
                  title: 'School Building, Jungle Gym & Swings',
                  icon: Trees,
                },
                {
                  img: media.campusInfrastructure.outdoorLawn,
                  title: 'Open Green Lawn & Outdoor Play Area',
                  icon: Sparkles,
                },
                {
                  img: media.campusInfrastructure.plantation,
                  title: 'Garden Plantation & Nature Care',
                  icon: Trees,
                },
                {
                  img: media.campusInfrastructure.natureObservation,
                  title: 'Nature Observation & Inquiry',
                  icon: BookOpen,
                },
              ];
              const infraPhotos = infraCards.map((c) => ({
                src: c.img.src,
                alt: c.img.alt,
                caption: c.title,
              }));
              return infraCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() =>
                      setLightbox({
                        photos: infraPhotos,
                        index: idx,
                        collectionTitle: 'Building & Infrastructure',
                      })
                    }
                    className="group text-left rounded-xl overflow-hidden border border-[var(--cns-border)] bg-[#ffffff] flex flex-col shadow-sm cns-lift-card focus:outline-2 focus:outline-[var(--cns-primary)]"
                  >
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#f4f7f5]">
                      <SafeImage
                        src={card.img.src}
                        alt={card.img.alt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="p-4 flex items-start gap-2.5">
                      <Icon className="w-4 h-4 text-[var(--cns-primary)] shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold text-[#141915] leading-snug">
                        {card.title}
                      </span>
                    </div>
                  </button>
                );
              });
            })()}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INFRASTRUCTURE_DETAILS.facilities.map((fac) => (
              <div
                key={fac.name}
                className="rounded-xl border border-[var(--cns-border)] bg-[#ffffff] p-4 shadow-sm"
              >
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-[var(--cns-primary)] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-sm font-semibold text-[#141915]">{fac.name}</h2>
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
    );
  }

  // Default: currentPage === 'photos'
  return (
    <section className="py-8 sm:py-12 cns-theme-transition bg-[var(--cns-surface-tint)]/45 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[var(--cns-border)]">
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
              Photo Gallery, Activities &amp; Community Voices
            </h1>
            <p className="text-xs font-mono-tabular text-[#5e5e5e] mt-0.5">
              gallery.php · index_in.php
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Photos and Community Tabs"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ffffff] border border-[var(--cns-border)] rounded-lg self-start"
          >
            {[
              { id: 'gallery', label: 'Photo Gallery' },
              { id: 'activities', label: 'Co-Curricular Activities' },
              { id: 'voices', label: 'Alumni & Parents Speak' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={photosSubTab === t.id}
                onClick={() => setPhotosSubTab(t.id as 'gallery' | 'activities' | 'voices')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  photosSubTab === t.id
                    ? 'bg-[var(--cns-primary)] text-white'
                    : 'text-[#363d38] hover:text-[var(--cns-primary)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {photosSubTab === 'gallery' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'All Collections' },
                { id: 'celebrations', label: 'Celebrations & Functions' },
                { id: 'active-learning', label: 'Active Learning' },
                { id: 'visits', label: 'Visits & Demonstrations' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setGalleryFilter(tab.id as 'all' | 'celebrations' | 'active-learning' | 'visits')
                  }
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                    galleryFilter === tab.id
                      ? 'bg-[var(--cns-primary)] text-white border-[var(--cns-primary)]'
                      : 'bg-[#ffffff] text-[#363d38] border-[var(--cns-border)] hover:text-[var(--cns-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="space-y-6">
              {visibleGallery.map((col) => (
                <article
                  key={col.id}
                  className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 shadow-sm"
                >
                  <div className="text-center max-w-3xl mx-auto mb-6">
                    <p className="text-xs font-mono-tabular text-[#5e5e5e]">{col.route}</p>
                    <h2 className="font-display text-2xl font-bold text-[#141915] mt-1">
                      {col.title}
                    </h2>
                    <p className="text-sm text-[#363d38] leading-relaxed mt-2">
                      {col.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {col.photos.map((photo, idx) => (
                      <button
                        key={`${photo.src}-${idx}`}
                        type="button"
                        onClick={() =>
                          setLightbox({
                            photos: col.photos,
                            index: idx,
                            collectionTitle: col.title,
                          })
                        }
                        className="group text-left rounded-xl overflow-hidden border border-black/10 bg-[#fcfcfc] flex flex-col cns-lift-card focus:outline-2 focus:outline-[var(--cns-primary)]"
                      >
                        <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#f4f7f5]">
                          <SafeImage
                            src={photo.src}
                            alt={photo.alt}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <ZoomIn className="w-4 h-4" />
                          </span>
                        </div>
                        <span className="w-full px-3.5 py-2.5 text-xs font-medium text-[#141915] text-center border-t border-black/10">
                          {photo.caption ?? photo.alt}
                        </span>
                      </button>
                    ))}
                  </div>
                </article>
              ))}

              {/* Dynamically Uploaded Database Gallery & Custom Folders */}
              {Object.values(media.dbFolders ?? {})
                .filter(
                  (folder) =>
                    folder.photos.length > 0 &&
                    (folder.slug === 'gallery'
                      ? folder.photos.some((p) => p.src.startsWith('/uploads/'))
                      : !['front-page', 'playgroup', 'nursery', 'kg', 'prep', 'campus'].includes(
                          folder.slug
                        ))
                )
                .map((folder) => {
                  const displayPhotos =
                    folder.slug === 'gallery'
                      ? folder.photos.filter((p) => p.src.startsWith('/uploads/'))
                      : folder.photos;
                  if (displayPhotos.length === 0) return null;
                  return (
                    <article
                      key={folder.slug}
                      className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 shadow-sm"
                    >
                      <div className="text-center max-w-3xl mx-auto mb-6">
                        <p className="text-xs font-mono-tabular text-[#5e5e5e]">
                          /uploads/{folder.slug}/
                        </p>
                        <h2 className="font-display text-2xl font-bold text-[#141915] mt-1">
                          {folder.slug === 'gallery' ? 'Latest Uploaded Gallery Photos' : folder.label}
                        </h2>
                        {folder.description && (
                          <p className="text-sm text-[#363d38] leading-relaxed mt-2">
                            {folder.description}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {displayPhotos.map((photo, idx) => (
                          <button
                            key={`${photo.src}-${idx}`}
                            type="button"
                            onClick={() =>
                              setLightbox({
                                photos: displayPhotos,
                                index: idx,
                                collectionTitle:
                                  folder.slug === 'gallery'
                                    ? 'Latest Uploaded Gallery Photos'
                                    : folder.label,
                              })
                            }
                            className="group text-left rounded-xl overflow-hidden border border-black/10 bg-[#fcfcfc] flex flex-col cns-lift-card focus:outline-2 focus:outline-[var(--cns-primary)]"
                          >
                            <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#f4f7f5]">
                              <SafeImage
                                src={photo.src}
                                alt={photo.alt}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <ZoomIn className="w-4 h-4" />
                              </span>
                            </div>
                            <span className="w-full px-3.5 py-2.5 text-xs font-medium text-[#141915] text-center border-t border-black/10">
                              {photo.caption ?? photo.alt}
                            </span>
                          </button>
                        ))}
                      </div>
                    </article>
                  );
                })}
            </div>
          </div>
        )}

        {photosSubTab === 'activities' && (
          <div className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 sm:p-8 shadow-sm">
            <h2 className="font-display text-xl font-bold text-[#141915] text-center">
              Regular Co-Curricular Activities (index_in.php)
            </h2>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {SCHOOL_ACTIVITIES.map((act, index) => (
                <div
                  key={act}
                  className="rounded-lg bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] px-3.5 py-3 text-sm font-medium text-[#141915]"
                >
                  <span className="text-xs font-mono-tabular text-[var(--cns-primary)] mr-1.5">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  {act}
                </div>
              ))}
            </div>
          </div>
        )}

        {photosSubTab === 'voices' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ALUMNI_AND_PARENTS.map((voice) => {
              const configuredVoice = media.voices[voice.id];
              return (
                <article
                  key={voice.id}
                  className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="flex items-start gap-4 pb-4 mb-4 border-b border-black/10">
                      <SafeImage
                        src={configuredVoice?.src ?? voice.photoSrc}
                        alt={configuredVoice?.alt ?? voice.name}
                        className="w-20 h-20 rounded-xl object-cover object-top border border-[var(--cns-border)] bg-[#f4f7f5] shrink-0"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--cns-accent-deep)]">
                          {voice.group === 'Alumni' ? 'Alumni Speak' : 'Parents Speak'}
                        </p>
                        <h2 className="font-display text-xl font-bold text-[#141915] leading-snug mt-0.5">
                          {voice.name}
                        </h2>
                        <p className="text-xs text-[var(--cns-primary)] font-medium mt-1 leading-snug">
                          {voice.roleOrDetail}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 text-sm text-[#363d38] leading-relaxed text-justify">
                      {voice.paragraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-black/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    {voice.contacts && voice.contacts.length > 0 ? (
                      <div className="text-left text-xs text-[#5e5e5e] space-y-0.5">
                        <p className="font-semibold text-[#141915]">My contacts are:</p>
                        {voice.contacts.map((c) => (
                          <p key={c}>{c}</p>
                        ))}
                      </div>
                    ) : (
                      <div />
                    )}

                    <div className="text-right text-xs sm:text-sm font-semibold text-[#141915] space-y-0.5 shrink-0">
                      {voice.signOffLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-Screen Photo Lightbox Modal */}
      {lightbox && lightbox.photos[lightbox.index] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.collectionTitle} photo viewer`}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl bg-[#141915] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white">
              <div className="min-w-0">
                <p className="text-xs font-mono-tabular text-white/70">
                  {lightbox.collectionTitle} · {lightbox.index + 1} / {lightbox.photos.length}
                </p>
                <p className="text-sm font-semibold text-white truncate">
                  {lightbox.photos[lightbox.index].caption ?? lightbox.photos[lightbox.index].alt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photo viewer"
                className="w-11 h-11 rounded-lg text-white/85 hover:text-white hover:bg-white/10 flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center min-h-[300px] sm:min-h-[460px] max-h-[72vh]">
              <SafeImage
                src={lightbox.photos[lightbox.index].src}
                alt={lightbox.photos[lightbox.index].alt}
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />

              {lightbox.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
                            }
                          : null
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? { ...prev, index: (prev.index + 1) % prev.photos.length }
                          : null
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
