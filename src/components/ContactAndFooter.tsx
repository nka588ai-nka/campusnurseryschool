import React, { useState } from 'react';
import { ExternalLink, Mail, MapPin, Phone, X } from 'lucide-react';
import { SAMNVYA_FOOTER, SCHOOL_IDENTITY } from '../data/schoolData';

/**
 * Contact Section (contact.php) & Institutional Footer
 * Includes verified addresses, phone numbers, email, map coordinates,
 * validated parent enquiry form, legacy route directory, Terms modal, and Samnvya SIMS credit.
 */
export const ContactAndFooter: React.FC = () => {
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
      {/* CONTACT SECTION (contact.php) */}
      <section id="contact" className="py-16 lg:py-20 bg-[#f4f7f5] border-b border-[#1d532f]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-[#1d532f]">
              Visit &amp; Enquiries · contact.php
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#141915] mt-2"
              style={{ textWrap: 'balance' }}
            >
              Contact Campus Nursery School
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Verified Address, Phones, Email & Location Map Card */}
            <div className="lg:col-span-6 space-y-5">
              <div className="rounded-2xl border border-[#1d532f]/20 bg-[#ffffff] p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1d532f] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#141915]">School Address</h3>
                    <p className="text-sm text-[#363d38] mt-1 leading-relaxed">
                      {SCHOOL_IDENTITY.addressPrimary}
                    </p>
                    <p className="text-xs text-[#5e5e5e] mt-1.5 leading-relaxed">
                      Map address: {SCHOOL_IDENTITY.addressMap}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-[#1d532f]/10">
                  <Phone className="w-5 h-5 text-[#1d532f] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#141915]">Telephone</h3>
                    <p className="text-sm font-mono-tabular text-[#363d38] mt-1">
                      {SCHOOL_IDENTITY.phones.join(', ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-[#1d532f]/10">
                  <Mail className="w-5 h-5 text-[#1d532f] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#141915]">Email &amp; Website</h3>
                    <p className="text-sm text-[#363d38] mt-1">
                      <a
                        href={`mailto:${SCHOOL_IDENTITY.email}`}
                        className="text-[#1b4aa4] hover:underline"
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

              {/* Location Map Card (Exact coordinates & listing from contact.php) */}
              <div className="rounded-2xl border border-[#1d532f]/20 bg-[#ffffff] p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#1d532f]">Location Map</p>
                    <h3 className="font-display text-lg font-bold text-[#141915] mt-0.5">
                      University of Rajasthan Campus, Talvandi, Jaipur
                    </h3>
                    <p className="text-xs font-mono-tabular text-[#5e5e5e] mt-1">
                      Coordinates: {SCHOOL_IDENTITY.mapCoordinates.lat},{' '}
                      {SCHOOL_IDENTITY.mapCoordinates.lng} · {SCHOOL_IDENTITY.mapListingRatingNote}
                    </p>
                  </div>
                  <a
                    href={SCHOOL_IDENTITY.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#1d532f] hover:bg-[#153e23] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Open in Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Parent Admission Enquiry Form */}
            <div className="lg:col-span-6 rounded-2xl border border-[#1d532f]/20 bg-[#ffffff] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-[#141915]">
                Parent Enquiry Form
              </h3>
              <p className="text-sm text-[#5e5e5e] mt-1 mb-6">
                Share your contact details and preferred class to prepare an admission enquiry for
                the school office.
              </p>

              {enquirySubmitted ? (
                <div className="rounded-xl border border-[#1d532f]/25 bg-[#f4f7f5] p-6 space-y-3">
                  <p className="font-display text-xl font-bold text-[#1d532f]">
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
                      className="text-[#1b4aa4] underline"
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
                    className="px-4 py-2 text-xs font-semibold text-[#1d532f] border border-[#1d532f]/25 rounded-lg hover:bg-[#ffffff]"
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
                      className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[#1d532f]/25 rounded-lg focus:outline-2 focus:outline-[#1d532f]"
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
                        className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[#1d532f]/25 rounded-lg focus:outline-2 focus:outline-[#1d532f]"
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
                        className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[#1d532f]/25 rounded-lg font-mono-tabular focus:outline-2 focus:outline-[#1d532f]"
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
                      className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[#1d532f]/25 rounded-lg focus:outline-2 focus:outline-[#1d532f]"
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
                      className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[#1d532f]/25 rounded-lg focus:outline-2 focus:outline-[#1d532f]"
                    />
                  </div>

                  {enquiryError && (
                    <p role="alert" className="text-xs font-medium text-[#622423]">
                      {enquiryError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#1d532f] hover:bg-[#153e23] rounded-lg transition-colors"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* QUIET INSTITUTIONAL FOOTER */}
      <footer className="bg-[#ffffff] text-[#141915]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#1d532f]/15">
            {/* School Contact Column */}
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-xl font-bold text-[#1d532f]">
                {SCHOOL_IDENTITY.name}
              </p>
              <p className="text-sm text-[#363d38] leading-relaxed">
                Address: {SCHOOL_IDENTITY.addressPrimary}
              </p>
              <p className="text-sm text-[#363d38]">
                Email:{' '}
                <a
                  href={`mailto:${SCHOOL_IDENTITY.email}`}
                  className="text-[#1b4aa4] hover:underline"
                >
                  {SCHOOL_IDENTITY.email}
                </a>
              </p>
              <p className="text-sm font-mono-tabular text-[#363d38]">
                Phone: {SCHOOL_IDENTITY.phones.join(', ')}
              </p>
              <p className="text-sm">
                <a href="#contact" className="font-semibold text-[#1d532f] hover:underline">
                  Location Map (contact.php)
                </a>
              </p>
            </div>

            {/* Quick Info & Quick Links (Mirroring index_in.php & all .php routes) */}
            <div className="md:col-span-7">
              <p className="text-xs font-semibold text-[#5e5e5e] mb-3">
                Original Website Sections &amp; Quick Links
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-sm">
                {SCHOOL_IDENTITY.legacyRoutes.map((item) => (
                  <a
                    key={item.route}
                    href={item.target}
                    className="text-[#363d38] hover:text-[#1d532f] hover:underline truncate"
                  >
                    {item.label}{' '}
                    <span className="text-xs font-mono-tabular text-[#5e5e5e]">({item.route})</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Terms & Samnvya SIMS Credit */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5e5e5e]">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setTermsOpen(true)}
                className="font-semibold text-[#1d532f] hover:underline"
              >
                Terms and Conditions / Privacy Policy ({SAMNVYA_FOOTER.termsRoute})
              </button>
            </div>

            <div className="text-center sm:text-right space-y-1">
              <p className="font-semibold text-[#363d38]">{SAMNVYA_FOOTER.title}</p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${SAMNVYA_FOOTER.email}`}
                  className="text-[#1b4aa4] hover:underline"
                >
                  {SAMNVYA_FOOTER.email}
                </a>{' '}
                · Tel: <span className="font-mono-tabular">{SAMNVYA_FOOTER.tel}</span>
              </p>
              <p>{SAMNVYA_FOOTER.copyright}</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Terms and Conditions / Privacy Policy Modal (cns/sections/Terms.php) */}
      {termsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="max-w-lg w-full rounded-2xl bg-[#ffffff] border border-[#1d532f]/25 p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1d532f]/15">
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
                className="w-9 h-9 rounded-lg border border-[#1d532f]/20 flex items-center justify-center text-[#363d38] hover:bg-[#f4f7f5]"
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
              <p className="rounded-lg bg-[#f2dbdb]/40 border border-[#c0504d]/25 px-3.5 py-2.5 text-xs text-[#622423]">
                [Full verbatim legal text from cns/sections/Terms.php: Add from file if needed]
              </p>
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setTermsOpen(false)}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#1d532f] hover:bg-[#153e23] rounded-lg"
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
