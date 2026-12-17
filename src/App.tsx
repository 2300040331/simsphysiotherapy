import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  Maximize2,
} from 'lucide-react';
import {
  ALL_PAGES,
  FOUNDER_DATA,
  INSTITUTION_DETAILS,
  PageId,
  SIMS_CREST_LOGO,
} from './data/simsData';
import {
  LightboxImage,
  LightboxModal,
  Reveal,
  SafeImage,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HomeHero } from './components/HomeHero';
import { WhyChooseCarousel } from './components/WhyChooseCarousel';
import { InstitutionDetails } from './components/InstitutionDetails';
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
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

        {/* About SIMS */}
        <section id="about" className="bg-[#FAF8F3] py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-[#C9A452]/55 bg-gradient-to-br from-[#0F3D24] via-[#153923] to-[#3D281C] p-4 text-[#FAF8F3] shadow-[0_20px_50px_-24px_#3D281C80] sm:p-9 lg:p-12">
                <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#C9A452]/15 blur-3xl" />
                <div className="relative">
                  <div className="mb-4 h-1 w-14 rounded-full bg-[#C9A452]" />
                  <h2 className="font-serif text-[clamp(0.95rem,4.5vw,3.8rem)] font-semibold leading-tight whitespace-nowrap text-[#FAF8F3]">
                    About SIMS College of <span className="text-[#E8D49E]">Physiotherapy</span>
                  </h2>
                  <div className="mt-6 grid items-center gap-7 md:grid-cols-[1fr_0.85fr] lg:gap-12">
                    <p className="text-base leading-[1.8] text-[#FAF8F3]/90 sm:text-lg lg:text-xl">
                      {INSTITUTION_DETAILS.about}
                    </p>
                    <button type="button"
                      aria-label="View SIMS clinical training photograph"
                      onClick={() => handleOpenLightbox([
                        { src: '/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png', caption: 'Hands-On Physiotherapy Clinical Training at SIMS' },
                        { src: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg', caption: 'B.R. Prasad Block — SIMS College of Physiotherapy Campus, Guntur' },
                      ], 0)}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#C9A452]/60 bg-[#0D3520] text-left">
                      <SafeImage src="/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png"
                        alt="Hands-on physiotherapy clinical training at SIMS"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <span className="absolute bottom-3 right-3 rounded-full bg-[#0F3D24]/90 p-2.5 text-[#E8D49E]">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 3: WHY CHOOSE SIMS — BEFORE THE FOUNDER'S MESSAGE */}
        <WhyChooseCarousel />

        {/* SECTION 4: FOUNDER'S MESSAGE (DARK ESPRESSO PANEL) */}
        <section className="py-20 sm:py-28 bg-gradient-to-br from-[#3D281C] via-[#492F20] to-[#291A12] text-[#FAF8F3] border-y border-[#C9A452]/25 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 w-[440px] h-[440px] rounded-full opacity-15 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #C9A452 0%, transparent 70%)',
            }}
          />

          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <Reveal className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="p-2 rounded-2xl border border-[#C9A452]/45 bg-[#362317] shadow-2xl">
                  <div className="w-56 sm:w-64 aspect-[3/4] rounded-xl overflow-hidden border border-[#C9A452]/25 bg-[#120B07]">
                    <SafeImage
                      src={FOUNDER_DATA.portrait}
                      alt={FOUNDER_DATA.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="mt-5">
                  <h3 className="font-serif text-2xl font-semibold text-[#E8D49E]">
                    {FOUNDER_DATA.name}
                  </h3>
                  <p className="text-xs font-medium text-[#FAF8F3]/75 mt-1">
                    {FOUNDER_DATA.role}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={100} className="lg:col-span-8 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-white p-0.5 border border-[#C9A452]/60 shrink-0">
                    <SafeImage
                      src={SIMS_CREST_LOGO}
                      alt="SIMS Crest"
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D49E]">
                    Founder’s Message & Guiding Philosophy
                  </p>
                </div>

                <blockquote className="py-5 border-y border-[#C9A452]/25">
                  <p className="font-serif text-2xl sm:text-3xl lg:text-4xl italic font-medium text-[#FAF8F3] leading-snug">
                    “{FOUNDER_DATA.quote}”
                  </p>
                </blockquote>

                <div className="space-y-4">
                  {FOUNDER_DATA.story.map((p) => (
                    <p
                      key={p.slice(0, 30)}
                      className="text-base text-[#FAF8F3]/85 leading-relaxed max-w-3xl"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <InstitutionDetails onNavigate={handleNavigate} />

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
    <div id="top" className="min-h-screen bg-[#FAF8F3] text-[#14251C] flex flex-col">
      <ScrollProgressBar />
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      <main className="flex-1">{renderPageContent()}</main>

      <SiteFooter />

      {/* PERSISTENT ADMISSIONS ENQUIRY BUTTON */}
      <button
        type="button"
        onClick={() => handleOpenEnquiry()}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 px-4 sm:px-5 h-11 rounded-full bg-[#0F3D24] text-[#FAF8F3] text-xs sm:text-sm font-semibold shadow-xl border border-[#C9A452]/65 hover:bg-[#0D3520] hover:scale-[1.03] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap"
      >
        <GraduationCap className="w-4 h-4 text-[#E8D49E] shrink-0" />
        <span>Admissions Enquiry</span>
      </button>

      {/* MODALS */}
      <AdmissionsModal
        isOpen={enquiryOpen}
        defaultProgram={enquiryProgram}
        onClose={() => setEnquiryOpen(false)}
      />

      <LightboxModal
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
