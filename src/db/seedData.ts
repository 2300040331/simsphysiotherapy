import {
  ABOUT_TABS,
  ALL_PAGES,
  APPROVALS,
  CONTACT_INFO,
  CPD_WORKSHOPS,
  DISTINCTION_RECORDS,
  FACILITIES,
  FAQS,
  FOUNDER_DATA,
  GLOBAL_DESTINATIONS,
  HERO_SLIDES,
  INSTITUTION_DETAILS,
  KEY_METRICS,
  LEADERSHIP_TEAM,
  MOUS,
  NEWS_EVENTS,
  NIRF_DISCLOSURES,
  PAGE_BANNERS,
  PLACEMENT_PARTNERS,
  PROGRAMS,
  QUALITY_POLICY,
  RESEARCH_DOMAINS,
  SIMS_CREST_LOGO,
  SISTER_INSTITUTIONS,
  TESTIMONIALS,
} from '../data/simsData.ts';
import { CAREER_PATHWAY_CONTENT, nativeContentDefaults } from '../data/nativeContent.ts';

export function buildInitialSettings() {
  return {
    siteKey: 'default',
    siteTitle: 'SIMS College of Physiotherapy',
    logoUrl: SIMS_CREST_LOGO,
    faviconUrl: SIMS_CREST_LOGO,
    colorsJson: {
      forest: '#0F3D24',
      deepGreen: '#082415',
      gold: '#D2AC58',
      paleGold: '#F0DC9E',
      ivory: '#FAF8F3',
      ivoryCard: '#FCF9F2',
      espresso: '#2B180F',
      ink: '#14251C',
    },
    typographyJson: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Plus Jakarta Sans',
    },
    headerNavJson: {
      brandName: 'SIMS College of Physiotherapy',
      ctaLabel: 'Admissions Enquiry',
      ctaUrl: '/admissions',
      ctaOpenNewTab: false,
      items: [
        { id: 'home', label: 'Home', url: '/' },
        { id: 'about', label: 'About Us', url: '/about', children: [
          { id: 'college', label: 'About the College', url: '/about' },
          { id: 'mous', label: 'MoUs', url: '/mous' },
        ] },
        { id: 'academics', label: 'Academics', url: '/programs', children: [
          { id: 'bpt', label: 'BPT', url: '/programs/bpt' },
          { id: 'mpt', label: 'MPT', url: '/programs/mpt' },
          { id: 'results', label: 'Results', url: '/results' },
          { id: 'research', label: 'Research', url: '/research' },
        ] },
        { id: 'admissions', label: 'Admissions', url: '/admissions' },
        { id: 'infrastructure', label: 'Infrastructure', url: '/infrastructure', children: [
          { id: 'laboratories', label: 'Laboratories', url: '/infrastructure/laboratories', description: 'Clinical and academic laboratories' },
          { id: 'classrooms', label: 'Classrooms', url: '/infrastructure/classrooms', description: 'Academic learning spaces' },
          { id: 'clinical', label: 'Clinical Facilities', url: '/infrastructure/clinical-facilities', description: 'Clinical training and patient care' },
          { id: 'equipment', label: 'Equipment', url: '/infrastructure/equipment', description: 'Physiotherapy equipment and modalities' },
        ] },
        { id: 'student-corner', label: 'Student Corner', url: '/news', children: [
          { id: 'news', label: 'Events & News', url: '/news' },
          { id: 'placements', label: 'Placements', url: '/placements' },
        ] },
        { id: 'contact', label: 'Contact Us', url: '/contact' },
      ],
    },
    footerJson: {
      tagline: 'Empowering Movement, Restoring Hope · Guntur, Andhra Pradesh · Est. 1996',
      copyrightText: '© 2026 SIMS College of Physiotherapy · SIMS Group of Institutions. All Rights Reserved.',
      collegeName: CONTACT_INFO.collegeName,
      address: CONTACT_INFO.address,
      phones: [...CONTACT_INFO.phones],
      emails: [...CONTACT_INFO.emails],
      fax: CONTACT_INFO.fax,
      mapEmbedUrl: CONTACT_INFO.mapEmbedUrl,
      socials: [
        { label: 'Instagram', url: 'https://www.instagram.com/' },
        { label: 'YouTube', url: 'https://www.youtube.com/' },
      ],
      columns: [
        {
          id: 'explore',
          heading: 'Explore',
          links: [
            { label: 'Home', url: '/' },
            { label: 'About the College', url: '/about' },
            { label: 'MoUs', url: '/mous' },
            { label: 'Admissions', url: '/admissions' },
            { label: 'Contact Us', url: '/contact' },
          ],
        },
        {
          id: 'academics',
          heading: 'Academics',
          links: [
            { label: 'BPT', url: '/programs/bpt' },
            { label: 'MPT', url: '/programs/mpt' },
            { label: 'Results', url: '/results' },
            { label: 'Research', url: '/research' },
          ],
        },
        {
          id: 'infrastructure',
          heading: 'Infrastructure',
          links: [
            { label: 'Laboratories', url: '/infrastructure/laboratories' },
            { label: 'Classrooms', url: '/infrastructure/classrooms' },
            { label: 'Clinical Facilities', url: '/infrastructure/clinical-facilities' },
            { label: 'Equipment', url: '/infrastructure/equipment' },
          ],
        },
        {
          id: 'student-corner',
          heading: 'Student Corner',
          links: [
            { label: 'Events & News', url: '/news' },
            { label: 'Placements', url: '/placements' },
          ],
        },
      ],
    },
    seoJson: {
      defaultMetaTitle: 'SIMS College of Physiotherapy | Guntur, Andhra Pradesh',
      defaultMetaDescription:
        'Established in 1996 as the first physiotherapy college in Andhra Pradesh. Offering BPT and MPT programs affiliated to Dr. NTR University of Health Sciences with advanced clinical rehabilitation labs and global placements.',
      ogImage: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg',
    },
    tickerItemsJson: HERO_SLIDES.map((s) => s.kicker),
  };
}

