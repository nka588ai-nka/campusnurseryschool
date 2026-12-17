import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, Mail, MapPin, Phone, X } from 'lucide-react';
import { PageRoute, useSchoolApp } from '../context/ThemeContext';
import { SAMNVYA_FOOTER, SCHOOL_IDENTITY } from '../data/schoolData';
import { HeritageCrestMark } from './PreschoolMotifs';

const LEGACY_TO_PAGE: Record<string, PageRoute> = {
  'index_in.php': 'home',
  'about.php': 'about-background',
  'vision.php': 'about-vision',
  'infrastructure.php': 'about-infrastructure',
  'management.php': 'about-management',
  'staff.php': 'about-staff',
  'playgroup.php': 'classes-playgroup',
  'nursery.php': 'classes-nursery',
  'kg.php': 'classes-kg',
  'prep.php': 'classes-prep',
  'policies.php': 'admission',
  'message.php': 'messages',
  'gallery.php': 'photos',
  'activities.php': 'photos',
  '/cns/': 'admission',
  'contact.php': 'contact',
};

/**
 * Contact Page (contact.php) + Persistent Institutional Footer
 */
export const ContactAndFooter: React.FC = () => {
  const { currentPage, navigateTo } = useSchoolApp();
  const [enquiry, setEnquiry] = useState({
    parentName: '',
    email: '',
    phone: '',
    classInterest: 'Play Group (Phulwari)',
    message: '',
  });
  const [enquiryError, setEnquiryError] = useState<string | null>(null);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiry.parentName.trim()) {
      setEnquiryError('Please enter parent or guardian name.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(enquiry.email)) {
      setEnquiryError('Please enter a valid email address.');
      return;
    }
    if (!/^\d{10}$/.test(enquiry.phone.replace(/\D/g, '').slice(-10))) {
      setEnquiryError('Please enter a valid 10-digit contact number.');
      return;
    }
    setEnquiryError(null);
    setEnquirySubmitted(true);
  };

  return (
    <>
      {currentPage === 'contact' && (
        <section className="py-8 sm:py-12 cns-theme-transition bg-[var(--cns-surface-tint)]/45 border-b border-[var(--cns-border)] min-h-[70vh]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-5 border-b border-[var(--cns-border)] mb-8">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--cns-primary)] hover:underline mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Home Summary
              </button>
              <div className="text-center">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#141915]">
                  Contact Us — Campus Nursery School
                </h1>
                <p className="text-xs font-mono-tabular text-[#5e5e5e] mt-0.5">contact.php</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-5">
                <div className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 space-y-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[var(--cns-primary)] shrink-0 mt-0.5" />
                    <div>
                      <h2 className="text-sm font-semibold text-[#141915]">School Address</h2>
                      <p className="text-sm text-[#363d38] mt-1 leading-relaxed">
                        {SCHOOL_IDENTITY.addressPrimary}
                      </p>
                      <p className="text-xs text-[#5e5e5e] mt-1.5 leading-relaxed">
                        Map address: {SCHOOL_IDENTITY.addressMap}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-4 border-t border-black/10">
                    <Phone className="w-5 h-5 text-[var(--cns-primary)] shrink-0 mt-0.5" />
                    <div>
                      <h2 className="text-sm font-semibold text-[#141915]">Telephone</h2>
                      <p className="text-sm font-mono-tabular text-[#363d38] mt-1">
                        {SCHOOL_IDENTITY.phones.join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-4 border-t border-black/10">
                    <Mail className="w-5 h-5 text-[var(--cns-primary)] shrink-0 mt-0.5" />
                    <div>
                      <h2 className="text-sm font-semibold text-[#141915]">Email &amp; Website</h2>
                      <p className="text-sm text-[#363d38] mt-1">
                        <a
                          href={`mailto:${SCHOOL_IDENTITY.email}`}
                          className="text-[var(--cns-uor-blue)] hover:underline"
                        >
                          {SCHOOL_IDENTITY.email}
                        </a>
                      </p>
                      <p className="text-xs font-mono-tabular text-[#5e5e5e] mt-1">
                        {SCHOOL_IDENTITY.websiteUrl}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[var(--cns-primary)]">Location Map</p>
                      <h2 className="font-display text-lg font-bold text-[#141915] mt-0.5">
                        University of Rajasthan Campus, Talvandi, Jaipur
                      </h2>
                      <p className="text-xs font-mono-tabular text-[#5e5e5e] mt-1">
                        Coordinates: {SCHOOL_IDENTITY.mapCoordinates.lat},{' '}
                        {SCHOOL_IDENTITY.mapCoordinates.lng} · {SCHOOL_IDENTITY.mapListingRatingNote}
                      </p>
                    </div>
                    <a
                      href={SCHOOL_IDENTITY.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      Open in Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 sm:p-8 shadow-sm">
                <h2 className="font-display text-2xl font-bold text-[#141915]">
                  Parent Enquiry Form
                </h2>
                <p className="text-sm text-[#5e5e5e] mt-1 mb-6">
                  Share your contact details and preferred class to prepare an admission enquiry for
                  the school office.
                </p>

                {enquirySubmitted ? (
                  <div className="rounded-xl border border-[var(--cns-border)] bg-[var(--cns-surface-tint)] p-6 space-y-3">
                    <p className="font-display text-xl font-bold text-[var(--cns-primary)]">
                      Enquiry Recorded (Template Preview)
                    </p>
                    <p className="text-sm text-[#363d38] leading-relaxed">
                      Thank you, <strong>{enquiry.parentName}</strong>. Your enquiry for{' '}
                      <strong>{enquiry.classInterest}</strong> has been validated in this template.
                      Please contact the school office directly at{' '}
                      <span className="font-mono-tabular">+91 0141 2711084</span> /{' '}
                      <span className="font-mono-tabular">9413011084</span> or email{' '}
                      <a
                        href={`mailto:${SCHOOL_IDENTITY.email}`}
                        className="text-[var(--cns-uor-blue)] underline"
                      >
                        {SCHOOL_IDENTITY.email}
                      </a>{' '}
                      to schedule a campus visit.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setEnquirySubmitted(false);
                        setEnquiry({
                          parentName: '',
                          email: '',
                          phone: '',
                          classInterest: 'Play Group (Phulwari)',
                          message: '',
                        });
                      }}
                      className="px-4 py-2 text-xs font-semibold text-[var(--cns-primary)] border border-[var(--cns-border)] rounded-lg hover:bg-[#ffffff]"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="enq-name"
                        className="block text-xs font-semibold text-[#363d38] mb-1"
                      >
                        Parent / Guardian Name
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        value={enquiry.parentName}
                        onChange={(e) => setEnquiry({ ...enquiry, parentName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="enq-email"
                          className="block text-xs font-semibold text-[#363d38] mb-1"
                        >
                          Email Address
                        </label>
                        <input
                          id="enq-email"
                          type="email"
                          value={enquiry.email}
                          onChange={(e) => setEnquiry({ ...enquiry, email: e.target.value })}
                          placeholder="name@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="enq-phone"
                          className="block text-xs font-semibold text-[#363d38] mb-1"
                        >
                          Mobile Number (10 digits)
                        </label>
                        <input
                          id="enq-phone"
                          type="tel"
                          value={enquiry.phone}
                          onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
                          placeholder="9413011084"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg font-mono-tabular focus:outline-2 focus:outline-[var(--cns-primary)]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enq-class"
                        className="block text-xs font-semibold text-[#363d38] mb-1"
                      >
                        Class of Interest
                      </label>
                      <select
                        id="enq-class"
                        value={enquiry.classInterest}
                        onChange={(e) => setEnquiry({ ...enquiry, classInterest: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                      >
                        <option value="Play Group (Phulwari)">
                          Play Group (Phulwari) — 2+ to 3 years
                        </option>
                        <option value="Nursery">Nursery — 3+ to 4 years</option>
                        <option value="KG">KG — 4+ to 5 years</option>
                        <option value="Prep">Prep — 5+ to 6 years</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enq-msg"
                        className="block text-xs font-semibold text-[#363d38] mb-1"
                      >
                        Message or Question (Optional)
                      </label>
                      <textarea
                        id="enq-msg"
                        rows={3}
                        value={enquiry.message}
                        onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                        placeholder="Admission queries, University employee concession, or campus visit timings"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                      />
                    </div>

                    {enquiryError && (
                      <p role="alert" className="text-xs font-medium text-[var(--cns-accent-deep)]">
                        {enquiryError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors"
                    >
                      Submit Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* INSTITUTIONAL FOOTER — EuroKids-inspired Deep Theme-Colored 4-Column Layout */}
      <footer className="cns-theme-transition bg-[var(--cns-primary-dark)] text-white border-t-4 border-[var(--cns-nav-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            {/* Column 1: School Identity & Campus Address */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <HeritageCrestMark className="w-11 h-11 shrink-0" />
                <div>
                  <p className="font-display text-xl font-bold tracking-wide">
                    {SCHOOL_IDENTITY.name}
                  </p>
                  <p className="text-xs italic text-white/80">{SCHOOL_IDENTITY.campusSubtitle}</p>
                </div>
              </div>
              <p className="text-xs text-white/85 leading-relaxed">
                {SCHOOL_IDENTITY.addressPrimary}
              </p>
              <div className="space-y-1.5 text-xs text-white/90">
                <p>
                  <strong className="text-[var(--cns-nav-bg)]">Phone:</strong>{' '}
                  <span className="font-mono-tabular">{SCHOOL_IDENTITY.phones.join(', ')}</span>
                </p>
                <p>
                  <strong className="text-[var(--cns-nav-bg)]">Email:</strong>{' '}
                  <a href={`mailto:${SCHOOL_IDENTITY.email}`} className="underline hover:text-[var(--cns-nav-bg)]">
                    {SCHOOL_IDENTITY.email}
                  </a>
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[var(--cns-nav-bg)]" />
                  Location Map (contact.php)
                </button>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-sm font-bold text-[var(--cns-nav-bg)] tracking-wide">
                Quick Links
              </p>
              <ul className="space-y-2 text-xs text-white/85">
                {[
                  { label: 'Home Summary', page: 'home' as PageRoute },
                  { label: 'Background (Est. 1964)', page: 'about-background' as PageRoute },
                  { label: 'Vision & Mission', page: 'about-vision' as PageRoute },
                  { label: 'Building & Infrastructure', page: 'about-infrastructure' as PageRoute },
                  { label: 'Governing Council', page: 'about-management' as PageRoute },
                  { label: 'Faculty & Staff', page: 'about-staff' as PageRoute },
                  { label: 'Leadership Messages', page: 'messages' as PageRoute },
                  { label: 'Contact Us', page: 'contact' as PageRoute },
                ].map((link) => (
                  <li key={link.page}>
                    <button
                      type="button"
                      onClick={() => navigateTo(link.page)}
                      className="text-left hover:text-[var(--cns-nav-bg)] hover:underline transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Classes & Admissions */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-sm font-bold text-[var(--cns-nav-bg)] tracking-wide">
                Classes &amp; Admissions
              </p>
              <ul className="space-y-2 text-xs text-white/85">
                {[
                  { label: 'Play Group (Phulwari)', page: 'classes-playgroup' as PageRoute },
                  { label: 'Nursery (3+ to 4 yrs)', page: 'classes-nursery' as PageRoute },
                  { label: 'KG (4+ to 5 yrs)', page: 'classes-kg' as PageRoute },
                  { label: 'Prep (5+ to 6 yrs)', page: 'classes-prep' as PageRoute },
                  { label: 'Admission & Refund Policy', page: 'admission' as PageRoute },
                  { label: 'Application Portal (/cns/)', page: 'admission' as PageRoute },
                  { label: 'Student / Parent / Exam Login', page: 'portal-login' as PageRoute },
                  { label: 'Admin Media Manager', page: 'admin-media' as PageRoute },
                ].map((link, idx) => (
                  <li key={`${link.page}-${idx}`}>
                    <button
                      type="button"
                      onClick={() => navigateTo(link.page)}
                      className="text-left hover:text-[var(--cns-nav-bg)] hover:underline transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Gallery & Reference Routes */}
            <div className="lg:col-span-2 space-y-3">
              <p className="text-sm font-bold text-[var(--cns-nav-bg)] tracking-wide">
                Campus Life
              </p>
              <ul className="space-y-2 text-xs text-white/85">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('photos')}
                    className="text-left hover:text-[var(--cns-nav-bg)] hover:underline transition-colors"
                  >
                    Photo Gallery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('photos')}
                    className="text-left hover:text-[var(--cns-nav-bg)] hover:underline transition-colors"
                  >
                    Co-Curricular Activities
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('photos')}
                    className="text-left hover:text-[var(--cns-nav-bg)] hover:underline transition-colors"
                  >
                    Alumni &amp; Parents Speak
                  </button>
                </li>
              </ul>

              <div className="pt-3 border-t border-white/15">
                <p className="text-[11px] font-semibold text-white/70 mb-1.5">School Archives</p>
                <div className="flex flex-wrap gap-x-2 gap-y-1 text-[11px] font-mono-tabular text-white/70">
                  {SCHOOL_IDENTITY.legacyRoutes.slice(0, 6).map((item) => {
                    const targetPage = LEGACY_TO_PAGE[item.route] ?? 'home';
                    return (
                      <button
                        key={item.route}
                        type="button"
                        onClick={() => navigateTo(targetPage)}
                        className="hover:text-white underline-offset-2 hover:underline"
                      >
                        {item.route}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80">
            <div className="text-center sm:text-left space-y-0.5">
              <p className="font-semibold text-white">{SAMNVYA_FOOTER.title}</p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${SAMNVYA_FOOTER.email}`}
                  className="text-[var(--cns-nav-bg)] hover:underline"
                >
                  {SAMNVYA_FOOTER.email}
                </a>
                , Tel: <span className="font-mono-tabular">{SAMNVYA_FOOTER.tel}</span>
              </p>
              <p>{SAMNVYA_FOOTER.copyright}</p>
            </div>

            <button
              type="button"
              onClick={() => setTermsOpen(true)}
              className="font-semibold text-[var(--cns-nav-bg)] hover:underline shrink-0"
            >
              Terms and Conditions / Privacy Policy ({SAMNVYA_FOOTER.termsRoute})
            </button>
          </div>
        </div>
      </footer>

      {termsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="max-w-lg w-full rounded-2xl bg-[#ffffff] border border-[var(--cns-border)] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-black/10">
              <div>
                <p className="text-xs font-mono-tabular text-[#5e5e5e]">
                  {SAMNVYA_FOOTER.termsRoute}
                </p>
                <h3 id="terms-modal-title" className="font-display text-xl font-bold text-[#141915]">
                  Terms and Conditions / Privacy Policy
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTermsOpen(false)}
                aria-label="Close Terms and Conditions modal"
                className="w-9 h-9 rounded-lg border border-black/15 flex items-center justify-center text-[#363d38] hover:bg-[var(--cns-surface-tint)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="py-4 text-sm text-[#363d38] space-y-3 leading-relaxed">
              <p>
                Referenced in the footer across all pages of{' '}
                <span className="font-mono-tabular">campusnurseryschool.org</span> and the{' '}
                <span className="font-mono-tabular">/cns/</span> Application Portal.
              </p>
              <p className="rounded-lg bg-[var(--cns-accent-soft)] border border-[var(--cns-border)] px-3.5 py-2.5 text-xs text-[var(--cns-accent-deep)]">
                [Full verbatim legal text from cns/sections/Terms.php: Add from file if needed]
              </p>
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setTermsOpen(false)}
                className="px-4 py-2 text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
