export type AdminRole = 'super_admin' | 'editor';

export interface AdminUserProfile {
  id: number;
  uid: string;
  email: string;
  displayName: string;
  role: AdminRole;
  lastLoginAt?: string | null;
  createdAt?: string | null;
}

export interface SiteSettingsDTO {
  id: number;
  siteKey: string;
  siteTitle: string;
  logoUrl: string;
  faviconUrl: string;
  colorsJson: {
    forest: string;
    deepGreen: string;
    gold: string;
    paleGold: string;
    ivory: string;
    ivoryCard: string;
    espresso: string;
    ink: string;
    [key: string]: string;
  };
  typographyJson: {
    headingFont: string;
    bodyFont: string;
  };
  headerNavJson: {
    brandName: string;
    ctaLabel: string;
    ctaUrl: string;
    ctaOpenNewTab: boolean;
    items: Array<{
      id: string;
      label: string;
      url: string;
      openNewTab?: boolean;
      children?: Array<{
        id: string;
        label: string;
        url: string;
        description?: string;
      }>;
    }>;
  };
  footerJson: {
    tagline: string;
    copyrightText: string;
    collegeName: string;
    address: string;
    phones: string[];
    emails: string[];
    fax: string;
    mapEmbedUrl: string;
    socials: Array<{ label: string; url: string }>;
    columns: Array<{
      id: string;
      heading: string;
      links: Array<{ label: string; url: string; openNewTab?: boolean }>;
    }>;
  };
  seoJson: {
    defaultMetaTitle: string;
    defaultMetaDescription: string;
    ogImage: string;
  };
  tickerItemsJson: string[];
  publishVersion: number;
  lastPublishedAt: string | null;
  updatedAt: string;
}

export interface PageDTO {
  id: number;
  title: string;
  slug: string;
  pageKey: string | null;
  metaTitle: string;
  metaDescription: string;
  bannerImage: string;
  isPublished: boolean;
  showInNavbar: boolean;
  navOrder: number;
  navGroup: string | null;
  template: string;
  updatedAt: string;
  createdAt: string;
  sectionCount?: number;
  dirtyCount?: number;
}

export interface SectionStyle {
  background?: 'ivory' | 'white' | 'forest' | 'espresso' | 'parchment';
  spacing?: 'compact' | 'normal' | 'spacious';
  alignment?: 'left' | 'center';
  accent?: string;
}

export interface SectionDTO {
  id: number;
  pageId: number;
  sectionKey: string;
  sectionType: SectionType;
  title: string;
  orderIndex: number;
  isVisible: boolean;
  contentJson: Record<string, unknown>;
  publishedContentJson?: Record<string, unknown> | null;
  styleJson: SectionStyle;
  isDirty: boolean;
  updatedAt: string;
  createdAt: string;
}

export interface MediaAssetDTO {
  id: number;
  fileName: string;
  mimeType: string;
  url: string;
  altText: string;
  category: string;
  width: number | null;
  height: number | null;
  sizeBytes: number | null;
  createdAt: string;
}

export interface RevisionDTO {
  id: number;
  entityType: 'page' | 'section' | 'settings';
  entityId: number;
  label: string;
  snapshotJson: Record<string, unknown>;
  authorEmail: string;
  createdAt: string;
}

export interface ActivityDTO {
  id: number;
  action: string;
  entityType: string;
  entityTitle: string;
  actorEmail: string;
  createdAt: string;
}

export type SectionType =
  | 'hero_carousel'
  | 'about_showcase'
  | 'why_choose_carousel'
  | 'founder_message'
  | 'career_timeline'
  | 'programs_and_labs'
  | 'community_and_footer'
  | 'native_page_content'
  | 'split_feature'
  | 'stats_counter'
  | 'tabs_showcase'
  | 'marquee_ticker'
  | 'card_deck_3d'
  | 'rich_text'
  | 'image_gallery'
  | 'cta_banner'
  | 'custom_grid'
  | 'faq_accordion';

