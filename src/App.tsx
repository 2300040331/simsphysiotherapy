import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { ALL_PAGES, PageId } from './data/simsData.ts';
import { CmsProvider, useCms } from './lib/cmsContext.tsx';
import { AdminAuthProvider } from './lib/adminAuth.tsx';
import {
  LightboxImage,
  LightboxModal,
  MagneticButton,
  ScrollProgressBar,
} from './components/MotionPrimitives.tsx';
import { HighlightsTicker } from './components/HighlightsTicker.tsx';
import { Navbar } from './components/Navbar.tsx';
import { AboutShowcase, clinicalGallery } from './components/AboutShowcase.tsx';
import { FounderMessage } from './components/FounderMessage.tsx';
import { HomeHero } from './components/HomeHero.tsx';
import { WhyChooseCarousel } from './components/WhyChooseCarousel.tsx';
import { CareerTimeline } from './components/CareerTimeline.tsx';
import { AdmissionsModal } from './components/AdmissionsModal.tsx';
import { ProgramsAndLabs } from './components/ProgramsAndLabs.tsx';
import { CommunityAndFooter, SiteFooter } from './components/CommunityAndFooter.tsx';
import {
  AboutPage,
  AdmissionsPage,
  InfrastructurePage,
  MousPage,
  ProgramsPage,
  ResultsPage,
} from './components/AboutAndAcademicsPages.tsx';
import {
  AlumniPage,
  ContactPage,
  NewsPage,
  OutreachPage,
  PlacementsPage,
  ResearchPage,
} from './components/CampusAndOutreachPages.tsx';
import { SectionRenderer } from './components/cms/SectionRenderer.tsx';
import { AdminApp } from './components/admin/AdminApp.tsx';
import { InfrastructureGalleryPage } from './components/InfrastructureGalleryPage';
import { isInfrastructureSection } from './data/infrastructureGallery';

const VALID_PAGES = new Set<string>(ALL_PAGES.map((p) => p.id));

function readRouteFromLocation(): { isAdmin: boolean; slug: string } {
  if (typeof window === 'undefined') return { isAdmin: false, slug: '/' };
  const pathname = window.location.pathname.toLowerCase();
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return { isAdmin: true, slug: '/admin' };
  }
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (window.location.hash.startsWith('#/') && !rawHash) return { isAdmin: false, slug: '/' };
  if (!rawHash && /^\/infrastructure\/(laboratories|classrooms|clinical-facilities|equipment)\/?$/.test(pathname)) {
    return { isAdmin: false, slug: pathname.replace(/\/$/, '') };
  }
  if (rawHash === 'admin' || rawHash.startsWith('admin/')) {
    return { isAdmin: true, slug: '/admin' };
  }
  if (rawHash === 'programs/bpt' || rawHash === 'programs/mpt') {
    return { isAdmin: false, slug: '/programs' };
  }
  if (rawHash) {
    return { isAdmin: false, slug: `/${rawHash}` };
  }
  if (pathname !== '/' && pathname !== '/index.html') {
    return { isAdmin: false, slug: pathname };
  }
  return { isAdmin: false, slug: '/' };
}