export interface SeedPageEntry {
  title: string;
  slug: string;
  pageKey: string;
  metaTitle: string;
  metaDescription: string;
  bannerImage: string;
  isPublished: boolean;
  showInNavbar: boolean;
  navOrder: number;
  navGroup: string | null;
  template: string;
  sections: Array<{
    sectionKey: string;
    sectionType: string;
    title: string;
    orderIndex: number;
    isVisible: boolean;
    contentJson: Record<string, unknown>;
    styleJson: Record<string, string>;
  }>;
}

export function buildInitialPages(): SeedPageEntry[] {
  const navGroupByKey: Record<string, string | null> = {
    home: null,
    about: 'About',
    mous: 'About',
    alumni: 'About',
    programs: 'Programs',
    admissions: 'Programs',
    results: 'Programs',
    research: 'Programs',
    infrastructure: 'Infrastructure',
    placements: 'Infrastructure',
    news: 'Campus',
    outreach: 'Campus',
    contact: 'Contact',
  };

  return ALL_PAGES.map((p, idx) => {
    const slug = p.id === 'home' ? '/' : `/${p.id}`;
    const banner = p.id === 'home' ? HERO_SLIDES[0].image : PAGE_BANNERS[p.id];

    if (p.id === 'home') {
      return {
        title: 'Home',
        slug: '/',
        pageKey: 'home',
        metaTitle: 'SIMS College of Physiotherapy | Empowering Movement, Restoring Hope',
        metaDescription:
          'First physiotherapy college in Andhra Pradesh (Est. 1996). Explore BPT, MPT specializations, state-first Electrotherapy & Gait labs, MoUs with IIT Bombay & NOI Australia.',
        bannerImage: banner,
        isPublished: true,
        showInNavbar: false,
        navOrder: 0,
        navGroup: null,
        template: 'home',
        sections: [
          {
            sectionKey: 'home-hero',
            sectionType: 'hero_carousel',
            title: 'Hero Banner & Metrics Strip',
            orderIndex: 0,
            isVisible: true,
            contentJson: {
              slides: HERO_SLIDES.map((s) => ({
                id: s.id,
                kicker: s.kicker,
                title: s.title,
                titleAccent: s.titleAccent,
                subtitle: s.subtitle,
                image: s.image,
                imageCaption: s.imageCaption,
                ctaLabel: s.ctaLabel,
                ctaUrl: s.ctaPage === 'home' ? '/' : `/${s.ctaPage}`,
                ctaOpenNewTab: false,
              })),
              metrics: KEY_METRICS,
            },
            styleJson: { background: 'forest', spacing: 'normal', alignment: 'left' },
          },
          {
            sectionKey: 'about-showcase',
            sectionType: 'about_showcase',
            title: 'About SIMS Showcase',
            orderIndex: 1,
            isVisible: true,
            contentJson: {
              eyebrow: 'SIMS College of Physiotherapy · Est. 1996',
              heading: 'About SIMS',
              displayTitle: 'About SIMS College|of Physiotherapy',
              body: INSTITUTION_DETAILS.about,
              highlights: INSTITUTION_DETAILS.clinical,
              image: '/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png',
              imageAlt: 'SIMS instructor demonstrating manual physiotherapy while students observe',
              badges: ['BPT & MPT Programs', 'Hands-On Hospital Training'],
              tabs: ABOUT_TABS,
            },
            styleJson: { background: 'ivory', spacing: 'normal', alignment: 'left' },
          },
          {
            sectionKey: 'why-choose',
            sectionType: 'why_choose_carousel',
            title: 'Why Choose SIMS Carousel',
            orderIndex: 2,
            isVisible: true,
            contentJson: {
              heading: 'Why Choose SIMS?',
              items: INSTITUTION_DETAILS.why,
              emergingSpecialties: INSTITUTION_DETAILS.emergingSpecialties,
            },
            styleJson: { background: 'ivory', spacing: 'normal', alignment: 'left' },
          },
          {
            sectionKey: 'founder-message',
            sectionType: 'founder_message',
            title: "Founder's Heritage Message",
            orderIndex: 3,
            isVisible: true,
            contentJson: {
              ...FOUNDER_DATA,
            },
            styleJson: { background: 'forest', spacing: 'normal', alignment: 'left' },
          },
          {
            sectionKey: 'career-timeline',
            sectionType: 'career_timeline',
            title: 'Career Pathways Timeline',
            orderIndex: 4,
            isVisible: true,
            contentJson: {
              heading: 'Global & Clinical Career Pathways',
              paths: CAREER_PATHWAY_CONTENT,
              partners: PLACEMENT_PARTNERS,
              destinations: GLOBAL_DESTINATIONS,
            },
            styleJson: { background: 'ivory', spacing: 'normal', alignment: 'left' },
          },
          {
            sectionKey: 'programs-and-labs',
            sectionType: 'programs_and_labs',
            title: 'Programs, Labs, MoUs & Research',
            orderIndex: 5,
            isVisible: true,
            contentJson: {
              programs: PROGRAMS,
              facilities: FACILITIES,
              mous: MOUS,
              researchDomains: RESEARCH_DOMAINS,
              workshops: CPD_WORKSHOPS,
            },
            styleJson: { background: 'ivory', spacing: 'normal', alignment: 'left' },
          },
          {
            sectionKey: 'community-and-footer',
            sectionType: 'community_and_footer',
            title: 'Approvals, Leadership, News, FAQs & Contact',
            orderIndex: 6,
            isVisible: true,
            contentJson: {
              approvals: APPROVALS,
              sisterInstitutions: SISTER_INSTITUTIONS,
              leadership: LEADERSHIP_TEAM,
              news: NEWS_EVENTS,
              testimonials: TESTIMONIALS,
              faqs: FAQS,
              contact: CONTACT_INFO,
            },
            styleJson: { background: 'ivory', spacing: 'normal', alignment: 'left' },
          },
        ],
      };
    }

    const extraContentByKey: Record<string, Record<string, unknown>> = {
      about: {
        tabs: ABOUT_TABS,
        qualityPolicy: QUALITY_POLICY,
        founder: FOUNDER_DATA,
        leadership: LEADERSHIP_TEAM,
      },
      programs: {
        programs: PROGRAMS,
        emergingSpecialties: INSTITUTION_DETAILS.emergingSpecialties,
      },
      infrastructure: {
        facilities: FACILITIES,
        highlights: INSTITUTION_DETAILS.infrastructure,
        clinical: INSTITUTION_DETAILS.clinical,
      },
      admissions: {
        programs: PROGRAMS,
        faqs: FAQS,
        contact: CONTACT_INFO,
      },
      results: {
        distinctions: DISTINCTION_RECORDS,
        nirf: NIRF_DISCLOSURES,
      },
      placements: {
        partners: PLACEMENT_PARTNERS,
        destinations: GLOBAL_DESTINATIONS,
        testimonials: TESTIMONIALS,
      },
      mous: {
        mous: MOUS,
        approvals: APPROVALS,
      },
      research: {
        domains: RESEARCH_DOMAINS,
        workshops: CPD_WORKSHOPS,
      },
      news: {
        events: NEWS_EVENTS,
      },
      outreach: {
        summary: '21+ NSS camps, rural & urban screenings, and 2,500+ community beneficiaries.',
        events: NEWS_EVENTS.filter((n) => n.category === 'Community Outreach & NSS'),
      },
      alumni: {
        destinations: GLOBAL_DESTINATIONS,
        testimonials: TESTIMONIALS,
      },
      contact: {
        contact: CONTACT_INFO,
        sisterInstitutions: SISTER_INSTITUTIONS,
      },
    };

    return {
      title: p.label,
      slug,
      pageKey: p.id,
      metaTitle: `${p.label} | SIMS College of Physiotherapy`,
      metaDescription: p.description,
      bannerImage: banner,
      isPublished: true,
      showInNavbar: true,
      navOrder: idx,
      navGroup: navGroupByKey[p.id] ?? null,
      template: p.id,
      sections: [
        {
          sectionKey: `${p.id}-main`,
          sectionType: 'native_page_content',
          title: `${p.label} Primary Content`,
          orderIndex: 0,
          isVisible: true,
          contentJson: {
            pageKey: p.id,
            heading: p.label,
            subheading: p.description,
            bannerImage: banner,
            ...nativeContentDefaults(p.id),
            ...(extraContentByKey[p.id] ?? {}),
          },
          styleJson: { background: 'ivory', spacing: 'normal', alignment: 'left' },
        },
        {
          sectionKey: `${p.id}-cta`,
          sectionType: 'cta_banner',
          title: 'Admissions CTA Banner',
          orderIndex: 1,
          isVisible: false,
          contentJson: {
            kicker: 'SIMS Admissions',
            heading: 'Have Questions About This Program?',
            subtitle: 'Speak directly with our admissions desk in Guntur for academic schedules, eligibility, and campus visits.',
            primaryLabel: 'Admissions Enquiry',
            primaryUrl: '/admissions',
            secondaryLabel: 'Contact Campus',
            secondaryUrl: '/contact',
            openNewTab: false,
          },
          styleJson: { background: 'forest', spacing: 'compact', alignment: 'center' },
        },
      ],
    };
  });
}

