/**
 * =============================================================================
 * CAMPUS NURSERY SCHOOL — UNIVERSITY OF RAJASTHAN CAMPUS, JAIPUR
 * Modern, Parent-Friendly Website Template
 *
 * Color Palette (Mapped directly from 29_merged.pdf / index_in.php):
 * - Primary Brand Green : #1d532f (Deep Forest Green)
 * - Secondary Accent    : #c0504d / #622423 / #f2dbdb (Terracotta / Deep Maroon / Soft Rose)
 * - Academic Link Blue  : #1b4aa4
 * - Canvas & Surfaces   : #fcfcfc / #ffffff / #f4f7f5
 * - Text Ink            : #141915 / #363d38 / #5e5e5e
 *
 * Sections Mapped from 29_merged.pdf:
 * 1. Header                -> index_in.php navigation
 * 2. HeroAndNotices        -> index_in.php (Campus overview, Admissions Open, Birthday Wish, activities.php)
 * 3. ClassesSection        -> playgroup.php, nursery.php, kg.php, prep.php
 * 4. MessagesAndHeritage   -> message.php, message.php?message=VC, about.php, vision.php, infrastructure.php, gallery.php
 * 5. CommunityAndAdmissions-> staff.php, management.php, policies.php, /cns/ Application Portal
 * 6. ContactAndFooter      -> contact.php, cns/sections/Terms.php, Samnvya SIMS credit
 * =============================================================================
 */

import { Header } from './components/Header';
import { HeroAndNotices } from './components/HeroAndNotices';
import { ClassesSection } from './components/ClassesSection';
import { MessagesAndHeritage } from './components/MessagesAndHeritage';
import { CommunityAndAdmissions } from './components/CommunityAndAdmissions';
import { ContactAndFooter } from './components/ContactAndFooter';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfc] text-[#141915]">
      <Header />
      <main className="flex-1">
        <HeroAndNotices />
        <ClassesSection />
        <MessagesAndHeritage />
        <CommunityAndAdmissions />
        <ContactAndFooter />
      </main>
    </div>
  );
}