function PublicWebsiteShell() {
  const { settings, getPageBySlug, getSectionsForPage, isPreview } = useCms();

  const [route, setRoute] = useState<{ isAdmin: boolean; slug: string }>(() =>
    readRouteFromLocation()
  );

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryProgram, setEnquiryProgram] = useState(
    'BPT — Bachelor of Physiotherapy (5 Years)'
  );
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => {
      setRoute(readRouteFromLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const navigateSlug = (nextSlug: string) => {
    const normalized =
      nextSlug === '' || nextSlug === 'home' || nextSlug === '/'
        ? '/'
        : nextSlug.startsWith('/')
          ? nextSlug
          : `/${nextSlug}`;
    const isAdmin = normalized === '/admin' || normalized.startsWith('/admin/');
    setRoute({ isAdmin, slug: normalized });
    const nextHash = normalized === '/' ? '#/' : `#${normalized}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigate = (page: PageId) => {
    navigateSlug(page === 'home' ? '/' : `/${page}`);
  };

  const handleOpenEnquiry = (programLabel?: string) => {
    if (programLabel) setEnquiryProgram(programLabel);
    setEnquiryOpen(true);
  };

  const handleOpenLightbox = (images: LightboxImage[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
  };

  // Sync dynamic SEO meta tags from CMS
  const cmsPage = !route.isAdmin ? getPageBySlug(route.slug) : undefined;
  useEffect(() => {
    if (route.isAdmin) {
      document.title = 'SIMS Headless CMS Admin | SIMS College of Physiotherapy';
      return;
    }
    const title =
      cmsPage?.metaTitle ||
      settings?.seoJson?.defaultMetaTitle ||
      'SIMS College of Physiotherapy | Guntur, Andhra Pradesh';
    document.title = title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute(
        'content',
        cmsPage?.metaDescription ||
          settings?.seoJson?.defaultMetaDescription ||
          'Established in 1996 as the first physiotherapy college in Andhra Pradesh.'
      );
    }
  }, [cmsPage, route.isAdmin, settings]);

  if (route.isAdmin) {
    return <AdminApp onExitToSite={() => navigateSlug('/')} />;
  }

  const infrastructureSection = route.slug.match(/^\/infrastructure\/([^/]+)\/?$/)?.[1];
  const pageIdCandidate = infrastructureSection && isInfrastructureSection(infrastructureSection)
    ? 'infrastructure' : route.slug.replace(/^\/+/, '');
  const activePage: PageId = VALID_PAGES.has(pageIdCandidate)
    ? (pageIdCandidate as PageId)
    : 'home';

  const cmsSections = cmsPage ? getSectionsForPage(cmsPage.id) : [];

  const renderLegacySubpage = (id: PageId) => {
    const props = {
      onNavigate: handleNavigate,
      onOpenEnquiry: handleOpenEnquiry,
      onOpenLightbox: handleOpenLightbox,
    };
    switch (id) {
      case 'about': return <AboutPage {...props} />;
      case 'programs': return <ProgramsPage {...props} />;
      case 'infrastructure': return <InfrastructurePage {...props} />;
      case 'admissions': return <AdmissionsPage {...props} />;
      case 'results': return <ResultsPage {...props} />;
      case 'placements': return <PlacementsPage {...props} />;
      case 'mous': return <MousPage {...props} />;
      case 'research': return <ResearchPage {...props} />;
      case 'news': return <NewsPage {...props} />;
      case 'outreach': return <OutreachPage {...props} />;
      case 'alumni': return <AlumniPage {...props} />;
      case 'contact': return <ContactPage {...props} />;
      default: return null;
    }
  };

  const renderHomeSection = (sectionType: string, content?: Record<string, unknown>, key?: string | number) => {
    switch (sectionType) {
      case 'hero_carousel':
        return (
          <HomeHero
            key={key}
            cmsContent={content}
            onNavigate={handleNavigate}
            onEnquire={() => handleOpenEnquiry()}
          />
        );
      case 'about_showcase':
        return <AboutShowcase key={key} onOpen={() => handleOpenLightbox(clinicalGallery, 0)} />;
      case 'why_choose_carousel':
        return <WhyChooseCarousel key={key} />;
      case 'founder_message':
        return <FounderMessage key={key} />;
      case 'career_timeline':
        return <CareerTimeline key={key} />;
      case 'programs_and_labs':
        return (
          <ProgramsAndLabs
            key={key}
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
            onOpenLightbox={handleOpenLightbox}
          />
        );
      case 'community_and_footer':
        return (
          <CommunityAndFooter
            key={key}
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
            onOpenLightbox={handleOpenLightbox}
          />
        );
      default:
        return null;
    }
  };

  const renderPageContent = () => {
    if (infrastructureSection && isInfrastructureSection(infrastructureSection)) {
      return <InfrastructureGalleryPage section={infrastructureSection} />;
    }
    // Brand-new custom CMS page (not one of the original static page IDs)
    if (route.slug !== '/' && !VALID_PAGES.has(pageIdCandidate)) {
      if (cmsPage && cmsSections.length > 0) {
        return cmsSections.map((sec) => (
          <SectionRenderer
            key={sec.id}
            section={sec}
            onNavigateUrl={(url) => navigateSlug(url)}
            onOpenEnquiry={() => handleOpenEnquiry()}
            onOpenLightbox={(imgs, idx) => handleOpenLightbox(imgs, idx)}
          />
        ));
      }
      return (
        <section className="max-w-[920px] mx-auto px-6 py-24 text-center space-y-4">
          <h1 className="font-serif text-4xl font-semibold text-[#0F3D24]">Page Not Found</h1>
          <p className="text-sm text-[#52645A]">
            The page “{route.slug}” could not be found or is currently saved as a Draft.
          </p>
          <button
            type="button"
            onClick={() => navigateSlug('/')}
            className="px-5 py-2.5 rounded-lg gold-foil-btn text-sm font-semibold cursor-pointer"
          >
            Return to Home
          </button>
        </section>
      );
    }

    // Home page: driven by CMS section ordering, visibility, and content!
    if (route.slug === '/') {
      if (cmsSections.length > 0) {
        return cmsSections.map((sec) => {
          const native = renderHomeSection(sec.sectionType, sec.contentJson, sec.id);
          if (native) return native;
          return (
            <SectionRenderer
              key={sec.id}
              section={sec}
              onNavigateUrl={(url) => navigateSlug(url)}
              onOpenEnquiry={() => handleOpenEnquiry()}
              onOpenLightbox={(imgs, idx) => handleOpenLightbox(imgs, idx)}
            />
          );
        });
      }
      return (
        <>
          <HomeHero onNavigate={handleNavigate} onEnquire={() => handleOpenEnquiry()} />
          <AboutShowcase onOpen={() => handleOpenLightbox(clinicalGallery, 0)} />
          <WhyChooseCarousel />
          <FounderMessage />
          <CareerTimeline />
          <ProgramsAndLabs
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
            onOpenLightbox={handleOpenLightbox}
          />
          <CommunityAndFooter
            onNavigate={handleNavigate}
            onOpenEnquiry={handleOpenEnquiry}
            onOpenLightbox={handleOpenLightbox}
          />
        </>
      );
    }

    // Existing subpages: preserve full rich component + render any added/custom CMS sections below/around it!
    if (cmsSections.length > 0) {
      return cmsSections.map((sec) => {
        if (sec.sectionType === 'native_page_content') {
          return <React.Fragment key={sec.id}>{renderLegacySubpage(activePage)}</React.Fragment>;
        }
        return (
          <SectionRenderer
            key={sec.id}
            section={sec}
            onNavigateUrl={(url) => navigateSlug(url)}
            onOpenEnquiry={() => handleOpenEnquiry()}
            onOpenLightbox={(imgs, idx) => handleOpenLightbox(imgs, idx)}
          />
        );
      });
    }
    return renderLegacySubpage(activePage);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F3] text-[#14251C] flex flex-col">
      {isPreview && (
        <div className="bg-[#082415] text-[#F0DC9E] text-center text-xs font-semibold py-1.5 px-4 border-b border-[#D2AC58]/40">
          Preview Mode — Showing saved draft sections before publishing live
        </div>
      )}
      <ScrollProgressBar />
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />
      {route.slug !== '/' && <HighlightsTicker />}
      <main key={route.slug} className="flex-1">
        {renderPageContent()}
      </main>
      <SiteFooter
        onNavigate={handleNavigate}
        onOpenAdmin={() => navigateSlug('/admin')}
      />
      <MagneticButton
        type="button"
        onClick={() => handleOpenEnquiry()}
        className="enquiry fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 px-4 sm:px-5 h-11 rounded-full emerald-panel-mesh text-[#FCF9F2] text-xs sm:text-sm font-semibold shadow-xl border border-[#E6C87E]/65 hover:scale-[1.03] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap"
      >
        <GraduationCap className="w-4 h-4 text-[#F0DC9E] shrink-0" />
        <span>Admissions Enquiry</span>
      </MagneticButton>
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
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CmsProvider>
        <AdminAuthProvider>
          <PublicWebsiteShell />
        </AdminAuthProvider>
      </CmsProvider>
    </MotionConfig>
  );
}
