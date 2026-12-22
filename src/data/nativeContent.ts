import { ABOUT_TABS, MOUS, PAGE_BANNERS, PROGRAMS, FACILITIES, FAQS, DISTINCTION_RECORDS, NIRF_DISCLOSURES, RESEARCH_DOMAINS, CPD_WORKSHOPS, PLACEMENT_PARTNERS, GLOBAL_DESTINATIONS, CONTACT_INFO, FOUNDER_DATA, INSTITUTION_DETAILS } from './simsData.ts';
import { SYNCED_PRESS_EVENTS, SYNCED_OUTREACH_PROGRAMS } from './syncedArchive.ts';
import { infrastructureGalleries } from './infrastructureGallery.ts';
import { pageBanners } from './pageBanners.ts';

export const legacyShowcaseDefaults = {
  credentials: [
    { value: '1996', label: 'Founded (1st in AP)' },
    { value: '30+', label: 'Years of Legacy' },
    { value: 'Dr. NTRUHS', label: 'Affiliated' },
    { value: 'ISO 9001:2008', label: 'Certified' },
  ],
  impact: [
    { value: '50+', label: 'Daily OPD patients' },
    { value: '4–6', label: 'Daily Child Development Centre patients' },
    { value: '2nd', label: 'Year clinical exposure begins' },
  ],
  vision: 'Set a global benchmark in physiotherapy education, bringing out the best in every student and becoming a centre of excellence.',
  mission: 'Build national and international partnerships that support student exchange, evidence based practice and learning across healthcare systems.',
  visionTitle: 'Vision',
  missionTitle: 'Mission',
  timelineStart: '1996',
  timelineEnd: '2026',
  campusPhoto: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg',
  campusCaption: 'B.R. Prasad Block, SIMS College of Physiotherapy',
  partners: MOUS.filter(m => /NOI|UCHVAS|IIT Bombay/.test(m.partner)).map(m => m.partner),
};

export const CAREER_PATHWAY_CONTENT = [
  { title: 'Private practice', body: 'Treat patients one-to-one in a private physiotherapy clinic.' },
  { title: 'Hospital consulting', body: 'Plan recovery with teams in multi-speciality hospitals.' },
  { title: 'Strength & conditioning', body: 'Design training programmes that build strength and endurance.' },
  { title: 'Women’s health', body: 'Support pelvic health and recovery after childbirth.' },
  { title: 'Geriatric rehabilitation', body: 'Help older adults move confidently and stay independent.' },
  { title: 'Ergonomics', body: 'Adapt workstations and daily tasks to reduce physical strain.' },
  { title: 'Oncology rehabilitation', body: 'Help people regain mobility during and after cancer care.' },
  { title: 'Speciality clinics', body: 'Focus on stroke recovery, spine care or robotic rehabilitation.' },
  { title: 'Teaching', body: 'Guide future physiotherapists as a tutor or professor.' },
  { title: 'Academic Dean', body: 'Lead faculty teams and shape physiotherapy education.' },
];

export const galleryDefaults = Object.fromEntries(
  Object.entries(infrastructureGalleries).map(([key, gallery]) => [key, {
    ...gallery,
    bannerKicker: 'Clinical & Academic Infrastructure',
    bannerImage: PAGE_BANNERS.infrastructure,
  }])
) as Record<keyof typeof infrastructureGalleries, {
  title: string; subtitle: string; bannerKicker: string; bannerImage: string;
  images: import('./infrastructureGallery').InfrastructureImage[];
}>;

export function nativeContentDefaults(pageKey: string): Record<string, unknown> {
  const pageData: Record<string, Record<string, unknown>> = {
    about: { tabs: ABOUT_TABS },
    programs: { programs: PROGRAMS },
    infrastructure: { facilities: FACILITIES },
    admissions: { programs: PROGRAMS, faqs: FAQS },
    results: { distinctions: DISTINCTION_RECORDS, nirf: NIRF_DISCLOSURES },
    mous: { mous: MOUS },
    research: { domains: RESEARCH_DOMAINS, workshops: CPD_WORKSHOPS },
    placements: { partners: PLACEMENT_PARTNERS, destinations: GLOBAL_DESTINATIONS },
    alumni: { destinations: GLOBAL_DESTINATIONS },
    contact: { contact: CONTACT_INFO },
    news: { pressArchive: SYNCED_PRESS_EVENTS },
    outreach: { outreachArchive: SYNCED_OUTREACH_PROGRAMS },
  };
  return {
    ...(pageBanners[pageKey] ?? {}),
    ...(pageData[pageKey] ?? {}),
    ...(pageKey === 'about' ? { legacyShowcase: legacyShowcaseDefaults } : {}),
    ...(pageKey === 'infrastructure' ? { galleries: galleryDefaults } : {}),
  };
}

// Older saved pages can adopt new editable fields without resetting their content.
export function withNativeDefaults(content: Record<string, unknown>): Record<string, unknown> {
  const key = typeof content.pageKey === 'string' ? content.pageKey : '';
  const defaults = nativeContentDefaults(key);
  const result = { ...defaults, ...content };
  for (const field of ['legacyShowcase', 'galleries']) {
    const base = defaults[field];
    const saved = content[field];
    if (base && typeof base === 'object' && saved && typeof saved === 'object' && !Array.isArray(saved)) {
      result[field] = { ...base, ...saved };
    }
  }
  return result;
}

export function sectionContentDefaults(sectionType: string): Record<string, unknown> {
  if (sectionType === 'about_showcase') return {
    displayTitle: 'About SIMS College|of Physiotherapy',
    image: '/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png',
    imageAlt: 'SIMS instructor demonstrating manual physiotherapy while students observe',
    badges: ['BPT & MPT Programs', 'Hands-On Hospital Training'],
  };
  if (sectionType === 'founder_message') return { ...FOUNDER_DATA };
  if (sectionType === 'career_timeline') return { paths: CAREER_PATHWAY_CONTENT };
  if (sectionType === 'why_choose_carousel') return { items: INSTITUTION_DETAILS.why };
  return {};
}

export function withSectionDefaults(sectionType: string, content: Record<string, unknown>): Record<string, unknown> {
  const defaults = sectionContentDefaults(sectionType);
  const result = { ...defaults, ...content };
  for (const [key, value] of Object.entries(defaults)) {
    if (Array.isArray(value) && !Array.isArray(content[key])) result[key] = value;
  }
  return result;
}
