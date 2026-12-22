import React, { useState } from 'react';
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { CONTACT_INFO, PageId, SIMS_CREST_LOGO } from '../data/simsData';
import { motion } from 'framer-motion';
import { MagneticButton, SafeImage } from './MotionPrimitives';
import { useCms } from '../lib/cmsContext.tsx';
import { sanitizeSafeUrl } from '../lib/cmsTypes.ts';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenEnquiry: () => void;
}

interface NavGroup {
  label: string;
  target: PageId;
  matchPages: PageId[];
  subItems?: { label: string; page: PageId; description: string; degree?: 'bpt' | 'mpt'; section?: string }[];
}

const NAV_GROUPS: NavGroup[] = [
  { label: 'Home', target: 'home', matchPages: ['home'] },
  {
    label: 'About Us', target: 'about', matchPages: ['about', 'mous'],
    subItems: [
      { label: 'About the College', page: 'about', description: 'Our legacy, vision and mission' },
      { label: 'MoUs', page: 'mous', description: 'Institutional collaborations and quality standards' },
    ],
  },
  {
    label: 'Academics', target: 'programs', matchPages: ['programs', 'results', 'research'],
    subItems: [
      { label: 'BPT', page: 'programs', degree: 'bpt', description: 'Bachelor of Physiotherapy' },
      { label: 'MPT', page: 'programs', degree: 'mpt', description: 'Master of Physiotherapy' },
      { label: 'Results', page: 'results', description: 'Academic results and NIRF records' },
      { label: 'Research', page: 'research', description: 'Research, workshops and CPD' },
    ],
  },
  { label: 'Admissions', target: 'admissions', matchPages: ['admissions'] },
  {
    label: 'Infrastructure', target: 'infrastructure', matchPages: ['infrastructure'],
    subItems: [
      { label: 'Laboratories', page: 'infrastructure', section: 'laboratories', description: 'Clinical and academic laboratories' },
      { label: 'Classrooms', page: 'infrastructure', section: 'classrooms', description: 'Academic learning spaces' },
      { label: 'Clinical Facilities', page: 'infrastructure', section: 'clinical-facilities', description: 'Clinical training and patient care' },
      { label: 'Equipment', page: 'infrastructure', section: 'equipment', description: 'Physiotherapy equipment and modalities' },
    ],
  },
  {
    label: 'Student Corner', target: 'news', matchPages: ['news', 'placements', 'outreach'],
    subItems: [
      { label: 'Events & News', page: 'news', description: 'Campus events and celebrations' },
      { label: 'Placements', page: 'placements', description: 'Career support and graduate placements' },
    ],
  },
  { label: 'Contact Us', target: 'contact', matchPages: ['contact'] },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenEnquiry,
}) => {
  const { settings } = useCms();
  const [hovered, hover] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const brandName = settings?.headerNavJson?.brandName || 'SIMS College of Physiotherapy';
  const logoUrl = sanitizeSafeUrl(settings?.logoUrl, SIMS_CREST_LOGO);
  const phones = settings?.footerJson?.phones?.length ? settings.footerJson.phones : CONTACT_INFO.phones;
  const emails = settings?.footerJson?.emails?.length ? settings.footerJson.emails : CONTACT_INFO.emails;
  const navigationGroups: NavGroup[] = settings?.headerNavJson?.items?.length
    ? settings.headerNavJson.items.map((item) => {
        const pageFor = (url: string): PageId => {
          const path = url.replace(/^#?\/?/, '').toLowerCase();
          if (path.startsWith('programs/')) return 'programs';
          if (path.startsWith('infrastructure/')) return 'infrastructure';
          const page = path.split('/')[0] || 'home';
          return (['home', 'about', 'mous', 'programs', 'admissions', 'results', 'research', 'infrastructure', 'news', 'placements', 'outreach', 'alumni', 'contact'].includes(page) ? page : 'home') as PageId;
        };
        const children = item.children?.map((child) => ({
          label: child.label,
          page: pageFor(child.url),
          degree: /\/programs\/(bpt|mpt)/i.exec(child.url)?.[1]?.toLowerCase() as 'bpt' | 'mpt' | undefined,
          section: /\/infrastructure\/([^/?#]+)/i.exec(child.url)?.[1] ??
            (pageFor(child.url) === 'infrastructure' ? ({
              laboratories: 'laboratories', classrooms: 'classrooms',
              'clinical facilities': 'clinical-facilities', equipment: 'equipment',
            } as Record<string, string>)[child.label.toLowerCase()] : undefined),
          description: child.description || '',
        }));
        const pages = [pageFor(item.url), ...(children?.map((child) => child.page) ?? [])];
        return {
          label: item.label,
          target: pageFor(item.url),
          matchPages: [...new Set(pages)],
          subItems: children?.length ? children : undefined,
        };
      })
    : NAV_GROUPS;

  const handleSelectPage = (page: PageId) => {
    setOpenDropdown(null);
    hover(null);
    setMobileOpen(false);
    onNavigate(page);
  };

  const handleDegree = (degree: 'bpt' | 'mpt') => {
    handleSelectPage('programs');
    window.history.replaceState(null, '', `#/programs/${degree}`);
    window.requestAnimationFrame(() => {
      const heading = document.getElementById(`curriculum-${degree}`);
      heading?.focus({ preventScroll: true });
      heading?.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  };

  const handleSection = (section: string) => {
    handleSelectPage('infrastructure');
    window.location.hash = `/infrastructure/${section}`;
  };

  return (
    <>
      <div className="bg-[#082415] text-[#FAF8F3] border-b border-[#E6C87E]/30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 min-h-9 py-1.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Phone className="w-3.5 h-3.5 text-[#F0DC9E]" />
            {phones.map((phone) => <a key={phone} href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="hover:text-[#F4E1AC] transition-colors">{phone}</a>)}
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Mail className="w-3.5 h-3.5 text-[#F0DC9E]" />
            {emails.map((email) => <a key={email} href={`mailto:${email}`} className="hover:text-[#F4E1AC] transition-colors">{email}</a>)}
          </div>
        </div>
      </div>

    <header
      onKeyDown={e => { if (e.key === "Escape") { setOpenDropdown(null); setMobileOpen(false); } }}
      className="site-header sticky top-0 z-[45] w-full bg-[#FAF8F0] shadow-[0_8px_28px_-18px_rgba(8,36,21,0.18)]"
    >
      <div className="nav-bar max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-3 xl:gap-8">
        {/* Brand crest and wordmark */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="site-brand inline-flex min-w-0 items-center cursor-pointer text-left"
        >
          <span className="site-brand__crest flex items-center justify-center shrink-0">
            <SafeImage
              src={logoUrl}
              alt="SIMS Group of Institutions Crest"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="site-brand__divider" aria-hidden="true" />
          <span className="site-brand__name">
            {brandName === 'SIMS College of Physiotherapy' ? (
              <><span className="site-brand__title">SIMS</span><span className="site-brand__subtitle"><span>COLLEGE OF PHYSIOTHERAPY</span></span></>
            ) : <span className="site-brand__title">{brandName}</span>}
          </span>
        </button>

        {/* Primary navigation */}
        <nav onMouseLeave={() => hover(null)} aria-label="Primary" className="hidden xl:flex items-center gap-5 2xl:gap-7">
          {navigationGroups.map((group) => {
            const isActive = group.matchPages.includes(activePage);
            const hasSub = Boolean(group.subItems && group.subItems.length > 0);
            const isOpen = openDropdown === group.label;

            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => { hover(group.label); setOpenDropdown(hasSub ? group.label : null); }}
                onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenDropdown(null); }}
                onMouseLeave={e => { if (!e.currentTarget.contains(document.activeElement)) setOpenDropdown(null); }}
              >
                {(hovered ? hovered === group.label : isActive) && <motion.span layoutId="nav-line" className="absolute bottom-0 inset-x-0 h-0.5 bg-[#D2AC58]" />}
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleSelectPage(group.target)}
                    className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'text-[#0F3D24] font-semibold'
                        : 'text-[#324038] hover:text-[#0F3D24]'
                    }`}
                  >
                    {group.label}
                  </button>
                  {hasSub && (
                    <button
                      type="button"
                      aria-label={`Toggle ${group.label} submenu`}
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : group.label)
                      }
                      className="p-0.5 text-[#324038] hover:text-[#0F3D24] cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {hasSub && isOpen && (
                  <div className={`absolute ${group.label === 'Student Corner' ? 'right-0' : 'left-0'} top-full pt-2 w-72 z-50`}>
                    <div className="sims-dropdown-enter rounded-xl bg-[#FCF9F2] border border-[#D8C7A0] shadow-[0_24px_48px_-16px_rgba(8,36,21,0.22)] p-2 space-y-1">
                      {group.subItems!.map((sub) => {
                        const subActive = activePage === sub.page && (!sub.degree || window.location.hash === `#/programs/${sub.degree}`) && (!sub.section || (window.location.hash ? window.location.hash === `#/infrastructure/${sub.section}` : window.location.pathname === `/infrastructure/${sub.section}`));
                        return (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={() => sub.degree ? handleDegree(sub.degree) : sub.section ? handleSection(sub.section) : handleSelectPage(sub.page)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-lg transition-colors cursor-pointer ${
                              subActive
                                ? 'bg-[#0F3D24] text-[#FAF8F3]'
                                : 'hover:bg-[#EFE8D8]/70 text-[#14251C]'
                            }`}
                          >
                            <div className="text-xs font-semibold">{sub.label}</div>
                            <div
                              className={`text-[11px] mt-0.5 leading-snug ${
                                subActive ? 'text-[#F0DC9E]' : 'text-[#36453C]'
                              }`}
                            >
                              {sub.description}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton
            type="button"
            onClick={onOpenEnquiry}
            className="relative hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg gold-foil-btn text-xs font-bold tracking-wide active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {settings?.headerNavJson?.ctaLabel || 'Apply Now'}
          </MagneticButton>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#D8C7A0] text-[#0F3D24] hover:bg-[#EFE8D8] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation follows the same groups and destinations. */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E9DEC7] bg-[#FCF9F2] px-4 py-4 max-h-[80vh] overflow-y-auto space-y-1">
          {navigationGroups.map((group) => group.subItems ? (
            <details key={group.label} className="rounded-lg text-[#324038]" open={group.matchPages.includes(activePage) || undefined}>
              <summary className="px-3.5 py-2.5 cursor-pointer font-medium">{group.label}</summary>
              <div className="pl-4 space-y-1">
                {group.target === 'infrastructure' && <button type="button" onClick={() => handleSelectPage('infrastructure')}
                  className="w-full text-left px-3.5 py-2 rounded-lg text-[#0F3D24] hover:bg-[#EFE8D8]">Infrastructure Overview</button>}
                {group.subItems.map(sub => (
                  <button key={sub.label} type="button"
                    onClick={() => sub.degree ? handleDegree(sub.degree) : sub.section ? handleSection(sub.section) : handleSelectPage(sub.page)}
                    className="w-full text-left px-3.5 py-2 rounded-lg text-[#0F3D24] hover:bg-[#EFE8D8]">
                    {sub.label}
                  </button>
                ))}
              </div>
            </details>
          ) : (
            <button key={group.label} type="button" onClick={() => handleSelectPage(group.target)}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg ${group.matchPages.includes(activePage) ? 'bg-[#0F3D24] text-[#FAF8F3]' : 'text-[#324038] hover:bg-[#EFE8D8]'}`}>
              {group.label}
            </button>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="w-full py-3 px-4 rounded-lg emerald-panel-mesh text-[#F4E1AC] text-sm font-semibold text-center cursor-pointer border border-[#E6C87E]/45"
            >
              Admissions Enquiry
            </button>
          </div>
        </div>
      )}
    </header>
    </>
  );
};
