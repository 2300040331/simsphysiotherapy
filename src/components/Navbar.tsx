import React, { useEffect, useState } from 'react';
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { ALL_PAGES, CONTACT_INFO, PageId, SIMS_CREST_LOGO } from '../data/simsData';
import { SafeImage } from './MotionPrimitives';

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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectPage = (page: PageId) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#0F3D24]/12 shadow-sm'
          : 'bg-[#FAF8F3]/92 backdrop-blur-sm border-b border-[#0F3D24]/8'
      }`}
    >
      <div className="bg-[#0F3D24] text-[#FAF8F3] border-b border-[#C9A452]/40">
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

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark + Attached Crest Logo */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="inline-flex min-w-0 items-center gap-2 sm:gap-3 group cursor-pointer text-left"
        >
          <span className="w-10 h-10 rounded-lg bg-white border border-[#C9A452]/50 p-0.5 flex items-center justify-center shadow-xs shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-105">
            <SafeImage
              src={SIMS_CREST_LOGO}
              alt="SIMS Group of Institutions Crest"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-serif text-lg leading-tight sm:text-[22px] font-semibold tracking-tight text-[#0F3D24] lg:whitespace-nowrap">
              SIMS College of Physiotherapy
          </span>
        </button>

        {/* Zone 2: 5 Concise Single-Line Navigation Links with Accessible Sub-Page Menus */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 lg:gap-7">
          {NAV_GROUPS.map((group) => {
            const isActive = group.matchPages.includes(activePage);
            const hasSub = Boolean(group.subItems && group.subItems.length > 0);
            const isOpen = openDropdown === group.label;

            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => hasSub && setOpenDropdown(group.label)}
                onMouseLeave={() => hasSub && setOpenDropdown(null)}
              >
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleSelectPage(group.target)}
                    className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#C9A452] after:origin-left after:transition-transform after:duration-200 ${
                      isActive
                        ? 'text-[#0F3D24] font-semibold after:scale-x-100'
                        : 'text-[#14251C]/85 hover:text-[#0F3D24] after:scale-x-0 hover:after:scale-x-100'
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
                      className="p-0.5 text-[#14251C]/60 hover:text-[#0F3D24] cursor-pointer"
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
                    <div className="rounded-xl bg-[#FAF8F3] border border-[#0F3D24]/15 shadow-xl p-2 space-y-1">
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
                                : 'hover:bg-[#0F3D24]/6 text-[#14251C]'
                            }`}
                          >
                            <div className="text-xs font-semibold">{sub.label}</div>
                            <div
                              className={`text-[11px] mt-0.5 leading-snug ${
                                subActive ? 'text-[#E8D49E]' : 'text-[#43564B]'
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
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#C9A452] text-[#3D281C] text-xs font-semibold tracking-wide hover:bg-[#E8D49E] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer border border-[#3D281C]/20 shadow-sm"
          >
            Apply Now
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#0F3D24]/15 text-[#0F3D24] hover:bg-[#0F3D24]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer — Complete 13-Page Synced Directory */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#0F3D24]/10 bg-[#FAF8F3] px-4 py-4 max-h-[80vh] overflow-y-auto space-y-1">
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
                    : 'text-[#14251C] hover:bg-[#0F3D24]/6 hover:text-[#0F3D24]'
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
              className="w-full py-3 px-4 rounded-lg bg-[#3D281C] text-[#E8D49E] text-sm font-semibold text-center cursor-pointer border border-[#C9A452]/45"
            >
              Admissions Enquiry
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