export interface SectionTemplateDef {
  type: SectionType;
  label: string;
  category: 'Core Institutional' | 'Modular Blocks';
  description: string;
  defaultTitle: string;
  defaultStyle: SectionStyle;
  defaultContent: Record<string, unknown>;
}

export const SECTION_TEMPLATES: SectionTemplateDef[] = [
  {
    type: 'hero_carousel',
    label: 'Hero Carousel',
    category: 'Modular Blocks',
    description: 'Full-width editorial banner carousel with slides, accent headline, and CTAs.',
    defaultTitle: 'Hero Banner',
    defaultStyle: { background: 'forest', spacing: 'normal', alignment: 'left' },
    defaultContent: {
      slides: [
        {
          id: 'slide-1',
          kicker: 'SIMS College of Physiotherapy',
          title: 'Transforming Lives through Physiotherapy Excellence',
          titleAccent: 'Excellence',
          subtitle: 'Empowering movement and clinical leadership since 1996 in Guntur, Andhra Pradesh.',
          image: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg',
          imageCaption: 'SIMS Campus',
          ctaLabel: 'Explore Programs',
          ctaUrl: '/programs',
          ctaOpenNewTab: false,
        },
      ],
      metrics: [
        { value: 1996, suffix: '', label: 'Established', detail: 'First Physiotherapy College in AP', isYear: true },
        { value: 50, suffix: '+', label: 'Daily OPD Patients', detail: 'Out Patient Department', isYear: false },
      ],
    },
  },
  {
    type: 'split_feature',
    label: 'About Split Feature',
    category: 'Modular Blocks',
    description: 'Two-column editorial narrative with heading, paragraphs, bullet points, CTA, and image.',
    defaultTitle: 'Split Feature Section',
    defaultStyle: { background: 'ivory', spacing: 'normal', alignment: 'left' },
    defaultContent: {
      kicker: 'Institutional Highlight',
      heading: 'Clinical Mastery Built on Three Decades',
      subheading: 'Supervised hands-on training from the second year onwards.',
      body: 'Students gain daily clinical exposure across Guntur hospitals, sports arenas, and our dedicated Outpatient Department.',
      bullets: [
        'Early clinical exposure from Year 2',
        'Dedicated Electrotherapy & Gait labs',
        'Affiliated to Dr. NTR University of Health Sciences',
      ],
      image: '/assets/sims/physio/a1e99abe6f9092f5c532cee7724031da.jpg',
      imageCaption: 'SIMS Clinical Training',
      imagePosition: 'right',
      buttonLabel: 'Learn More',
      buttonUrl: '/about',
      buttonOpenNewTab: false,
    },
  },
  {
    type: 'stats_counter',
    label: 'Stats Counter Strip',
    category: 'Modular Blocks',
    description: 'Animated tabular KPI counter grid displaying key institutional figures.',
    defaultTitle: 'Key Institutional Metrics',
    defaultStyle: { background: 'forest', spacing: 'compact', alignment: 'left' },
    defaultContent: {
      kicker: 'At a Glance',
      heading: 'Measurable Clinical & Academic Impact',
      items: [
        { value: '1996', label: 'Year Established', detail: 'First in Andhra Pradesh' },
        { value: '50+', label: 'Daily OPD Patients', detail: 'Hands-on training daily' },
        { value: '250+', label: 'Graduates Placed', detail: 'India & overseas hospitals' },
        { value: '21+', label: 'Community Camps', detail: 'Rural & urban outreach' },
      ],
    },
  },
  {
    type: 'tabs_showcase',
    label: 'Interactive Tabs Showcase',
    category: 'Modular Blocks',
    description: 'Tabbed content switcher for labs, departments, vision statements, or curricula.',
    defaultTitle: 'Interactive Tabs Showcase',
    defaultStyle: { background: 'ivory', spacing: 'normal', alignment: 'left' },
    defaultContent: {
      kicker: 'Explore Departments',
      heading: 'Specialized Learning & Facilities',
      tabs: [
        {
          id: 'tab-1',
          label: 'Electrotherapy',
          heading: 'State-First Electrotherapy Lab',
          body: 'Equipped with portable EMG (Pheezee), Low-Level Laser Therapy, Long Wave Diathermy, and D-Trac segmental traction.',
          image: '/assets/sims/physio/16989370132.jpg',
          highlights: ['Portable EMG biofeedback', 'Low-Level Laser Therapy', 'Segmental Traction Couch'],
        },
        {
          id: 'tab-2',
          label: 'Exercise Therapy',
          heading: 'Neuro & Sports Rehabilitation Lab',
          body: 'Features body-weight support treadmill gait training, stroke neuro-rehab stations, and lifestyle conditioning units.',
          image: '/assets/sims/physio/16989369941.jpg',
          highlights: ['Gait training treadmill', 'Stroke & pediatric rehab', 'Sports conditioning'],
        },
      ],
    },
  },
  {
    type: 'card_deck_3d',
    label: '3D Interactive Cards',
    category: 'Modular Blocks',
    description: 'Layered interactive card showcase ideal for highlights, pillars, or student milestones.',
    defaultTitle: 'Why Choose SIMS Cards',
    defaultStyle: { background: 'espresso', spacing: 'normal', alignment: 'left' },
    defaultContent: {
      kicker: 'Institutional Pillars',
      heading: 'Built for Clinical Excellence',
      items: [
        {
          title: 'Three Decades of Heritage',
          subtitle: 'Since 1996',
          description: 'Flag-bearing physiotherapy education affiliated to Dr. NTRUHS.',
          image: '/assets/sims/physio/9cd7152f940b479bc52487ea73e11702.jpg',
        },
        {
          title: 'Global MoUs & CPD',
          subtitle: 'International Standards',
          description: 'Collaborations with NOI Group Australia, IIT Bombay SINE, and UCHVAS.',
          image: '/assets/sims/physio/be28f6f884fc1c27aa3ff52e875877d4.jpg',
        },
        {
          title: 'Hospital Placements',
          subtitle: 'Career Pathways',
          description: 'Recruiters include Apollo, Yashoda, Manipal, Srikara, and global health networks.',
          image: '/assets/sims/physio/707bc0df2b7f8481b3d2e9d018e0a3ee.jpg',
        },
      ],
    },
  },
  {
    type: 'marquee_ticker',
    label: 'Recruiter & Logo Marquee',
    category: 'Modular Blocks',
    description: 'Continuous horizontal ticker for partner hospitals, accreditations, or announcements.',
    defaultTitle: 'Recruiters & Accreditations Marquee',
    defaultStyle: { background: 'white', spacing: 'compact', alignment: 'center' },
    defaultContent: {
      kicker: 'Trusted Partners',
      heading: 'Hospital Recruiters & Affiliations',
      items: [
        { label: 'Apollo Hospitals', image: '' },
        { label: 'Yashoda Hospitals', image: '' },
        { label: 'Srikara Hospitals', image: '' },
        { label: 'Manipal Hospitals', image: '' },
        { label: 'UCHVAS Transitional Care', image: '' },
      ],
    },
  },
  {
    type: 'custom_grid',
    label: 'Events / Feature Grid',
    category: 'Modular Blocks',
    description: 'Multi-column editorial card grid for events, faculty, programs, or case studies.',
    defaultTitle: 'Featured Updates Grid',
    defaultStyle: { background: 'ivory', spacing: 'normal', alignment: 'left' },
    defaultContent: {
      kicker: 'Campus Updates',
      heading: 'Events & Academic Highlights',
      columns: 3,
      items: [
        {
          title: 'Graduation Day 2026',
          meta: 'November 2026 · Campus',
          description: 'Celebrating graduating physiotherapists with faculty and dignitaries.',
          image: '/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg',
          buttonLabel: 'View Details',
          buttonUrl: '/news',
        },
        {
          title: 'World Heart Day',
          meta: 'September 2026 · Awareness',
          description: 'Cardiovascular physiotherapy awareness and e-poster competition.',
          image: '/assets/sims/physio/e481045741442b2bc60756829926cd58.jpeg',
          buttonLabel: 'View Details',
          buttonUrl: '/news',
        },
        {
          title: 'World Physiotherapy Day',
          meta: 'September 2026 · Outreach',
          description: 'Public awareness rally focusing on stroke and cardiac rehab.',
          image: '/assets/sims/physio/d698d410a564e554f9defd5f10677c82.jpeg',
          buttonLabel: 'View Details',
          buttonUrl: '/news',
        },
      ],
    },
  },
  {
    type: 'image_gallery',
    label: 'Image Gallery',
    category: 'Modular Blocks',
    description: 'Responsive campus photo gallery with captions and full-screen lightbox support.',
    defaultTitle: 'Campus Photo Gallery',
    defaultStyle: { background: 'white', spacing: 'normal', alignment: 'left' },
    defaultContent: {
      kicker: 'Campus Moments',
      heading: 'Clinical & Student Life Gallery',
      images: [
        { src: '/assets/sims/physio/169651319942.jpg', caption: 'Central Physiotherapy Library' },
        { src: '/assets/sims/physio/16989370132.jpg', caption: 'Portable EMG Diagnostic Station' },
        { src: '/assets/sims/physio/16989369941.jpg', caption: 'Gait Training Treadmill Lab' },
      ],
    },
  },
  {
    type: 'rich_text',
    label: 'Rich Text Editorial Block',
    category: 'Modular Blocks',
    description: 'Structured long-form narrative with headings, paragraphs, pull quotes, and callouts.',
    defaultTitle: 'Editorial Content',
    defaultStyle: { background: 'ivory', spacing: 'normal', alignment: 'left' },
    defaultContent: {
      kicker: 'Notice & Overview',
      heading: 'Institutional Statement',
      body: 'Write clear editorial copy here. Blank lines separate paragraphs, lines starting with "- " render as bullet points, and lines starting with "## " render as subheadings.',
      quote: 'Empowering Movement, Restoring Hope since 1996.',
      buttonLabel: 'Contact Admissions',
      buttonUrl: '/contact',
      buttonOpenNewTab: false,
    },
  },
  {
    type: 'cta_banner',
    label: 'Call to Action Banner',
    category: 'Modular Blocks',
    description: 'High-contrast dark emerald & gold conversion banner with primary and secondary buttons.',
    defaultTitle: 'Admissions Call to Action',
    defaultStyle: { background: 'forest', spacing: 'compact', alignment: 'center' },
    defaultContent: {
      kicker: 'Admissions Open',
      heading: 'Begin Your Physiotherapy Career at SIMS',
      subtitle: 'Connect with our admissions desk for BPT & MPT eligibility guidance, campus tours, and clinical program details.',
      primaryLabel: 'Admissions Enquiry',
      primaryUrl: '/admissions',
      secondaryLabel: 'Contact Campus',
      secondaryUrl: '/contact',
      openNewTab: false,
    },
  },
  {
    type: 'faq_accordion',
    label: 'FAQ Accordion',
    category: 'Modular Blocks',
    description: 'Expandable question-and-answer list for admissions, eligibility, and campus details.',
    defaultTitle: 'Frequently Asked Questions',
    defaultStyle: { background: 'ivory', spacing: 'normal', alignment: 'left' },
    defaultContent: {
      kicker: 'Questions & Answers',
      heading: 'Frequently Asked Questions',
      items: [
        {
          question: 'When was SIMS College of Physiotherapy established?',
          answer: 'Established in 1996, SIMS is the first physiotherapy college in Andhra Pradesh and is affiliated to Dr. NTR University of Health Sciences.',
        },
        {
          question: 'What programs are offered?',
          answer: 'We offer the 5-year Bachelor of Physiotherapy (BPT) and the 2-year Master of Physiotherapy (MPT) across four specializations.',
        },
      ],
    },
  },
];

export function sanitizeSafeUrl(raw: unknown, fallback = '#'): string {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  if (trimmed.startsWith('#')) return trimmed;
  if (/^(mailto|tel):/i.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function slugifyTitle(input: string): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned ? `/${cleaned}` : '/new-page';
}
