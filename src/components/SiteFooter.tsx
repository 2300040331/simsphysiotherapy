import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { CONTACT_INFO, PageId, SIMS_CREST_LOGO } from '../data/simsData.ts';
import { useCms } from '../lib/cmsContext.tsx';
import { sanitizeSafeUrl } from '../lib/cmsTypes.ts';
import './SiteFooter.css';

const quickLinks: { label: string; page: PageId }[] = [
  { label: 'About Us', page: 'about' },
  { label: 'Programs', page: 'programs' },
  { label: 'Infrastructure', page: 'infrastructure' },
  { label: 'Campus Life', page: 'news' },
  { label: 'Placements', page: 'placements' },
  { label: 'Contact', page: 'contact' },
];

const academicLinks: { label: string; page: PageId; hash?: string }[] = [
  { label: 'BPT Program', page: 'programs', hash: '#/programs/bpt' },
  { label: 'MPT Program', page: 'programs', hash: '#/programs/mpt' },
  { label: 'Electrotherapy Lab', page: 'infrastructure' },
  { label: 'Research & CPD', page: 'research' },
  { label: '83+ Campus Events', page: 'news' },
];

export function SiteFooter({
  onNavigate,
  onOpenAdmin,
}: {
  onNavigate: (page: PageId) => void;
  onOpenAdmin?: () => void;
}) {
  const { settings } = useCms();
  const f = settings?.footerJson;
  const collegeName = f?.collegeName || CONTACT_INFO.collegeName;
  const tagline = f?.tagline || 'First Physiotherapy College in Andhra Pradesh · Est. 1996';
  const address = f?.address || CONTACT_INFO.address;
  const phones = f?.phones && f.phones.length > 0 ? f.phones : CONTACT_INFO.phones;
  const emails = f?.emails && f.emails.length > 0 ? f.emails : CONTACT_INFO.emails;
  const copyrightText =
    f?.copyrightText ||
    '© 2026 SIMS College of Physiotherapy · SIMS Group of Institutions. All Rights Reserved.';
  const logoUrl = sanitizeSafeUrl(settings?.logoUrl, SIMS_CREST_LOGO);

  const renderLinks = (links: typeof academicLinks) => (
    <ul className="site-footer__links">
      {links.map(({ label, page, hash }) => (
        <li key={label}>
          <a
            href={hash ?? `#/${page}`}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onNavigate(page);
              if (hash) {
                window.history.replaceState(null, '', hash);
                const degree = hash.endsWith('bpt') ? 'bpt' : 'mpt';
                window.requestAnimationFrame(() => {
                  const heading = document.getElementById(`curriculum-${degree}`);
                  heading?.focus({ preventScroll: true });
                  heading?.scrollIntoView({ block: 'start', behavior: 'instant' });
                });
              }
            }}
          >
            {label}
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="site-footer">
      <div className="site-footer__ornament" aria-hidden="true" />
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__identity">
            <img className="site-footer__crest" src={logoUrl} alt="SIMS crest" />
            <h2>{collegeName}</h2>
            <p className="site-footer__tagline">{tagline}</p>
            <address>{address}</address>
          </div>
          <nav aria-label="Footer quick links">
            <h3>Quick Links</h3>
            {renderLinks(quickLinks)}
          </nav>
          <nav aria-label="Footer academics">
            <h3>Academics & Hub</h3>
            {renderLinks(academicLinks)}
          </nav>
          <div className="site-footer__contact">
            <h3>Contact & Desk</h3>
            <div className="site-footer__contact-group">
              <Phone size={19} aria-hidden="true" />
              <div>
                {phones.map((phone) => (
                  <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`}>
                    Mobile: {phone}
                  </a>
                ))}
              </div>
            </div>
            <div className="site-footer__contact-group">
              <Mail size={19} aria-hidden="true" />
              <div>
                {emails.map((email) => (
                  <a key={email} href={`mailto:${email}`}>
                    {email}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>{copyrightText}</p>
          <p className="flex flex-wrap items-center gap-4">
            <span>Affiliated to Dr. NTR University of Health Sciences, Andhra Pradesh</span>
            <a
              href="/#/admin"
              onClick={(e) => {
                if (!onOpenAdmin) return;
                e.preventDefault();
                onOpenAdmin();
              }}
              className="underline opacity-80 hover:opacity-100 transition-opacity"
            >
              CMS Admin
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