export function buildInitialMedia() {
  const entries: Array<{ fileName: string; url: string; altText: string; category: string }> = [
    { fileName: 'sims-crest.webp', url: SIMS_CREST_LOGO, altText: 'SIMS Group of Institutions Crest Logo', category: 'Logos' },
    { fileName: 'principal.webp', url: '/assets/sims/leadership/principal.webp', altText: 'Principal, SIMS College of Physiotherapy', category: 'Faculty' },
    { fileName: 'secretary.webp', url: '/assets/sims/leadership/secretary.webp', altText: 'Secretary & Correspondent, SIMS Institutions', category: 'Faculty' },
    { fileName: 'founder-portrait.jpg', url: FOUNDER_DATA.portrait, altText: 'Late Ln. B.R. Prasad — Founder, SIMS Group of Institutions', category: 'Faculty' },
  ];

  const seen = new Set(entries.map((e) => e.url));
  const add = (url: string, altText: string, category: string) => {
    if (!url || seen.has(url)) return;
    seen.add(url);
    const fileName = url.split('/').pop() || 'asset.jpg';
    entries.push({ fileName, url, altText, category });
  };

  for (const s of HERO_SLIDES) add(s.image, s.imageCaption, 'Hero');
  for (const t of ABOUT_TABS) add(t.image, t.heading, 'Campus');
  for (const pr of PROGRAMS) {
    add(pr.image, pr.title, 'Campus');
    add(pr.secondaryImage, `${pr.title} Clinical Practice`, 'Labs');
  }
  for (const f of FACILITIES) {
    for (const img of f.images) add(img.src, img.caption, 'Labs');
  }
  for (const n of NEWS_EVENTS) {
    add(n.image, n.title, 'Events');
    for (const g of n.gallery ?? []) add(g, `${n.title} Gallery`, 'Events');
  }
  for (const a of APPROVALS) add(a.logo, a.name, 'Logos');
  for (const [k, url] of Object.entries(PAGE_BANNERS)) {
    add(url, `${k} page banner`, 'Campus');
  }

  return entries.map((e) => {
    const ext = e.fileName.split('.').pop()?.toLowerCase() ?? 'jpg';
    const mimeType =
      ext === 'png'
        ? 'image/png'
        : ext === 'webp'
          ? 'image/webp'
          : ext === 'svg'
            ? 'image/svg+xml'
            : 'image/jpeg';
    return {
      fileName: e.fileName,
      mimeType,
      url: e.url,
      altText: e.altText,
      category: e.category,
      width: null,
      height: null,
      sizeBytes: null,
      dataBase64: null,
    };
  });
}
