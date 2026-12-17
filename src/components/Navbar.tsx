import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SIMS_CREST_LOGO } from '../data/simsData';
import { SafeImage } from './MotionPrimitives';

interface NavbarProps {
  onOpenEnquiry: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#0F3D24]/12 shadow-sm'
          : 'bg-[#FAF8F3]/90 backdrop-blur-sm border-b border-[#0F3D24]/8'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark + Attached Crest Logo */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group"
        >
          <span className="w-10 h-10 rounded-lg bg-white border border-[#C9A452]/50 p-0.5 flex items-center justify-center shadow-xs shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-105">
            <SafeImage
              src={SIMS_CREST_LOGO}
              alt="SIMS Group of Institutions Crest"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-serif text-xl sm:text-[22px] font-semibold tracking-tight text-[#0F3D24] whitespace-nowrap shrink-0">
            SIMS Physiotherapy
          </span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#14251C]/85 hover:text-[#0F3D24] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#C9A452] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-xs font-semibold tracking-wide hover:bg-[#0D3520] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer border border-[#C9A452]/35"
          >
            Apply Now
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#0F3D24]/15 text-[#0F3D24] hover:bg-[#0F3D24]/5 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#0F3D24]/10 bg-[#FAF8F3] px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-3 rounded-lg text-sm font-medium text-[#14251C] hover:bg-[#0F3D24]/6 hover:text-[#0F3D24] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="w-full py-3 px-4 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-sm font-semibold text-center cursor-pointer"
            >
              Admissions Enquiry
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
