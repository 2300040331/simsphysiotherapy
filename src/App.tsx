import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { HighlightsTicker } from './components/HighlightsTicker';
import {
  GraduationCap,
} from 'lucide-react';
import {
  ALL_PAGES,
  PageId,
} from './data/simsData';
import {
  LightboxImage,
  LightboxModal,
  MagneticButton,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { AboutShowcase, clinicalGallery } from './components/AboutShowcase';
import { FounderMessage } from './components/FounderMessage';
import { HomeHero } from './components/HomeHero';
import { WhyChooseCarousel } from './components/WhyChooseCarousel';
import { CareerTimeline } from './components/CareerTimeline';
import { AdmissionsModal } from './components/AdmissionsModal';
import { ProgramsAndLabs } from './components/ProgramsAndLabs';
import { CommunityAndFooter, SiteFooter } from './components/CommunityAndFooter';
import {
  AboutPage,
  AdmissionsPage,
  InfrastructurePage,
  MousPage,
  ProgramsPage,
  ResultsPage,
} from './components/AboutAndAcademicsPages';
import {
  AlumniPage,
  ContactPage,
  NewsPage,
  OutreachPage,
  PlacementsPage,
  ResearchPage,
} from './components/CampusAndOutreachPages';

const VALID_PAGES = new Set<string>(ALL_PAGES.map((p) => p.id));

function readPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (raw === 'programs/bpt' || raw === 'programs/mpt') return 'programs';
  if (VALID_PAGES.has(raw)) return raw as PageId;
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => readPageFromHash());

  // Admissions enquiry modal state
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryProgram, setEnquiryProgram] = useState(
    'BPT — Bachelor of Physiotherapy (5 Years)'
  );

  // Lightbox gallery modal state
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Sync browser Back/Forward with hash routing
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(readPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenEnquiry = (programLabel?: string) => {
    if (programLabel) {
      setEnquiryProgram(programLabel);
    }
    setEnquiryOpen(true);
  };

  const handleOpenLightbox = (images: LightboxImage[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
  };

  const renderPageContent = () => {
    if (activePage === 'about') {
      return (
        <AboutPage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }
    if (activePage === 'programs') {
      return (
        <ProgramsPage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }
    if (activePage === 'infrastructure') {
      return (
        <InfrastructurePage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }
    if (activePage === 'admissions') {
      return (
        <AdmissionsPage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }
    if (activePage === 'results') {
      return (
        <ResultsPage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }
    if (activePage === 'placements') {
      return (
        <PlacementsPage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }
    if (activePage === 'mous') {
      return (
        <MousPage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }
    if (activePage === 'research') {
      return (
        <ResearchPage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }
    if (activePage === 'news') {
      return (
        <NewsPage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }
    if (activePage === 'outreach') {
      return (
        <OutreachPage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }
    if (activePage === 'alumni') {
      return (
        <AlumniPage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }
    if (activePage === 'contact') {
      return (
        <ContactPage
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      );
    }

    // HOME PAGE
    return (
      <>
        <HomeHero onNavigate={handleNavigate} onEnquire={() => handleOpenEnquiry()} />

        <AboutShowcase onOpen={() => handleOpenLightbox(clinicalGallery, 0)} />

        {/* SECTION 3: WHY CHOOSE SIMS — BEFORE THE FOUNDER'S MESSAGE */}
        <WhyChooseCarousel />

        <FounderMessage />

        <CareerTimeline />

        {/* SECTIONS 4, 5, 6: PROGRAMS, LABS, MOUS, RESEARCH & PLACEMENTS */}
        <ProgramsAndLabs
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />

        {/* SECTIONS 7, 8, 9, 10, 11: APPROVALS, LEADERSHIP, ADMISSIONS, NEWS, FAQS, CONTACT */}
        <CommunityAndFooter
          onNavigate={handleNavigate}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
        />
      </>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
    <div id="top" className="min-h-screen bg-[#FAF8F3] text-[#14251C] flex flex-col">
      <ScrollProgressBar />
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      <HighlightsTicker />
      <main key={activePage} className="flex-1">{renderPageContent()}</main>

      <SiteFooter onNavigate={handleNavigate} />

      {/* PERSISTENT ADMISSIONS ENQUIRY BUTTON */}
      <MagneticButton
        type="button"
        onClick={() => handleOpenEnquiry()}
        className="enquiry fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 px-4 sm:px-5 h-11 rounded-full emerald-panel-mesh text-[#FCF9F2] text-xs sm:text-sm font-semibold shadow-xl border border-[#E6C87E]/65 hover:scale-[1.03] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap"
      >
        <GraduationCap className="w-4 h-4 text-[#F0DC9E] shrink-0" />
        <span>Admissions Enquiry</span>
      </MagneticButton>

      {/* MODALS */}
      <AdmissionsModal
        isOpen={enquiryOpen}
        defaultProgram={enquiryProgram}
        onClose={() => setEnquiryOpen(false)}
      />

      <LightboxModal
        clinical={lightboxImages === clinicalGallery}
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
    </MotionConfig>
  );
}
