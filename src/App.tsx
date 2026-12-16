import { AppProvider, useSchoolApp } from './context/ThemeContext';
import { MediaProvider } from './config/mediaConfig';
import { Header } from './components/Header';
import { HomeSummaryPage } from './components/HomeSummaryPage';
import { ClassesSection } from './components/ClassesSection';
import { MessagesAndHeritage } from './components/MessagesAndHeritage';
import { CommunityAndAdmissions } from './components/CommunityAndAdmissions';
import { ContactAndFooter } from './components/ContactAndFooter';
import { PortalLoginSection } from './components/PortalLoginSection';
import { AdminMediaPage } from './components/AdminMediaPage';

function SchoolPageShell() {
  const { currentPage } = useSchoolApp();

  const renderMainContent = () => {
    if (currentPage === 'home') {
      return <HomeSummaryPage />;
    }
    if (currentPage === 'portal-login') {
      return <PortalLoginSection />;
    }
    if (currentPage === 'admin-media') {
      return <AdminMediaPage />;
    }
    if (currentPage.startsWith('classes-')) {
      return <ClassesSection />;
    }
    if (
      currentPage === 'messages' ||
      currentPage === 'about-background' ||
      currentPage === 'about-vision' ||
      currentPage === 'about-infrastructure' ||
      currentPage === 'photos'
    ) {
      return <MessagesAndHeritage />;
    }
    if (
      currentPage === 'about-management' ||
      currentPage === 'about-staff' ||
      currentPage === 'admission'
    ) {
      return <CommunityAndAdmissions />;
    }
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfc] text-[#141915]">
      <Header />
      <main className="flex-1">{renderMainContent()}</main>
      <ContactAndFooter />
    </div>
  );
}

export default function App() {
  return (
    <MediaProvider>
      <AppProvider>
        <SchoolPageShell />
      </AppProvider>
    </MediaProvider>
  );
}
