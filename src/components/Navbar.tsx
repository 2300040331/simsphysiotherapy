import React, { useState } from 'react';
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { ALL_PAGES, CONTACT_INFO, PageId, SIMS_CREST_LOGO } from '../data/simsData';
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
  subItems?: { label: string; page: PageId; description: string }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'About',
    target: 'about',
    matchPages: ['about', 'mous', 'alumni'],
    subItems: [
      { label: 'About SIMS & Vision', page: 'about', description: 'Est. 1996, Mission, Why Physiotherapy & Quality Policy' },
      { label: "MoU's & Partnerships", page: 'mous', description: 'ISO 9001:2008, NOI Australia, UCHVAS & IIT Bombay' },
      { label: 'Alumni Network', page: 'alumni', description: 'Global graduates & alumni connect portal' },
    ],
  },
  {
    label: 'Programs',
    target: 'programs',
    matchPages: ['programs', 'admissions', 'results', 'research'],
    subItems: [
      { label: 'BPT & MPT Degrees', page: 'programs', description: '5-year Undergraduate & 2-year Postgraduate tracks' },
      { label: 'Admission Criteria', page: 'admissions', description: 'Dr. NTRUHS norms & interactive eligibility check' },
      { label: 'Results & NIRF', page: 'results', description: 'Academic distinction PDFs & NIRF disclosures' },
      { label: 'Research & CPD', page: 'research', description: '150-seat Conference Hall, CMEs & Workshops' },
    ],
  },
  {
    label: 'Infrastructure',
    target: 'infrastructure',
    matchPages: ['infrastructure', 'placements'],
    subItems: [
      { label: 'Clinical Labs & Library', page: 'infrastructure', description: 'OPD, Electrotherapy, Gait Lab, Anatomy & Library' },
      { label: 'Placements & Career', page: 'placements', description: 'Hospital recruiters, global MS & Career Assistance' },
    ],
  },
  {
    label: 'Campus',
    target: 'news',
    matchPages: ['news', 'outreach'],
    subItems: [
      { label: 'News & Events (83)', page: 'news', description: 'Full campus chronicles, workshops & celebrations' },
      { label: 'Community Outreach (21)', page: 'outreach', description: 'NSS camps, rural screenings & 2,500+ beneficiaries' },
    ],
  },
  {
    label: 'Contact',
    target: 'contact',
    matchPages: ['contact'],
  },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenEnquiry,
}) => {
  const { settings, pages } = useCms();
  const [hovered, hover] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const brandName = settings?.headerNavJson?.brandName || 'SIMS College of Physiotherapy';
  const logoUrl = sanitizeSafeUrl(settings?.logoUrl, SIMS_CREST_LOGO);
  const phones = settings?.footerJson?.phones?.length ? settings.footerJson.phones : CONTACT_INFO.phones;
  const emails = settings?.footerJson?.emails?.length ? settings.footerJson.emails : CONTACT_INFO.emails;
  const customNavPages = pages.filter((p) => p.isPublished && p.showInNavbar && !p.pageKey);

  const handleSelectPage = (page: PageId) => {
    setOpenDropdown(null);
    hover(null);
    setMobileOpen(false);
    onNavigate(page);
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
      className="sticky top-0 z-[45] w-full rounded-none bg-[#FCF9F2]/95 backdrop-blur-md border-b border-[#E9DEC7] shadow-[0_8px_28px_-18px_rgba(8,36,21,0.18)]"
    >
      <div className="nav-bar max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-3 xl:gap-8">
        {/* Zone 1: Single-line Brand Wordmark + Attached Crest Logo */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="site-brand inline-flex min-w-0 items-center gap-2 sm:gap-3 cursor-pointer text-left"
        >
          <span className="site-brand__crest w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center shrink-0">
            <SafeImage
              src={logoUrl}
              alt="SIMS Group of Institutions Crest"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="site-brand__name">
            {brandName === 'SIMS College of Physiotherapy' ? (
              <><span className="site-brand__title">SIMS</span><span className="site-brand__subtitle"><span>COLLEGE OF PHYSIOTHERAPY</span></span></>
            ) : <span className="site-brand__title">{brandName}</span>}
          </span>
        </button>

        {/* Zone 2: 5 Concise Single-Line Navigation Links with Accessible Sub-Page Menus */}
        <nav onMouseLeave={() => hover(null)} aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_GROUPS.map((group) => {
            const isActive = group.matchPages.includes(activePage);
            const hasSub = Boolean(group.subItems && group.subItems.length > 0);
            const isOpen = openDropdown === group.label;

            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => { hover(group.label); if (hasSub) setOpenDropdown(group.label); }}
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
                  <div className="absolute left-0 top-full pt-2 w-72 z-50">
                    <div className="sims-dropdown-enter rounded-xl bg-[#FCF9F2] border border-[#D8C7A0] shadow-[0_24px_48px_-16px_rgba(8,36,21,0.22)] p-2 space-y-1">
                      {group.subItems!.map((sub) => {
                        const subActive = activePage === sub.page;
                        return (
                          <button
                            key={sub.page}
                            type="button"
                            onClick={() => handleSelectPage(sub.page)}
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
          {customNavPages.map((cp) => (
            <button
              key={cp.id}
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                hover(null);
                setMobileOpen(false);
                window.location.hash = `#${cp.slug}`;
              }}
              className="relative py-1 text-sm font-medium text-[#324038] hover:text-[#0F3D24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {cp.title}
            </button>
          ))}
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
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#D8C7A0] text-[#0F3D24] hover:bg-[#EFE8D8] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer — Complete 13-Page Synced Directory */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E9DEC7] bg-[#FCF9F2] px-4 py-4 max-h-[80vh] overflow-y-auto space-y-1">
          {ALL_PAGES.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F3D24] text-[#FAF8F3]'
                    : 'text-[#324038] hover:bg-[#EFE8D8] hover:text-[#0F3D24]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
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
