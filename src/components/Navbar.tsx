import React, { useState } from 'react';
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { ALL_PAGES, CONTACT_INFO, PageId, SIMS_CREST_LOGO } from '../data/simsData';
import { motion } from 'framer-motion';
import { MagneticButton, SafeImage } from './MotionPrimitives';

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
  const [hovered, hover] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleSelectPage = (page: PageId) => {
    setOpenDropdown(null);
    hover(null);
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <div className="bg-[#1A4331] text-[#FAF9F5] border-b border-[#C5A85C]/40">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 min-h-9 py-1.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Phone className="w-3.5 h-3.5 text-[#E8D49E]" />
            {CONTACT_INFO.phones.map((phone) => <a key={phone} href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="hover:text-[#E8D49E]">{phone}</a>)}
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Mail className="w-3.5 h-3.5 text-[#E8D49E]" />
            {CONTACT_INFO.emails.map((email) => <a key={email} href={`mailto:${email}`} className="hover:text-[#E8D49E]">{email}</a>)}
          </div>
        </div>
      </div>

    <header
      onKeyDown={e => { if (e.key === "Escape") { setOpenDropdown(null); setMobileOpen(false); } }}
      className="sticky top-0 z-[45] w-full rounded-none bg-ivory"
    >
      <div className="nav-bar max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 xl:gap-8">
        {/* Zone 1: Single-line Brand Wordmark + Attached Crest Logo */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="inline-flex min-w-0 items-center gap-2 sm:gap-3 group cursor-pointer text-left"
        >
          <span className="w-10 h-10 rounded-lg bg-white border border-[#C5A85C]/50 p-0.5 flex items-center justify-center shadow-xs shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-105">
            <SafeImage
              src={SIMS_CREST_LOGO}
              alt="SIMS Group of Institutions Crest"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-serif text-lg leading-tight sm:text-[22px] font-semibold tracking-tight text-[#1A4331] xl:whitespace-nowrap">
              SIMS College of Physiotherapy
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
                {(hovered ? hovered === group.label : isActive) && <motion.span layoutId="nav-line" className="absolute bottom-0 inset-x-0 h-0.5 bg-[#C5A85C]" />}
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleSelectPage(group.target)}
                    className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#C5A85C] after:origin-left after:transition-transform after:duration-200 ${
                      isActive
                        ? 'text-[#1A4331] font-semibold after:scale-x-100'
                        : 'text-[#3D4440]/85 hover:text-[#1A4331] after:scale-x-0 hover:after:scale-x-100'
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
                      className="p-0.5 text-[#3D4440]/85 hover:text-[#1A4331] cursor-pointer"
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
                    <div className="rounded-xl bg-[#FAF9F5] border border-[#1A4331]/15 shadow-xl p-2 space-y-1">
                      {group.subItems!.map((sub) => {
                        const subActive = activePage === sub.page;
                        return (
                          <button
                            key={sub.page}
                            type="button"
                            onClick={() => handleSelectPage(sub.page)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-lg transition-colors cursor-pointer ${
                              subActive
                                ? 'bg-[#1A4331] text-[#FAF9F5]'
                                : 'hover:bg-[#1A4331]/6 text-[#3D4440]'
                            }`}
                          >
                            <div className="text-xs font-semibold">{sub.label}</div>
                            <div
                              className={`text-[11px] mt-0.5 leading-snug ${
                                subActive ? 'text-[#E8D49E]' : 'text-[#3D4440]'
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
            className="relative hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#C5A85C] text-[#1A4331] text-xs font-semibold tracking-wide hover:bg-[#E8D49E] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer border border-[#1A4331]/20 shadow-sm"
          >
            Apply Now
          </MagneticButton>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#1A4331]/15 text-[#1A4331] hover:bg-[#1A4331]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer — Complete 13-Page Synced Directory */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1A4331]/10 bg-[#FAF9F5] px-4 py-4 max-h-[80vh] overflow-y-auto space-y-1">
          {ALL_PAGES.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1A4331] text-[#FAF9F5]'
                    : 'text-[#3D4440] hover:bg-[#1A4331]/6 hover:text-[#1A4331]'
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
              className="w-full py-3 px-4 rounded-lg bg-[#1A4331] text-[#E8D49E] text-sm font-semibold text-center cursor-pointer border border-[#C5A85C]/45"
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
