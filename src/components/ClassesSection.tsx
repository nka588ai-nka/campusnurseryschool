import React, { useState } from 'react';
import { Clock, Check } from 'lucide-react';
import { CLASS_PROGRAMS, ClassProgram } from '../data/schoolData';

/**
 * Classes & Age Groups Section
 * Combines parent-friendly scannable 4-tier age-group cards (Play Group, Nursery, KG, Prep)
 * with an interactive detailed curriculum & activity explorer backed strictly by
 * playgroup.php, nursery.php, kg.php, prep.php, and /cns/ facts.
 */
export const ClassesSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ClassProgram['id']>('playgroup');
  const activeClass = CLASS_PROGRAMS.find((c) => c.id === selectedId) ?? CLASS_PROGRAMS[0];

  return (
    <section id="classes" className="py-16 lg:py-20 bg-[#ffffff] border-b border-[#1d532f]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold text-[#1d532f]">
            Four-Tier Early Childhood Programme · playgroup.php · nursery.php · kg.php · prep.php
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-[#141915] mt-2"
            style={{ textWrap: 'balance' }}
          >
            Age Groups, Timings &amp; Active Learning Curriculum
          </h2>
          <p className="text-base text-[#363d38] leading-relaxed mt-3">
            Children generally remain for one session in each class with regular assessment instead
            of exams—reducing performance-oriented stress while building confident foundations from
            ages 2 to 6.
          </p>
        </div>

        {/* 4 Scannable Age-Group Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {CLASS_PROGRAMS.map((program) => {
            const isSelected = program.id === selectedId;
            return (
              <button
                key={program.id}
                type="button"
                onClick={() => setSelectedId(program.id)}
                aria-pressed={isSelected}
                className={`text-left rounded-xl p-5 transition-colors border flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d532f] ${
                  isSelected
                    ? 'bg-[#1d532f] text-white border-[#1d532f]'
                    : 'bg-[#fcfcfc] text-[#141915] border-[#1d532f]/20 hover:border-[#1d532f]'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-mono-tabular ${
                      isSelected ? 'text-white/80' : 'text-[#5e5e5e]'
                    }`}
                  >
                    {program.agePortal2027}
                  </p>
                  <h3 className="font-display text-2xl font-bold mt-1.5">
                    {program.title}
                  </h3>
                  {program.alternateTitle && (
                    <p
                      className={`text-xs font-medium mt-0.5 ${
                        isSelected ? 'text-white/85' : 'text-[#622423]'
                      }`}
                    >
                      Also listed as {program.alternateTitle}
                    </p>
                  )}
                  <p
                    className={`text-sm mt-3 leading-snug ${
                      isSelected ? 'text-white/90' : 'text-[#363d38]'
                    }`}
                  >
                    {program.emphasis}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-4 border-t text-xs space-y-1 font-mono-tabular ${
                    isSelected
                      ? 'border-white/20 text-white/90'
                      : 'border-[#1d532f]/15 text-[#5e5e5e]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans font-medium">Summer</span>
                    <span>{program.summerTiming}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans font-medium">Winter</span>
                    <span>{program.winterTiming}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Class Detailed View */}
        <div className="rounded-2xl border border-[#1d532f]/25 bg-[#fcfcfc] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Image Column */}
            <div className="lg:col-span-5 relative min-h-[260px] bg-[#f4f7f5]">
              <img
                src={activeClass.image.src}
                alt={activeClass.image.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full lg:absolute lg:inset-0 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                <p className="text-xs font-mono-tabular text-white/85">
                  Source: {activeClass.route}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  {activeClass.alternateTitle ?? activeClass.title}
                </h3>
                <p className="text-sm text-white/90 mt-1">{activeClass.ageApril1}</p>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
              {/* Timings & Motto */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pb-5 border-b border-[#1d532f]/15 text-sm">
                <div className="flex items-center gap-2 text-[#141915]">
                  <Clock className="w-4 h-4 text-[#1d532f]" />
                  <span>
                    <strong>Summer:</strong>{' '}
                    <span className="font-mono-tabular">{activeClass.summerTiming}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#141915]">
                  <Clock className="w-4 h-4 text-[#622423]" />
                  <span>
                    <strong>Winter:</strong>{' '}
                    <span className="font-mono-tabular">{activeClass.winterTiming}</span>
                  </span>
                </div>
              </div>

              {activeClass.motto && (
                <div className="rounded-xl bg-[#f2dbdb]/45 border border-[#c0504d]/30 px-4 py-3 text-sm font-semibold text-[#622423] tracking-wide">
                  {activeClass.motto}
                </div>
              )}

              {/* Pedagogical Sections */}
              <div className="space-y-4">
                {activeClass.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h4 className="font-semibold text-[#1d532f] text-base">{sec.heading}</h4>
                    <p className="text-sm sm:text-base text-[#363d38] leading-relaxed mt-1">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Activities Checklist */}
              <div className="pt-4 border-t border-[#1d532f]/15">
                <h4 className="font-semibold text-[#141915] text-sm mb-3">
                  Key Classroom &amp; Co-Curricular Activities
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeClass.activities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-2 text-sm text-[#363d38]"
                    >
                      <Check className="w-4 h-4 text-[#1d532f] shrink-0 mt-0.5" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
                {activeClass.note && (
                  <p className="text-xs text-[#5e5e5e] mt-3 italic">{activeClass.note}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
