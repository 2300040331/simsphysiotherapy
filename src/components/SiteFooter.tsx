import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { CONTACT_INFO, PageId, SIMS_CREST_LOGO } from '../data/simsData.ts';
import { useCms } from '../lib/cmsContext.tsx';
import { sanitizeSafeUrl } from '../lib/cmsTypes.ts';
import './SiteFooter.css';

type FooterLink = { label: string; page: PageId; hash?: string; section?: string };
const exploreLinks: FooterLink[] = [
  { label: 'Home', page: 'home' },
  { label: 'About the College', page: 'about' },
  { label: 'MoUs', page: 'mous' },
  { label: 'Admissions', page: 'admissions' },
  { label: 'Contact Us', page: 'contact' },
];
const academicLinks: FooterLink[] = [
  { label: 'BPT', page: 'programs', hash: '#/programs/bpt' },
  { label: 'MPT', page: 'programs', hash: '#/programs/mpt' },
  { label: 'Results', page: 'results' },
  { label: 'Research', page: 'research' },
];
const infrastructureLinks: FooterLink[] = [
  { label: 'Laboratories', page: 'infrastructure', section: 'laboratories' },
  { label: 'Classrooms', page: 'infrastructure', section: 'classrooms' },
  { label: 'Clinical Facilities', page: 'infrastructure', section: 'clinical-facilities' },
  { label: 'Equipment', page: 'infrastructure', section: 'equipment' },
];
const studentLinks: FooterLink[] = [
  { label: 'Events & News', page: 'news' },
  { label: 'Placements', page: 'placements' },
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
  const footerColumns = (f?.columns?.length ?? 0) >= 4 ? f!.columns : [
    { id: 'explore', heading: 'Explore', links: exploreLinks.map(({ label, page, section, hash }) => ({ label, url: hash ?? (section ? `/infrastructure/${section}` : page === 'home' ? '/' : `/${page}`) })) },
    { id: 'academics', heading: 'Academics', links: academicLinks.map(({ label, page, hash }) => ({ label, url: hash ?? `/${page}` })) },
    { id: 'infrastructure', heading: 'Infrastructure', links: infrastructureLinks.map(({ label, section }) => ({ label, url: `/infrastructure/${section}` })) },
    { id: 'student-corner', heading: 'Student Corner', links: studentLinks.map(({ label, page }) => ({ label, url: `/${page}` })) },
  ];

  const renderLinks = (links: FooterLink[]) => (
    <ul className="site-footer__links">
      {links.map(({ label, page, hash, section }) => (
        <li key={label}>
          <a
            href={hash ?? (section ? `#/infrastructure/${section}` : page === 'home' ? '#/' : `#/${page}`)}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onNavigate(page);
              if (section) {
                window.location.hash = `/infrastructure/${section}`;
              }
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
          {footerColumns.map((column) => <nav key={column.id} aria-label={column.heading}>
            <h3>{column.heading}</h3>
            <ul className="site-footer__links">{column.links.map((link) => {
              const raw = link.url;
              const section = /\/infrastructure\/([^/?#]+)/i.exec(raw)?.[1];
              const degree = /\/programs\/(bpt|mpt)/i.exec(raw)?.[1];
              const page = (raw.replace(/^#?\/?/, '').split('/')[0] || 'home') as PageId;
              const href = raw.startsWith('#') ? raw : raw === '/' ? '#/' : raw.startsWith('/') ? `#${raw}` : `#/${raw}`;
              return <li key={link.label}><a href={href} onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                if (/^(https?:|mailto:|tel:)/i.test(raw)) return;
                event.preventDefault();
                if (section) window.location.hash = `/infrastructure/${section}`;
                else if (degree) window.location.hash = `/programs/${degree}`;
                else onNavigate(page);
              }}>{link.label}<ArrowUpRight size={13} aria-hidden="true" /></a></li>;
            })}</ul>
          </nav>)}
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
