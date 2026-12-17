import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Maximize2,
} from 'lucide-react';
import {
  ABOUT_TABS,
  ALL_PAGES,
  FOUNDER_DATA,
  HERO_SLIDES,
  KEY_METRICS,
  PageId,
  SIMS_CREST_LOGO,
} from './data/simsData';
import {
  CountUp,
  LightboxImage,
  LightboxModal,
  Reveal,
  SafeImage,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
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
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeAboutTab, setActiveAboutTab] = useState(ABOUT_TABS[0].id);

  // Admissions enquiry modal state
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryProgram, setEnquiryProgram] = useState(
    'BPT — Bachelor of Physiotherapy (4½ Years)'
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

  // Auto-advance hero slides smoothly on Home
  useEffect(() => {
    if (activePage !== 'home') return;
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [activePage]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentSlide = HERO_SLIDES[heroIndex];
  const currentAbout =
    ABOUT_TABS.find((t) => t.id === activeAboutTab) || ABOUT_TABS[0];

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
        {/* SECTION 1: CINEMATIC HERO & INSTITUTIONAL PROOF STRIP */}
        <section className="relative bg-gradient-to-br from-[#0F3D24] via-[#0D3520] to-[#082415] text-[#FAF8F3] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full opacity-20 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #C9A452 0%, transparent 70%)',
            }}
          />

          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Narrative Column */}
              <div className="relative lg:col-span-6 flex flex-col justify-between space-y-8 rounded-2xl border border-[#C9A452]/35 bg-gradient-to-br from-[#261A12] via-[#1F140E] to-[#160E09] p-6 sm:p-8 lg:p-9 shadow-xl">
                <div className="space-y-5">
                  <div className="flex items-center gap-3.5">
                    <span className="w-12 h-12 rounded-xl bg-white p-1 border border-[#C9A452]/60 shadow-md shrink-0 animate-float-gentle">
                      <SafeImage
                        src={SIMS_CREST_LOGO}
                        alt="SIMS Group of Institutions Crest"
                        className="w-full h-full object-contain"
                      />
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D49E] leading-snug">
                      {currentSlide.kicker}
                    </p>
                  </div>

                  <h1
                    key={currentSlide.id}
                    className="hero-word-enter font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#FAF8F3] leading-[1.08] tracking-tight max-w-2xl"
                  >
                    {currentSlide.title}
                  </h1>

                  <p
                    key={`${currentSlide.id}-sub`}
                    className="hero-word-enter text-base sm:text-lg text-[#FAF8F3]/85 leading-relaxed max-w-xl"
                  >
                    {currentSlide.subtitle}
                  </p>
                </div>

                <div className="space-y-6 pt-2">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleOpenEnquiry()}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#C9A452] text-[#261A12] text-sm font-semibold hover:bg-[#E8D49E] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shadow-md"
                    >
                      Admissions Enquiry
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavigate(currentSlide.ctaPage)}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#C9A452]/45 text-[#E8D49E] text-sm font-medium hover:bg-[#C9A452]/12 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {currentSlide.ctaLabel}
                    </button>
                  </div>

                  {/* Hero Slide Controls */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#C9A452]/20">
                    <div className="flex items-center gap-2">
                      {HERO_SLIDES.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          aria-label={`Show slide ${idx + 1}: ${s.title}`}
                          onClick={() => setHeroIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === heroIndex
                              ? 'w-8 bg-[#C9A452]'
                              : 'w-2.5 bg-[#FAF8F3]/30 hover:bg-[#E8D49E]/70'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous hero slide"
                        onClick={() =>
                          setHeroIndex(
                            (heroIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                          )
                        }
                        className="w-9 h-9 rounded-full border border-[#C9A452]/35 text-[#FAF8F3] flex items-center justify-center hover:bg-[#C9A452] hover:text-[#0F3D24] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next hero slide"
                        onClick={() =>
                          setHeroIndex((heroIndex + 1) % HERO_SLIDES.length)
                        }
                        className="w-9 h-9 rounded-full border border-[#C9A452]/35 text-[#FAF8F3] flex items-center justify-center hover:bg-[#C9A452] hover:text-[#0F3D24] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Focal Visual Column */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[320px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-[#C9A452]/35 bg-[#071D11] shadow-2xl">
                  <SafeImage
                    key={currentSlide.image}
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    className="w-full h-full object-cover animate-ken-burns"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081F12]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#E8D49E]">
                        Mangaldas Nagar · Guntur, Andhra Pradesh
                      </p>
                      <p className="font-serif text-xl sm:text-2xl font-medium text-[#FAF8F3]">
                        B.R. Prasad Academic & Clinical Block
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#E8D49E] tabular-nums shrink-0">
                      0{heroIndex + 1} / 0{HERO_SLIDES.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Proof Strip */}
          <div className="border-t border-[#C9A452]/30 bg-gradient-to-r from-[#261A12] via-[#1F140E] to-[#261A12]">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-7">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {KEY_METRICS.map((m) => (
                  <div key={m.label} className="space-y-1">
                    <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#E8D49E] tabular-nums">
                      <CountUp target={m.value} suffix={m.suffix} isYear={m.isYear} />
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#FAF8F3]">
                      {m.label}
                    </div>
                    <div className="text-xs text-[#FAF8F3]/70">{m.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ABOUT SIMS, VISION & MISSION */}
        <section id="about" className="py-20 sm:py-28 bg-[#FAF8F3]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Interactive Photo Stack */}
              <Reveal className="lg:col-span-5">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() =>
                      handleOpenLightbox(
                        [
                          {
                            src: '/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png',
                            caption: 'Hands-On Spinal & Orthopaedic Manual Therapy Training at SIMS',
                          },
                          {
                            src: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg',
                            caption: 'B.R. Prasad Block — SIMS College of Physiotherapy Campus, Guntur',
                          },
                        ],
                        0
                      )
                    }
                    className="group relative w-full rounded-2xl overflow-hidden border border-[#0F3D24]/15 bg-[#0D3520] text-left cursor-pointer aspect-[4/3]"
                  >
                    <SafeImage
                      src="/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png"
                      alt="Hands-on physiotherapy clinical training at SIMS"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D3520]/80 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF8F3]/90 text-[#0F3D24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-xs font-medium text-[#E8D49E]">
                        Clinical Excellence Since 1996
                      </p>
                      <p className="font-serif text-xl font-semibold text-[#FAF8F3]">
                        Supervised Patient-Centred Training
                      </p>
                    </div>
                  </button>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white border border-[#0F3D24]/12">
                      <p className="text-xs font-semibold text-[#9A7A2F]">Motto</p>
                      <p className="font-serif text-xl font-semibold text-[#0F3D24] mt-1">
                        “Think Global and Act Local”
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white border border-[#0F3D24]/12">
                      <p className="text-xs font-semibold text-[#9A7A2F]">Legacy</p>
                      <p className="font-serif text-xl font-semibold text-[#0F3D24] mt-1 tabular-nums">
                        1978 Group · 1996 Physio
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Interactive Editorial Narrative Tabs */}
              <Reveal delay={100} className="lg:col-span-7 space-y-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F3D24]/70 mb-2">
                    Institutional Heritage & Purpose
                  </p>
                  <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F3D24] leading-tight">
                    About SIMS College of Physiotherapy
                  </h2>
                </div>

                {/* Tab Selector */}
                <div className="flex flex-wrap gap-2 border-b border-[#0F3D24]/12 pb-3">
                  {ABOUT_TABS.map((tab) => {
                    const active = tab.id === activeAboutTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveAboutTab(tab.id)}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#0F3D24] text-[#FAF8F3]'
                            : 'bg-[#F1EDE3] text-[#14251C]/80 hover:bg-[#E5DFCF]'
                        }`}
                      >
                        <span className="tabular-nums opacity-75 mr-1.5">{tab.index}.</span>
                        {tab.title}
                      </button>
                    );
                  })}
                </div>

                <div key={currentAbout.id} className="space-y-4 min-h-[210px]">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3D24]">
                    {currentAbout.heading}
                  </h3>
                  {currentAbout.paragraphs.map((para) => (
                    <p
                      key={para.slice(0, 32)}
                      className="text-base text-[#14251C]/85 leading-relaxed max-w-prose"
                    >
                      {para}
                    </p>
                  ))}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleNavigate('about')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-xs font-semibold hover:bg-[#0D3520] transition-colors cursor-pointer"
                    >
                      More About Us & Quality Policy
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SECTION 3: FOUNDER'S MESSAGE (DARK ESPRESSO PANEL) */}
        <section className="py-20 sm:py-28 bg-gradient-to-br from-[#261A12] via-[#1F140E] to-[#160E09] text-[#FAF8F3] border-y border-[#C9A452]/25 relative overflow-hidden">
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
                <div className="p-2 rounded-2xl border border-[#C9A452]/45 bg-[#1A110B] shadow-2xl">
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

      <SiteFooter onNavigate={handleNavigate} />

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
