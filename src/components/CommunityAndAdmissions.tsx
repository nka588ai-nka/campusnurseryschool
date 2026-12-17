import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileCheck2, RotateCcw, ShieldAlert } from 'lucide-react';
import { PageRoute, useSchoolApp } from '../context/ThemeContext';
import { useMediaConfig } from '../config/mediaConfig';
import {
  ADMISSION_AND_REFUND_POLICY,
  CLASS_PROGRAMS,
  FACULTY_AND_STAFF,
  GOVERNING_COUNCIL,
} from '../data/schoolData';
import { AboutSubNav } from './MessagesAndHeritage';
import { StageEmblem } from './PreschoolMotifs';
import { SafeImage } from './SafeImage';

/**
 * Dedicated Page Renderer for:
 * - about-staff (staff.php)
 * - about-management (management.php)
 * - admission (policies.php, Eligibility Checker, Refund Schedule & /cns/ Portal)
 */
export const CommunityAndAdmissions: React.FC = () => {
  const { currentPage, navigateTo } = useSchoolApp();
  const media = useMediaConfig();
  const [admissionTab, setAdmissionTab] = useState<'policy' | 'refund' | 'portal'>('policy');

  const [dobInput, setDobInput] = useState<string>('2023-08-15');
  const [portalMode, setPortalMode] = useState<'signup' | 'signin' | 'forgot'>('signup');
  const [portalFeedback, setPortalFeedback] = useState<string | null>(null);
  const [checkedSchoolDocs, setCheckedSchoolDocs] = useState<number[]>([]);
  const [checkedPortalDocs, setCheckedPortalDocs] = useState<number[]>([]);
  const [signupForm, setSignupForm] = useState({
    studentName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    agreed: false,
  });
  const [signinForm, setSigninForm] = useState({ identifier: '', password: '' });
  const [forgotIdentifier, setForgotIdentifier] = useState('');

  const toggleDocCheck = (index: number, listType: 'school' | 'portal') => {
    const updater = listType === 'school' ? setCheckedSchoolDocs : setCheckedPortalDocs;
    updater((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  const computeAgeOnCutoff = (dobStr: string) => {
    if (!dobStr) return null;
    const dob = new Date(dobStr);
    if (Number.isNaN(dob.getTime())) return null;
    const cutoff = new Date('2027-03-31');
    let years = cutoff.getFullYear() - dob.getFullYear();
    let months = cutoff.getMonth() - dob.getMonth();
    if (cutoff.getDate() < dob.getDate()) {
      months -= 1;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    const matchedClass = CLASS_PROGRAMS.find(
      (c) => years >= c.minAgeYears && years < c.maxAgeYears
    );
    return { years, months, matchedClass };
  };

  const ageResult = computeAgeOnCutoff(dobInput);

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupForm.studentName.trim()) {
      setPortalFeedback('Please enter the Student Name (all fields are mandatory).');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(signupForm.email)) {
      setPortalFeedback('Please enter a valid Email ID.');
      return;
    }
    if (!/^\d{10}$/.test(signupForm.mobile)) {
      setPortalFeedback('Please enter a valid 10-digit Mobile Number.');
      return;
    }
    if (signupForm.password.length < 6 || signupForm.password !== signupForm.confirmPassword) {
      setPortalFeedback('Passwords must be at least 6 characters and match.');
      return;
    }
    if (!signupForm.agreed) {
      setPortalFeedback('Please agree to Terms and Policy before clicking Sign Up.');
      return;
    }
    setPortalFeedback(
      `Template preview validated for ${signupForm.studentName}. For official submission, please complete registration on the live school portal at https://www.campusnurseryschool.org/cns/ or at the school office.`
    );
  };

  const handleSigninSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signinForm.identifier.trim() || !signinForm.password.trim()) {
      setPortalFeedback('Please enter your registered Email/Mobile and Password.');
      return;
    }
    setPortalFeedback(
      'This is a static frontend template preview of the /cns/ Registered User portal. Live login is hosted on campusnurseryschool.org/cns/.'
    );
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotIdentifier.trim()) {
      setPortalFeedback('Please enter your registered Email ID or Mobile Number.');
      return;
    }
    setPortalFeedback(
      'Template preview: password recovery is handled on campusnurseryschool.org/cns/ForgotPassword.php.'
    );
  };

  if (currentPage === 'about-staff') {
    return (
      <section className="py-8 sm:py-12 cns-theme-transition bg-[var(--cns-surface-tint)]/45 min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AboutSubNav
            title={`Faculty & Staff (${FACULTY_AND_STAFF.length})`}
            subtitle="staff.php"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FACULTY_AND_STAFF.map((member) => {
              const configuredPhoto = media.staff[member.id];
              const resolvedSrc =
                configuredPhoto?.src !== undefined ? configuredPhoto.src : member.photoSrc;
              const resolvedAlt = configuredPhoto?.alt ?? member.name;
              const initials = member.name
                .replace(/^(Dr\.|Mrs\.|Mr\.)\s*/, '')
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0])
                .join('');
              return (
                <article
                  key={member.id}
                  className="rounded-xl border border-[var(--cns-border)] bg-[#ffffff] p-5 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="flex items-start gap-3.5 mb-3">
                      <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                        <SafeImage
                          src={resolvedSrc}
                          alt={resolvedAlt}
                          fallbackLabel={initials}
                          className="w-16 h-16 rounded-xl object-cover object-top border border-[var(--cns-border)] bg-[#f4f7f5]"
                        />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[var(--cns-accent-deep)]">
                          {member.role}
                        </p>
                        <h2 className="font-display text-lg font-bold text-[#141915] leading-snug mt-0.5">
                          {member.name}
                        </h2>
                      </div>
                    </div>
                    <p className="text-sm text-[#363d38] leading-relaxed">
                      {member.qualifications}
                    </p>
                  </div>
                  {member.photoNote && (
                    <p className="mt-3 pt-2.5 border-t border-black/10 text-xs text-[#5e5e5e]">
                      {member.photoNote}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (currentPage === 'about-management') {
    return (
      <section className="py-8 sm:py-12 cns-theme-transition bg-[var(--cns-surface-tint)]/45 min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AboutSubNav
            title="The Governing Council (2021–2024)"
            subtitle="management.php"
          />

          <p className="text-sm text-[#363d38] mb-6 max-w-3xl">
            Day-to-day policy, admission rules, learning programmes, staff selection, and financial
            control are decided by the Governing Council (2021–2024) as listed in{' '}
            <span className="font-mono-tabular text-xs">management.php</span>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GOVERNING_COUNCIL.map((item) => {
              const configuredPhoto = media.council[item.id];
              const resolvedSrc =
                configuredPhoto?.src !== undefined ? configuredPhoto.src : item.photoSrc;
              const resolvedAlt = configuredPhoto?.alt ?? item.name;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border p-4 flex items-start gap-3.5 shadow-sm ${
                    item.isPlaceholder && !resolvedSrc
                      ? 'border-dashed border-[var(--cns-accent)]/50 bg-[var(--cns-accent-soft)]/50'
                      : 'border-[var(--cns-border)] bg-[#ffffff]'
                  }`}
                >
                  <div className="w-14 h-16 rounded-lg overflow-hidden shrink-0">
                    <SafeImage
                      src={resolvedSrc}
                      alt={resolvedAlt}
                      fallbackLabel="Slot"
                      fallbackClassName="w-14 h-16 rounded-lg border border-dashed border-[var(--cns-accent)]/50 bg-[#ffffff]/70 text-[var(--cns-accent-deep)] text-xs font-mono-tabular flex items-center justify-center"
                      className="w-14 h-16 rounded-lg object-cover object-top border border-[var(--cns-border)] bg-[#f4f7f5]"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[var(--cns-primary)]">{item.role}</p>
                    <h2 className="font-display text-base font-bold text-[#141915] mt-0.5 leading-snug">
                      {item.name}
                    </h2>
                    {item.affiliation && (
                      <p className="text-xs text-[#5e5e5e] mt-1 leading-relaxed">
                        {item.affiliation}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Default: currentPage === 'admission'
  return (
    <section className="py-8 sm:py-12 cns-theme-transition bg-[var(--cns-surface-tint)]/45 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="pb-5 border-b border-[var(--cns-border)]">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--cns-primary)] hover:underline mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home Summary
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#141915]">
            Admission Policy, Eligibility &amp; Online Portal (/cns/)
          </h1>
          <p className="text-sm text-[#363d38] mt-2 max-w-3xl leading-relaxed">
            {ADMISSION_AND_REFUND_POLICY.governingCouncilResolution}{' '}
            {ADMISSION_AND_REFUND_POLICY.admissionWindow}
          </p>
        </div>

        {/* Interactive Parent Age Eligibility Checker */}
        <div className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <h2 className="font-display text-xl font-bold text-[#141915]">
                Check Class Eligibility (Session 2027-28)
              </h2>
              <p className="text-sm text-[#363d38] mt-1">
                Enter your child’s date of birth to check age as on{' '}
                <strong className="font-semibold">31st March, 2027</strong> (aligned with the
                /cns/ application form &amp; April 1 NEP 2020 rule).
              </p>
              <div className="mt-4">
                <label
                  htmlFor="child-dob"
                  className="block text-xs font-semibold text-[var(--cns-primary)] mb-1.5"
                >
                  Child’s Date of Birth
                </label>
                <input
                  id="child-dob"
                  type="date"
                  value={dobInput}
                  onChange={(e) => setDobInput(e.target.value)}
                  className="w-full sm:w-64 px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg text-[#141915] font-mono-tabular focus:outline-2 focus:outline-[var(--cns-primary)]"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              {ageResult ? (
                <div className="rounded-xl border border-[var(--cns-border)] bg-[var(--cns-surface-tint)] p-5">
                  <p className="text-xs font-mono-tabular text-[#5e5e5e]">
                    Age as on 31st March, 2027: {ageResult.years} years, {ageResult.months} months
                  </p>
                  {ageResult.matchedClass ? (
                    <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <StageEmblem
                          stage={ageResult.matchedClass.id}
                          className="w-12 h-12 shrink-0 mt-0.5"
                        />
                        <div>
                          <p className="font-display text-2xl font-bold text-[var(--cns-primary)]">
                            Eligible for{' '}
                            {ageResult.matchedClass.alternateTitle ?? ageResult.matchedClass.title}
                          </p>
                          <p className="text-sm text-[#363d38] mt-1">
                            {ageResult.matchedClass.ageApril1}
                          </p>
                          <p className="text-xs font-mono-tabular text-[#5e5e5e] mt-1.5">
                            Summer: {ageResult.matchedClass.summerTiming} · Winter:{' '}
                            {ageResult.matchedClass.winterTiming}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          navigateTo(`classes-${ageResult.matchedClass!.id}` as PageRoute)
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start"
                      >
                        Explore Curriculum
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="mt-2">
                      <p className="font-display text-xl font-bold text-[var(--cns-accent-deep)]">
                        Outside 2+ to 6 Years Pre-Primary Bracket
                      </p>
                      <p className="text-sm text-[#363d38] mt-1">
                        Campus Nursery School admits children aged 2+ to under 6 years across Play
                        Group, Nursery, KG, and Prep.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--cns-border)] bg-[var(--cns-surface-tint)] p-5 text-sm text-[#5e5e5e]">
                  Select a date of birth to view class eligibility.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Admissions Sub-Navigation Tabs */}
        <div>
          <div
            role="tablist"
            aria-label="Admission details tabs"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ffffff] border border-[var(--cns-border)] rounded-lg mb-6"
          >
            {[
              { id: 'policy', label: 'Documents & Concessions (policies.php)' },
              { id: 'refund', label: 'Fee Refund Schedule' },
              { id: 'portal', label: 'Online Portal Preview (/cns/)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={admissionTab === tab.id}
                onClick={() => {
                  setAdmissionTab(tab.id as 'policy' | 'refund' | 'portal');
                  setPortalFeedback(null);
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  admissionTab === tab.id
                    ? 'bg-[var(--cns-primary)] text-white'
                    : 'text-[#363d38] hover:text-[var(--cns-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {admissionTab === 'policy' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-xl border border-[var(--cns-border)] bg-[#ffffff] p-6 sm:p-8 shadow-sm space-y-5">
                <div className="text-center pb-3 border-b border-black/10">
                  <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#141915] underline underline-offset-4">
                    Admission Policy
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#363d38] leading-relaxed text-justify">
                  {ADMISSION_AND_REFUND_POLICY.admissionPolicyIntro}
                </p>

                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#141915]">
                    {ADMISSION_AND_REFUND_POLICY.ageSectionHeading}
                  </h3>
                  <ul className="mt-2 pl-5 space-y-1 text-sm sm:text-base text-[#363d38] list-disc">
                    {ADMISSION_AND_REFUND_POLICY.ageBullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#141915]">
                    2. Admission Procedure
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#363d38] leading-relaxed text-justify">
                    {ADMISSION_AND_REFUND_POLICY.admissionWindow}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[var(--cns-primary)]">
                      <FileCheck2 className="w-4 h-4 shrink-0" />
                      <p className="text-sm font-semibold text-[#141915]">
                        Admission Document Checklist (duly attested by either parent)
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-mono-tabular text-[var(--cns-primary)] font-semibold">
                      <span>
                        {checkedSchoolDocs.length} /{' '}
                        {ADMISSION_AND_REFUND_POLICY.schoolDocumentsChecklist.length} ready
                      </span>
                      {checkedSchoolDocs.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setCheckedSchoolDocs([])}
                          className="inline-flex items-center gap-1 text-[#5e5e5e] hover:text-[#141915] font-sans"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-[var(--cns-surface-tint)] overflow-hidden">
                    <div
                      className="h-full bg-[var(--cns-primary)] transition-all duration-300"
                      style={{
                        width: `${(checkedSchoolDocs.length / ADMISSION_AND_REFUND_POLICY.schoolDocumentsChecklist.length) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="mt-3 space-y-2">
                    {ADMISSION_AND_REFUND_POLICY.schoolDocumentsChecklist.map((doc, idx) => {
                      const isDone = checkedSchoolDocs.includes(idx);
                      return (
                        <button
                          key={doc}
                          type="button"
                          onClick={() => toggleDocCheck(idx, 'school')}
                          aria-pressed={isDone}
                          className={`w-full text-left flex items-start gap-3 px-3.5 py-2.5 rounded-lg border text-sm transition-colors ${
                            isDone
                              ? 'bg-[var(--cns-surface-tint)] border-[var(--cns-primary)]/40 text-[#141915]'
                              : 'bg-[#fcfcfc] border-[var(--cns-border)] text-[#363d38] hover:border-[var(--cns-primary)]/40'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                              isDone
                                ? 'bg-[var(--cns-primary)] border-[var(--cns-primary)] text-white'
                                : 'bg-white border-[var(--cns-border)]'
                            }`}
                          >
                            {isDone && <Check className="w-3.5 h-3.5" />}
                          </span>
                          <span className={isDone ? 'line-through text-[#5e5e5e]' : ''}>{doc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#141915]">
                    3. Fee Concession
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#363d38] leading-relaxed text-justify">
                    {ADMISSION_AND_REFUND_POLICY.concessionParagraph}
                  </p>
                </div>

                <p className="pt-2 border-t border-black/10 text-sm font-medium text-[#141915]">
                  {ADMISSION_AND_REFUND_POLICY.effectiveClause}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[var(--cns-border)] bg-[#ffffff] p-6 shadow-sm self-start">
                <h2 className="font-display text-xl font-bold text-[#141915] mb-4">
                  Fee Concession Eligibility
                </h2>
                <div className="space-y-3">
                  {ADMISSION_AND_REFUND_POLICY.concessions.map((c) => (
                    <div
                      key={c.category}
                      className="pb-3 border-b border-black/10 last:border-b-0 last:pb-0"
                    >
                      <p className="text-sm font-semibold text-[#141915]">{c.category}</p>
                      <p className="text-xs sm:text-sm text-[#363d38] mt-0.5 text-justify">
                        {c.basis}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {admissionTab === 'refund' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-[var(--cns-border)] bg-[#ffffff] p-6 sm:p-8 shadow-sm space-y-5">
                <div className="text-center pb-3 border-b border-black/10">
                  <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#141915] underline underline-offset-4">
                    Fee Refund Policy
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#363d38] leading-relaxed text-justify">
                  {ADMISSION_AND_REFUND_POLICY.feeRefundIntro}
                </p>

                <ol className="space-y-3 text-sm sm:text-base text-[#363d38] leading-relaxed text-justify">
                  {ADMISSION_AND_REFUND_POLICY.feeRefundClauses.map((clause, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono-tabular font-bold text-[#141915] shrink-0">
                        {idx + 1}.
                      </span>
                      <span>{clause}</span>
                    </li>
                  ))}
                </ol>

                <p className="pt-2 border-t border-black/10 text-sm font-medium text-[#141915]">
                  {ADMISSION_AND_REFUND_POLICY.effectiveClause}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm">
                <div className="px-6 py-4 bg-[var(--cns-surface-tint)] border-b border-[var(--cns-border)] flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[var(--cns-accent-deep)]" />
                  <h3 className="font-display text-lg font-bold text-[#141915]">
                    Fee Refund Quick Summary (Governing Council 12.02.2022)
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-black/10 text-xs font-semibold text-[#5e5e5e] bg-[#ffffff]">
                        <th className="py-3.5 px-6 text-left">Withdrawal Window</th>
                        <th className="py-3.5 px-6 text-left sm:text-right">Deduction</th>
                        <th className="py-3.5 px-6 text-left">Refund &amp; Cheque Return</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/10 text-sm text-[#141915]">
                      {ADMISSION_AND_REFUND_POLICY.refundSchedule.map((row) => (
                        <tr key={row.window} className="bg-[#ffffff]">
                          <td className="py-4 px-6 font-semibold font-mono-tabular">
                            {row.window}
                          </td>
                          <td className="py-4 px-6 text-left sm:text-right text-[var(--cns-accent-deep)] font-medium font-mono-tabular">
                            {row.deduction}
                          </td>
                          <td className="py-4 px-6 text-[#363d38]">{row.refund}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {admissionTab === 'portal' && (
            <div className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 sm:p-8 shadow-sm">
              <div className="text-center pb-6 border-b border-[var(--cns-border)] mb-6 space-y-2">
                <p className="text-xs font-mono-tabular text-[var(--cns-accent-deep)]">
                  https://www.campusnurseryschool.org/cns/
                </p>
                <p className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#141915]">
                  Campus Nursery School
                </p>
                <p className="text-xs sm:text-sm italic text-[#5e5e5e]">
                  University of Rajasthan, Jaipur
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--cns-primary)]">
                  Application Form Session 2027-28
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#363d38]">
                  Welcome to the Campus Nursery School
                </p>

                <div className="pt-2 flex justify-center">
                  <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1 bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] rounded-lg">
                    {[
                      { id: 'signup', label: 'New User Sign Up' },
                      { id: 'signin', label: 'Registered User' },
                      { id: 'forgot', label: 'Forgot Password' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setPortalMode(m.id as 'signup' | 'signin' | 'forgot');
                          setPortalFeedback(null);
                        }}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          portalMode === m.id
                            ? 'bg-[var(--cns-primary)] text-white'
                            : 'text-[#363d38] hover:text-[var(--cns-primary)]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-6">
                  {portalMode === 'signup' && (
                    <form onSubmit={handleSignupSubmit} className="space-y-4">
                      <p className="text-sm font-semibold text-[#141915]">
                        New User (All fields are mandatory)
                      </p>
                      <div>
                        <label
                          htmlFor="portal-student-name"
                          className="block text-xs font-semibold text-[#363d38] mb-1"
                        >
                          Student Name
                        </label>
                        <input
                          id="portal-student-name"
                          type="text"
                          value={signupForm.studentName}
                          onChange={(e) =>
                            setSignupForm({ ...signupForm, studentName: e.target.value })
                          }
                          placeholder="Full name of student"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="portal-email"
                            className="block text-xs font-semibold text-[#363d38] mb-1"
                          >
                            Valid Email ID
                          </label>
                          <input
                            id="portal-email"
                            type="email"
                            value={signupForm.email}
                            onChange={(e) =>
                              setSignupForm({ ...signupForm, email: e.target.value })
                            }
                            placeholder="parent@example.com"
                            className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="portal-mobile"
                            className="block text-xs font-semibold text-[#363d38] mb-1"
                          >
                            10 Digit Mobile Number
                          </label>
                          <input
                            id="portal-mobile"
                            type="tel"
                            maxLength={10}
                            value={signupForm.mobile}
                            onChange={(e) =>
                              setSignupForm({ ...signupForm, mobile: e.target.value })
                            }
                            placeholder="9413011084"
                            className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg font-mono-tabular focus:outline-2 focus:outline-[var(--cns-primary)]"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="portal-pass"
                            className="block text-xs font-semibold text-[#363d38] mb-1"
                          >
                            Choose a strong password
                          </label>
                          <input
                            id="portal-pass"
                            type="password"
                            value={signupForm.password}
                            onChange={(e) =>
                              setSignupForm({ ...signupForm, password: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="portal-confirm-pass"
                            className="block text-xs font-semibold text-[#363d38] mb-1"
                          >
                            Confirm password
                          </label>
                          <input
                            id="portal-confirm-pass"
                            type="password"
                            value={signupForm.confirmPassword}
                            onChange={(e) =>
                              setSignupForm({ ...signupForm, confirmPassword: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                          />
                        </div>
                      </div>
                      <label className="flex items-start gap-2.5 text-xs text-[#363d38] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={signupForm.agreed}
                          onChange={(e) =>
                            setSignupForm({ ...signupForm, agreed: e.target.checked })
                          }
                          className="mt-0.5 accent-[var(--cns-primary)]"
                        />
                        <span>By clicking Sign Up, you agree to our Terms and Policy.</span>
                      </label>
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors"
                      >
                        Sign Up
                      </button>
                    </form>
                  )}

                  {portalMode === 'signin' && (
                    <form onSubmit={handleSigninSubmit} className="space-y-4">
                      <p className="text-sm font-semibold text-[#141915]">
                        Registered User (SignIn.php)
                      </p>
                      <div>
                        <label
                          htmlFor="signin-id"
                          className="block text-xs font-semibold text-[#363d38] mb-1"
                        >
                          Email / Mobile
                        </label>
                        <input
                          id="signin-id"
                          type="text"
                          value={signinForm.identifier}
                          onChange={(e) =>
                            setSigninForm({ ...signinForm, identifier: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="signin-pass"
                          className="block text-xs font-semibold text-[#363d38] mb-1"
                        >
                          Password
                        </label>
                        <input
                          id="signin-pass"
                          type="password"
                          value={signinForm.password}
                          onChange={(e) =>
                            setSigninForm({ ...signinForm, password: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors"
                      >
                        Sign In
                      </button>
                    </form>
                  )}

                  {portalMode === 'forgot' && (
                    <form onSubmit={handleForgotSubmit} className="space-y-4">
                      <p className="text-sm font-semibold text-[#141915]">
                        Forgot Password (ForgotPassword.php)
                      </p>
                      <div>
                        <label
                          htmlFor="forgot-id"
                          className="block text-xs font-semibold text-[#363d38] mb-1"
                        >
                          Registered Email ID or Mobile Number
                        </label>
                        <input
                          id="forgot-id"
                          type="text"
                          value={forgotIdentifier}
                          onChange={(e) => setForgotIdentifier(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors"
                      >
                        Request Password Reset
                      </button>
                    </form>
                  )}

                  {portalFeedback && (
                    <div
                      role="status"
                      className="mt-4 rounded-lg border border-[var(--cns-border)] bg-[var(--cns-surface-tint)] px-4 py-3 text-sm text-[#141915]"
                    >
                      {portalFeedback}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6 space-y-5 lg:pl-6 lg:border-l border-[var(--cns-border)]">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#141915]">
                      Age (in years) as on 31st March, 2027
                    </h3>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs sm:text-sm font-mono-tabular">
                      <div className="rounded-lg bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] px-3 py-2">
                        Playgroup : 2+ to 3 years
                      </div>
                      <div className="rounded-lg bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] px-3 py-2">
                        Nursery : 3+ to 4 years
                      </div>
                      <div className="rounded-lg bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] px-3 py-2">
                        KG : 4+ to 5 years
                      </div>
                      <div className="rounded-lg bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] px-3 py-2">
                        Prep : 5+ to 6 years
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#141915]">
                        Documents Required for Uploading
                      </h3>
                      <div className="flex items-center gap-2.5 text-xs font-mono-tabular text-[var(--cns-primary)] font-semibold">
                        <span>
                          {checkedPortalDocs.length} /{' '}
                          {ADMISSION_AND_REFUND_POLICY.portalDocumentsChecklist.length} ready
                        </span>
                        {checkedPortalDocs.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setCheckedPortalDocs([])}
                            className="inline-flex items-center gap-1 text-[#5e5e5e] hover:text-[#141915] font-sans"
                          >
                            <RotateCcw className="w-3 h-3" />
                            Reset
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-[#5e5e5e] mt-0.5 mb-2">
                      Tap each document to check readiness before uploading on /cns/:
                    </p>
                    <div className="mb-3 h-1.5 w-full rounded-full bg-[var(--cns-surface-tint)] overflow-hidden">
                      <div
                        className="h-full bg-[var(--cns-primary)] transition-all duration-300"
                        style={{
                          width: `${(checkedPortalDocs.length / ADMISSION_AND_REFUND_POLICY.portalDocumentsChecklist.length) * 100}%`,
                        }}
                      />
                    </div>
                    <div className="space-y-1.5">
                      {ADMISSION_AND_REFUND_POLICY.portalDocumentsChecklist.map((doc, idx) => {
                        const isDone = checkedPortalDocs.includes(idx);
                        return (
                          <button
                            key={doc}
                            type="button"
                            onClick={() => toggleDocCheck(idx, 'portal')}
                            aria-pressed={isDone}
                            className={`w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-lg border text-sm transition-colors ${
                              isDone
                                ? 'bg-[var(--cns-surface-tint)] border-[var(--cns-primary)]/40 text-[#141915]'
                                : 'bg-[#fcfcfc] border-[var(--cns-border)] text-[#363d38] hover:border-[var(--cns-primary)]/40'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                                isDone
                                  ? 'bg-[var(--cns-primary)] border-[var(--cns-primary)] text-white'
                                  : 'bg-white border-[var(--cns-border)]'
                              }`}
                            >
                              {isDone && <Check className="w-3 h-3" />}
                            </span>
                            <span className={isDone ? 'line-through text-[#5e5e5e]' : ''}>{doc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
