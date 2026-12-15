import React, { useState } from 'react';
import { FileCheck2, GraduationCap, ShieldAlert, Users } from 'lucide-react';
import {
  ADMISSION_AND_REFUND_POLICY,
  CLASS_PROGRAMS,
  FACULTY_AND_STAFF,
  GOVERNING_COUNCIL,
} from '../data/schoolData';

/**
 * Community Directory (staff.php & management.php) + Admissions Hub (policies.php & /cns/ portal)
 */
export const CommunityAndAdmissions: React.FC = () => {
  const [directoryTab, setDirectoryTab] = useState<'staff' | 'council'>('staff');
  const [admissionTab, setAdmissionTab] = useState<'policy' | 'refund' | 'portal'>('policy');

  // Interactive Age Eligibility Checker (based on 31st March, 2027 & April 1 NEP 2020 rules)
  const [dobInput, setDobInput] = useState<string>('2023-08-15');

  // /cns/ Portal Preview interactive states (client-side template demo)
  const [portalMode, setPortalMode] = useState<'signup' | 'signin' | 'forgot'>('signup');
  const [portalFeedback, setPortalFeedback] = useState<string | null>(null);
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

  const computeAgeOnCutoff = (dobStr: string) => {
    if (!dobStr) return null;
    const dob = new Date(dobStr);
    if (Number.isNaN(dob.getTime())) return null;
    // Reference cutoff from /cns/ Application Form Session 2027-28: 31st March, 2027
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

  return (
    <>
      {/* SECTION 1: FACULTY / STAFF (staff.php) & GOVERNING COUNCIL (management.php) */}
      <section id="community" className="py-16 lg:py-20 bg-[#f4f7f5] border-b border-[#1d532f]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#1d532f]">
                Educators &amp; Society Leadership · staff.php · management.php
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#141915] mt-1.5"
                style={{ textWrap: 'balance' }}
              >
                Qualified Faculty &amp; Governing Council (2021–2024)
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Switch between Faculty/Staff and Governing Council"
              className="inline-flex items-center gap-1 p-1 bg-[#ffffff] border border-[#1d532f]/15 rounded-lg self-start"
            >
              <button
                type="button"
                role="tab"
                aria-selected={directoryTab === 'staff'}
                onClick={() => setDirectoryTab('staff')}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 ${
                  directoryTab === 'staff'
                    ? 'bg-[#1d532f] text-white'
                    : 'text-[#363d38] hover:text-[#1d532f]'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Faculty &amp; Staff ({FACULTY_AND_STAFF.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={directoryTab === 'council'}
                onClick={() => setDirectoryTab('council')}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 ${
                  directoryTab === 'council'
                    ? 'bg-[#1d532f] text-white'
                    : 'text-[#363d38] hover:text-[#1d532f]'
                }`}
              >
                <Users className="w-4 h-4" />
                Governing Council
              </button>
            </div>
          </div>

          {directoryTab === 'staff' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FACULTY_AND_STAFF.map((member) => {
                const initials = member.name
                  .replace(/^(Dr\.|Mrs\.|Mr\.)\s*/, '')
                  .split(' ')
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join('');
                return (
                  <article
                    key={member.name}
                    className="rounded-xl border border-[#1d532f]/20 bg-[#ffffff] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-lg bg-[#f4f7f5] border border-[#1d532f]/25 text-[#1d532f] font-display font-bold text-base flex items-center justify-center shrink-0">
                          {initials}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#622423]">{member.role}</p>
                          <h3 className="font-display text-lg font-bold text-[#141915] leading-snug">
                            {member.name}
                          </h3>
                        </div>
                      </div>
                      <p className="text-sm text-[#363d38] leading-relaxed">
                        {member.qualifications}
                      </p>
                    </div>
                    {member.photoNote && (
                      <p className="mt-3 pt-2.5 border-t border-[#1d532f]/10 text-xs text-[#5e5e5e]">
                        {member.photoNote}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-[#363d38]">
                Day-to-day policy, admission rules, learning programmes, staff selection, and
                financial control are decided by the Governing Council (2021–2024) as listed in{' '}
                <span className="font-mono-tabular text-xs">management.php</span>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {GOVERNING_COUNCIL.map((item, idx) => (
                  <div
                    key={`${item.role}-${idx}`}
                    className={`rounded-xl border p-4 ${
                      item.isPlaceholder
                        ? 'border-dashed border-[#c0504d]/40 bg-[#f2dbdb]/25'
                        : 'border-[#1d532f]/20 bg-[#ffffff]'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#1d532f]">{item.role}</p>
                    <h3 className="font-display text-base font-bold text-[#141915] mt-1">
                      {item.name}
                    </h3>
                    {item.affiliation && (
                      <p className="text-xs text-[#5e5e5e] mt-1 leading-relaxed">
                        {item.affiliation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: ADMISSIONS, AGE ELIGIBILITY, POLICIES & /cns/ PORTAL */}
      <section id="admissions" className="py-16 lg:py-20 bg-[#ffffff] border-b border-[#1d532f]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-[#622423]">
              Admissions &amp; Policies · policies.php · /cns/ Application Portal
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#141915] mt-2"
              style={{ textWrap: 'balance' }}
            >
              Admission Policy, Refund Schedule &amp; Session 2027-28 Portal
            </h2>
            <p className="text-base text-[#363d38] leading-relaxed mt-3">
              {ADMISSION_AND_REFUND_POLICY.governingCouncilResolution}{' '}
              {ADMISSION_AND_REFUND_POLICY.admissionWindow}
            </p>
          </div>

          {/* Interactive Parent Age Eligibility Checker */}
          <div className="rounded-2xl border border-[#1d532f]/25 bg-[#f4f7f5] p-6 sm:p-8 mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <h3 className="font-display text-xl font-bold text-[#141915]">
                  Check Class Eligibility (Session 2027-28)
                </h3>
                <p className="text-sm text-[#363d38] mt-1">
                  Enter your child’s date of birth to check age as on{' '}
                  <strong className="font-semibold">31st March, 2027</strong> (aligned with the
                  /cns/ application form &amp; April 1 NEP 2020 rule).
                </p>
                <div className="mt-4">
                  <label
                    htmlFor="child-dob"
                    className="block text-xs font-semibold text-[#1d532f] mb-1.5"
                  >
                    Child’s Date of Birth
                  </label>
                  <input
                    id="child-dob"
                    type="date"
                    value={dobInput}
                    onChange={(e) => setDobInput(e.target.value)}
                    className="w-full sm:w-64 px-3.5 py-2.5 text-sm bg-[#ffffff] border border-[#1d532f]/30 rounded-lg text-[#141915] font-mono-tabular focus:outline-2 focus:outline-[#1d532f]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                {ageResult ? (
                  <div className="rounded-xl border border-[#1d532f]/20 bg-[#ffffff] p-5">
                    <p className="text-xs font-mono-tabular text-[#5e5e5e]">
                      Age as on 31st March, 2027: {ageResult.years} years, {ageResult.months} months
                    </p>
                    {ageResult.matchedClass ? (
                      <div className="mt-2">
                        <p className="font-display text-2xl font-bold text-[#1d532f]">
                          Eligible for{' '}
                          {ageResult.matchedClass.alternateTitle ?? ageResult.matchedClass.title}
                        </p>
                        <p className="text-sm text-[#363d38] mt-1">
                          {ageResult.matchedClass.ageApril1}
                        </p>
                        <p className="text-xs font-mono-tabular text-[#5e5e5e] mt-2">
                          Summer: {ageResult.matchedClass.summerTiming} · Winter:{' '}
                          {ageResult.matchedClass.winterTiming}
                        </p>
                      </div>
                    ) : (
                      <div className="mt-2">
                        <p className="font-display text-xl font-bold text-[#622423]">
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
                  <div className="rounded-xl border border-[#1d532f]/20 bg-[#ffffff] p-5 text-sm text-[#5e5e5e]">
                    Select a date of birth to view class eligibility.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Admissions Sub-Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Admission details tabs"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#f4f7f5] border border-[#1d532f]/15 rounded-lg mb-6"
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
                    ? 'bg-[#1d532f] text-white'
                    : 'text-[#363d38] hover:text-[#1d532f]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: Documents & Fee Concessions */}
          {admissionTab === 'policy' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-xl border border-[#1d532f]/20 bg-[#fcfcfc] p-6">
                <div className="flex items-center gap-2 text-[#1d532f] mb-4">
                  <FileCheck2 className="w-5 h-5" />
                  <h3 className="font-display text-xl font-bold text-[#141915]">
                    Required Documents Checklist (School Policy)
                  </h3>
                </div>
                <ul className="space-y-2.5 text-sm sm:text-base text-[#363d38]">
                  {ADMISSION_AND_REFUND_POLICY.schoolDocumentsChecklist.map((doc, idx) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <span className="font-mono-tabular text-xs font-semibold text-[#1d532f] mt-1">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[#1d532f]/20 bg-[#fcfcfc] p-6">
                <h3 className="font-display text-xl font-bold text-[#141915] mb-4">
                  Fee Concessions
                </h3>
                <div className="space-y-3">
                  {ADMISSION_AND_REFUND_POLICY.concessions.map((c) => (
                    <div
                      key={c.category}
                      className="pb-3 border-b border-[#1d532f]/10 last:border-b-0 last:pb-0"
                    >
                      <p className="text-sm font-semibold text-[#141915]">{c.category}</p>
                      <p className="text-xs sm:text-sm text-[#363d38] mt-0.5">{c.basis}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Fee Refund Schedule */}
          {admissionTab === 'refund' && (
            <div className="rounded-xl border border-[#1d532f]/20 bg-[#fcfcfc] overflow-hidden">
              <div className="px-6 py-4 bg-[#f4f7f5] border-b border-[#1d532f]/15 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#622423]" />
                <h3 className="font-display text-lg font-bold text-[#141915]">
                  Fee Refund Policy (Governing Council 12.02.2022)
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#1d532f]/15 text-xs font-semibold text-[#5e5e5e] bg-[#ffffff]">
                      <th className="py-3.5 px-6">Withdrawal Window</th>
                      <th className="py-3.5 px-6">Deduction</th>
                      <th className="py-3.5 px-6">Refund &amp; Cheque Return</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1d532f]/10 text-sm text-[#141915]">
                    {ADMISSION_AND_REFUND_POLICY.refundSchedule.map((row) => (
                      <tr key={row.window} className="bg-[#ffffff]">
                        <td className="py-4 px-6 font-semibold font-mono-tabular whitespace-nowrap">
                          {row.window}
                        </td>
                        <td className="py-4 px-6 text-[#622423] font-medium font-mono-tabular">
                          {row.deduction}
                        </td>
                        <td className="py-4 px-6 text-[#363d38]">{row.refund}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: /cns/ Application Portal Session 2027-28 Interactive Template */}
          {admissionTab === 'portal' && (
            <div className="rounded-2xl border border-[#1d532f]/25 bg-[#fcfcfc] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1d532f]/15 mb-6">
                <div>
                  <p className="text-xs font-mono-tabular text-[#622423]">
                    https://www.campusnurseryschool.org/cns/
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#141915] mt-1">
                    Application Form Session 2027-28
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5e5e5e] mt-0.5">
                    Welcome to the Campus Nursery School · Interactive template preview
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 p-1 bg-[#f4f7f5] border border-[#1d532f]/15 rounded-lg self-start">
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
                          ? 'bg-[#1d532f] text-white'
                          : 'text-[#363d38] hover:text-[#1d532f]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Column */}
                <div className="lg:col-span-6">
                  {portalMode === 'signup' && (
                    <form onSubmit={handleSignupSubmit} className="space-y-4">
                      <div>
                        <p className="text-sm font-semibold text-[#141915]">
                          New User (All fields are mandatory)
                        </p>
                      </div>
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
                          className="w-full px-3.5 py-2.5 text-sm bg-[#ffffff] border border-[#1d532f]/25 rounded-lg focus:outline-2 focus:outline-[#1d532f]"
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
                            className="w-full px-3.5 py-2.5 text-sm bg-[#ffffff] border border-[#1d532f]/25 rounded-lg focus:outline-2 focus:outline-[#1d532f]"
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
                            className="w-full px-3.5 py-2.5 text-sm bg-[#ffffff] border border-[#1d532f]/25 rounded-lg font-mono-tabular focus:outline-2 focus:outline-[#1d532f]"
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
                            className="w-full px-3.5 py-2.5 text-sm bg-[#ffffff] border border-[#1d532f]/25 rounded-lg focus:outline-2 focus:outline-[#1d532f]"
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
                            className="w-full px-3.5 py-2.5 text-sm bg-[#ffffff] border border-[#1d532f]/25 rounded-lg focus:outline-2 focus:outline-[#1d532f]"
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
                          className="mt-0.5 accent-[#1d532f]"
                        />
                        <span>By clicking Sign Up, you agree to our Terms and Policy.</span>
                      </label>
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1d532f] hover:bg-[#153e23] rounded-lg transition-colors"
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
                          className="w-full px-3.5 py-2.5 text-sm bg-[#ffffff] border border-[#1d532f]/25 rounded-lg focus:outline-2 focus:outline-[#1d532f]"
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
                          className="w-full px-3.5 py-2.5 text-sm bg-[#ffffff] border border-[#1d532f]/25 rounded-lg focus:outline-2 focus:outline-[#1d532f]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1d532f] hover:bg-[#153e23] rounded-lg transition-colors"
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
                          className="w-full px-3.5 py-2.5 text-sm bg-[#ffffff] border border-[#1d532f]/25 rounded-lg focus:outline-2 focus:outline-[#1d532f]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1d532f] hover:bg-[#153e23] rounded-lg transition-colors"
                      >
                        Request Password Reset
                      </button>
                    </form>
                  )}

                  {portalFeedback && (
                    <div
                      role="status"
                      className="mt-4 rounded-lg border border-[#1d532f]/25 bg-[#f4f7f5] px-4 py-3 text-sm text-[#141915]"
                    >
                      {portalFeedback}
                    </div>
                  )}
                </div>

                {/* Documents Required for Uploading & Age Criteria Column */}
                <div className="lg:col-span-6 space-y-5 lg:pl-6 lg:border-l border-[#1d532f]/15">
                  <div>
                    <h4 className="font-display text-lg font-bold text-[#141915]">
                      Age (in years) as on 31st March, 2027
                    </h4>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs sm:text-sm font-mono-tabular">
                      <div className="rounded-lg bg-[#ffffff] border border-[#1d532f]/15 px-3 py-2">
                        Playgroup : 2+ to 3 years
                      </div>
                      <div className="rounded-lg bg-[#ffffff] border border-[#1d532f]/15 px-3 py-2">
                        Nursery : 3+ to 4 years
                      </div>
                      <div className="rounded-lg bg-[#ffffff] border border-[#1d532f]/15 px-3 py-2">
                        KG : 4+ to 5 years
                      </div>
                      <div className="rounded-lg bg-[#ffffff] border border-[#1d532f]/15 px-3 py-2">
                        Prep : 5+ to 6 years
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display text-lg font-bold text-[#141915]">
                      Documents Required for Uploading
                    </h4>
                    <p className="text-xs text-[#5e5e5e] mt-0.5 mb-2.5">
                      Please keep the following documents ready for uploading on /cns/:
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#363d38]">
                      {ADMISSION_AND_REFUND_POLICY.portalDocumentsChecklist.map((doc) => (
                        <li key={doc}>{doc}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
