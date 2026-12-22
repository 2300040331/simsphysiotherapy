export type PageId =
  | 'home'
  | 'about'
  | 'programs'
  | 'infrastructure'
  | 'admissions'
  | 'results'
  | 'placements'
  | 'mous'
  | 'research'
  | 'news'
  | 'outreach'
  | 'alumni'
  | 'contact';

export interface PageDirectoryItem {
  id: PageId;
  label: string;
  shortLabel: string;
  description: string;
}

export const ALL_PAGES: PageDirectoryItem[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', description: 'Institutional overview & latest highlights' },
  { id: 'about', label: 'About Us', shortLabel: 'About Us', description: 'Heritage since 1996, Vision, Mission & Quality Policy' },
  { id: 'programs', label: 'Programs (BPT & MPT)', shortLabel: 'Programs', description: 'Undergraduate & Postgraduate Physiotherapy degrees' },
  { id: 'infrastructure', label: 'Infrastructure', shortLabel: 'Infrastructure', description: 'OPD, Electrotherapy, Gait Lab, Anatomy & Library' },
  { id: 'admissions', label: 'Admission Criteria', shortLabel: 'Admissions', description: 'Dr. NTRUHS eligibility norms & quick checker' },
  { id: 'results', label: 'Results & NIRF', shortLabel: 'Results', description: 'University academic distinctions & NIRF disclosures' },
  { id: 'placements', label: 'Placements & Career', shortLabel: 'Placements', description: 'Hospital recruiters, global outcomes & Career Assistance' },
  { id: 'mous', label: "MoU's & Partnerships", shortLabel: "MoU's", description: 'ISO 9001:2008, NOI Australia, UCHVAS, IIT Bombay & ANU' },
  { id: 'research', label: 'Research & CPD', shortLabel: 'Research', description: '150-seat Conference Hall, CMEs, Workshops & Research' },
  { id: 'news', label: 'News & Events', shortLabel: 'News & Events', description: '83+ campus chronicles, workshops & celebrations' },
  { id: 'outreach', label: 'Community Outreach', shortLabel: 'Outreach', description: '21+ NSS camps, rural screenings & 2,500+ beneficiaries' },
  { id: 'alumni', label: 'Alumni', shortLabel: 'Alumni', description: 'Global alumni network & registration portal' },
  { id: 'contact', label: 'Contact Us & Location', shortLabel: 'Contact Us', description: 'Mangaldas Nagar Guntur campus, map & enquiry desk' },
];

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  imageCaption: string;
  titleAccent: string;
  ctaLabel: string;
  ctaPage: PageId;
}

export interface ProgramItem {
  id: 'bpt' | 'mpt';
  code: string;
  title: string;
  duration: string;
  tagLine: string;
  summary: string;
  highlights: string[];
  specialties?: {
    name: string;
    focus: string;
  }[];
  image: string;
  secondaryImage: string;
}

export const INSTITUTION_DETAILS = {
  about: 'A premier institution committed to excellence in physiotherapy education, clinical training & research. Affiliated to Dr. NTR University of Health Sciences, Vijayawada. SIMS has been shaping competent and compassionate physiotherapy professionals for over three decades.',
  why: [
    'Three decades of academic excellence.',
    'Clinical & practical hands-on learning opportunities.',
    'Advanced laboratories as per NCAHP guidelines.',
    'Member institute of CPD UK & Strategic collaboration with IIT-Bombay.',
    'Academic & Professional growth.',
    'Global Alumni Network.',
  ],
  emergingSpecialties: ['Obstetrics and Gynaecology', 'Paediatrics', 'Oncology', 'Community Based Rehabilitation'],
  clinical: [
    'Hands-on training at renowned hospitals including Government General Hospital, Guntur.',
    'Ramesh Multi Speciality & Super Speciality Hospital, Guntur.',
    'KIMS Srikara Super Speciality Hospital, Guntur.',
    'Our own Physiotherapy Out Patient Department with 50+ patients per day.',
    'SIMS Child Development Centre (CDC) with about 4–6 patients daily.',
  ],
  infrastructure: [
    'Smart classrooms for UG & PG programs.',
    'Fully equipped Anatomy and Physiology labs.',
    'Advanced Electrotherapy & Exercise Therapy labs.',
    'Musculo-Skeletal & Sports lab.',
    'Paediatrics lab.',
    'Well stocked library.',
  ],
};

export interface FacilityItem {
  id: string;
  title: string;
  kicker: string;
  description: string;
  highlights: string[];
  images: { src: string; caption: string }[];
}

export interface CpdWorkshop {
  sl: number;
  name: string;
  resourcePerson: string;
  date: string;
}

export interface NewsItem {
  id: string;
  title: string;
  dateLabel: string;
  category: '2026 Highlights' | 'Workshops & CMEs' | 'Community Outreach & NSS';
  summary: string;
  image: string;
  gallery?: string[];
}

export interface ApprovalItem {
  name: string;
  shortName: string;
  logo: string;
}

export interface SisterInstitution {
  name: string;
  focus: string;
  url: string;
}

export interface TestimonialItem {
  name: string;
  batch: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SIMS_CREST_LOGO = '/assets/sims/branding/sims-crest.webp';

export const PAGE_BANNERS: Record<Exclude<PageId, 'home'>, string> = {
  about: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg',
  programs: '/assets/sims/physio/8342cb8b1b7511b7df111c52a9e1d4f8.jpg',
  infrastructure: '/assets/sims/physio/16989369942.jpg',
  admissions: '/assets/sims/physio/3a838d34fd1c6da50b3c985885777014.jpg',
  results: '/assets/sims/physio/abb73f7d90044cfa84a168d79d73faf7.jpg',
  placements: '/assets/sims/physio/707bc0df2b7f8481b3d2e9d018e0a3ee.jpg',
  mous: '/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png',
  research: '/assets/sims/physio/3d74cfa753450ca6f2c2e92eebbf7e48.jpg',
  news: '/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg',
  outreach: '/assets/sims/physio/b976ff1f5f469d1ef71adffdd56e5166.jpg',
  alumni: '/assets/sims/physio/28c228b62b7fedb6a97da4368b701ac0.jpg',
  contact: '/assets/sims/physio/2bba2637d0b0209edd645ddacb068332.jpg',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'excellence',
    kicker: 'Established 1996 · First Physiotherapy College in Andhra Pradesh',
    title: 'Transforming Lives through Physiotherapy Excellence',
    titleAccent: 'Excellence',
    subtitle: 'Empowering Movement, Restoring Hope — Three decades of clinical mastery, evidence-based education, and compassionate healthcare leadership in Guntur.',
    image: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg',
    imageCaption: 'B.R. Prasad Block, SIMS College of Physiotherapy',
    ctaLabel: 'Explore Programs',
    ctaPage: 'programs',
  },
  {
    id: 'mpt',
    kicker: 'Postgraduate Mastery · First College in AP to Introduce MPT',
    title: 'Elevate Your Career with a Master of Physiotherapy',
    titleAccent: 'Master of Physiotherapy',
    subtitle: 'Two-year specialized clinical and research training across Orthopaedics, Neurology, Cardiovascular & Pulmonary Sciences, and Sports Medicine.',
    image: '/assets/sims/physio/8fab98807f994b494ad943853468f7bd.jpg',
    imageCaption: 'Advanced Postgraduate Clinical Practice',
    ctaLabel: 'View MPT Specialties',
    ctaPage: 'programs',
  },
  {
    id: 'clinical',
    kicker: 'Clinical Training from Year 2 · SAAP & UCHVAS Partnerships',
    title: 'Hands-On Rehabilitation & Diagnostic Precision',
    titleAccent: 'Diagnostic Precision',
    subtitle: 'Equipped with state-first Pheezee portable EMG, Low-Level Laser Therapy, Long Wave Diathermy, D-Trac segmental traction, and Body-Support Gait Trainers.',
    image: '/assets/sims/physio/95aa9a63acf7ca36c73e92c44aa67b6f.jpg',
    imageCaption: 'Hands-On Rehabilitation & Patient Care',
    ctaLabel: 'Tour Infrastructure',
    ctaPage: 'infrastructure',
  },
  {
    id: 'nirf',
    kicker: 'Institutional Transparency · Dr. NTRUHS Affiliated',
    title: 'Academic Distinction, Research & Global Placements',
    titleAccent: 'Global Placements',
    subtitle: 'NIRF sanctioned intake, IPR & consultancy initiatives, sustainable living practices, and 250+ graduates placed in premier hospitals and global Masters programs.',
    image: '/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg',
    imageCaption: 'Graduation Day · Building Global Careers',
    ctaLabel: 'Results & NIRF',
    ctaPage: 'results',
  },
];

export const KEY_METRICS = [
  { value: 1996, suffix: '', label: 'Established in Guntur', detail: 'First Physiotherapy College in AP', isYear: true },
  { value: 50, suffix: '+', label: 'Daily OPD Patients', detail: 'SIMS Physiotherapy Out Patient Department', isYear: false },
  { value: 4, suffix: '–6', label: 'Daily CDC Patients', detail: 'Approximately, at the Child Development Centre', isYear: false },
  { value: 2, suffix: ' Years', label: 'MPT Program', detail: 'Postgraduate physiotherapy study', isYear: false },
];

export const ABOUT_TABS = [
  {
    id: 'about',
    index: '01',
    title: 'About SIMS',
    heading: 'Three Decades of Flag-Bearing Physiotherapy Education',
    image: '/assets/sims/physio/c9244dd0be8d10cbfaf3887640b8befb.png',
    paragraphs: [
      INSTITUTION_DETAILS.about,
      'SIMS College of Physiotherapy is a value-based, vibrant, innovative, and experienced educational institution established almost three decades ago. The college had a modest beginning in the year 1996, making it the first physiotherapy college in Andhra Pradesh and has always been a flag bearer of physiotherapy education since then.',
      'The reputation of SIMS College of Physiotherapy is renowned for its excellence in academics and in providing the essential support to each of its students at every level. In all these years, the institution is termed successful not only in achieving academic excellence but also in inculcating values-based education—transforming students into world-class professionals and responsible citizens who can withstand real-time life challenges.',
    ],
  },
  {
    id: 'vision',
    index: '02',
    title: 'Vision & Mission',
    heading: 'Think Global and Act Local — Building an International Platform',
    image: '/assets/sims/physio/c9ba5280224662dd54c8d42df3ceb185.png',
    paragraphs: [
      'Our College of Physiotherapy has already set a benchmark in physiotherapy education within the state and the country. Now we are set to raise the bar and create a global benchmark in physiotherapy education, with our core value remaining constant: to bring the best out of each and every student and to become a centre of excellence for physiotherapy education.',
      'Working on our goal of creating a global footprint in physiotherapy education, we are implementing strategies to collaborate with universities overseas—facilitating student exchange, furthering evidence-based practice, and understanding healthcare governance across multiple systems. Our motto is to "Think global and act local", breaking cultural and financial barriers through national and international collaborative partnerships.',
    ],
  },
  {
    id: 'why-physio',
    index: '03',
    title: 'Why Physiotherapy?',
    heading: 'An Integral Pillar of Intensive, Preventive & Rehabilitative Health',
    image: '/assets/sims/physio/bc7b04707eb385c61b1ca44bf86bf4cf.png',
    paragraphs: [
      'Physiotherapy is a profession as variant as its diverse clientele and is an integral component of global health. It has long been a centre pillar to recovery in intensive care units (ICUs), clinics, and private practices—regaining renewed global recognition for respiratory therapy and rehabilitation during and after the Covid-19 pandemic.',
      'Physiotherapists drive optimal outcomes across orthopaedic rehabilitation, neurological rehabilitation, cardiovascular & pulmonary rehabilitation, sports injuries, mental health, non-communicable disease management through tailored exercise prescription and lifestyle modification, geriatric rehabilitation and healthy aging, and women’s health—while serving as community screeners, health advocates, and active policy contributors.',
    ],
  },
  {
    id: 'why-sims',
    index: '04',
    title: 'Why Choose SIMS?',
    heading: 'Holistic Learning Backed by Research & Experienced Faculty',
    image: '/assets/sims/physio/a1e99abe6f9092f5c532cee7724031da.jpg',
    paragraphs: [
      'SIMS College of Physiotherapy offers excellent clinical infrastructure alongside experienced faculty who are trained periodically through Faculty Development Programs (FDPs)—including research writing sessions with AIIMS Mangalagiri—to stay abreast of clinical innovations.',
      'With special emphasis on Research and Evidence-Based Physiotherapy Practices and a state-of-the-art Library housing thousands of books and specialty journals, education at SIMS is holistic—nurturing creativity, innovation, and participatory learning both inside and outside the classroom.',
    ],
  },
];

export const QUALITY_POLICY = {
  title: 'Quality Policy & Institutional Objectives',
  isoNote: 'ISO 9001:2008 Certified Quality Management Standards',
  objectives: [
    'Maintain the highest academic standards aligned with Dr. NTR University of Health Sciences (Dr. NTRUHS) and Indian Association of Physiotherapists (IAP) guidelines.',
    'Provide supervised clinical exposure starting from the 2nd year of BPT across hospitals, SAAP sports arenas, UCHVAS transitional care, geriatric homes, and oncology centers.',
    'Advance evidence-based physiotherapy research, IPR awareness, and continuous professional development (CPD) through workshops, CMEs, and global MoUs.',
    'Serve rural and underprivileged communities across Guntur district through structured NSS drives, health screenings, and preventive rehabilitation camps.',
  ],
};

export const FOUNDER_DATA = {
  name: 'Late Ln. B.R. Prasad',
  role: 'Founder, SIMS Group of Institutions (Est. 1978)',
  quote: 'A man who thinks of a week raises grass. A man who thinks of a year plants trees. A man who thinks of generations establishes educational institutions.',
  portrait: '/assets/sims/main/a57a45cab7df913e720fc85302108b90.jpg',
  story: [
    'Every significant breakthrough owes its birth to somebody with undaunted belief and dedication. For SIMS, that visionary was Late Ln. B.R. Prasad, who began his career modestly as an ITI Diesel Mechanic before founding his own Indian ITI and Asian ITI.',
    'Stepping forward into healthcare education, he launched the SIMS Nursing Institute and nurtured it into a multidisciplinary group of premier colleges across Pharmacy, Physiotherapy, Nursing, Education, and Life Sciences. An active Lions Club leader who served as Vice Governor-elect, he believed educating people is the truest foundation for building a developed nation.',
  ],
  journey: [
    { year: '1978', title: 'Founding Vision', description: 'Late Ln. B.R. Prasad began as an ITI Diesel Mechanic before founding Indian and Asian ITI.' },
    { title: 'Healthcare Expansion', description: 'He launched SIMS Nursing Institute, marking the group’s entry into healthcare education.' },
    { year: '1996', title: 'Physiotherapy Education', description: 'SIMS College of Physiotherapy opened as the first physiotherapy college in Andhra Pradesh.' },
    { title: 'Multidisciplinary Legacy', description: 'The group grew across Pharmacy, Physiotherapy, Nursing, Education and Life Sciences.' },
    { title: 'Community Leadership', description: 'As a Lions Club leader and Vice Governor-elect, he believed education was the foundation of a developed nation.' },
  ],
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'bpt',
    code: 'Undergraduate · 5 Years',
    title: 'Bachelor of Physiotherapy (BPT)',
    duration: '4 Years Academic + 1 Year of Clinical Internship',
    tagLine: 'Clinical training starts from the 2nd year across hospitals, sports academies, and community setups.',
    summary: 'We take pride in offering the Bachelor of Physiotherapy (BPT) Degree delivered with the aim to transform aspiring students into skilled, ethical physiotherapy professionals. Getting a Bachelor Degree from SIMS is a comprehensive and rewarding clinical endeavor.',
    highlights: [
      '4 years of academic study followed by 1 year of clinical internship',
      'Eligibility: 10+2 with Bi.PC',
      'Early clinical training introduced right from the 2nd academic year',
      'Sports Physiotherapy postings at SAAP (Sports Authority of Andhra Pradesh)',
      'Advanced Transitional Care & Neuro-Rehabilitation at UCHVAS',
      'Geriatric Rehabilitation centers & Oncology Rehabilitation setups',
      'Rural & Urban Community Health Screening camps across Guntur district',
    ],
    image: '/assets/sims/physio/9cd7152f940b479bc52487ea73e11702.jpg',
    secondaryImage: '/assets/sims/physio/dd8a7294d7f5ccc738718be5f4cde2c0.jpg',
  },
  {
    id: 'mpt',
    code: 'Postgraduate · 2 Years',
    title: 'Master of Physiotherapy (MPT)',
    duration: '2 Years Full-Time Postgraduate Specialization',
    tagLine: 'First college in the state of Andhra Pradesh to introduce Masters in Physiotherapy.',
    summary: 'Focused on developing advanced clinical skills, theoretical understanding, and independent research capabilities to prepare graduates for leadership in clinical practice, hospital departments, academia, and international licensure.',
    highlights: [
      'Eligibility: BPT with a minimum of 55%',
      'First college in Andhra Pradesh to introduce Masters in Physiotherapy',
      'Specialized clinical training across four core postgraduate tracks',
      'Research mentorship in lifestyle disorders, stroke, sports & manual therapy',
      '150-seat Conference Hall for CMEs, paper presentations & international seminars',
      'Continuing Professional Development with NOI Group (Australia) & IIT Bombay SINE',
    ],
    specialties: [
      {
        name: 'MPT in Orthopaedics',
        focus: 'Advanced musculoskeletal assessment, spinal mobilization, post-arthroplasty & trauma rehabilitation, and evidence-based manual therapy.',
      },
      {
        name: 'MPT in Neurology',
        focus: 'Neuro-developmental therapy, stroke & coma stimulation protocols, cerebral palsy gait training, and EMG-guided neuro-rehabilitation.',
      },
      {
        name: 'MPT in Cardiovascular & Pulmonary Sciences',
        focus: 'ICU cardiopulmonary physiotherapy, post-CABG cardiac rehabilitation, airway clearance techniques, and pulmonary endurance conditioning.',
      },
      {
        name: 'MPT in Sports Medicine',
        focus: 'On-field injury prevention, biomechanical screening, kinesiotaping, athletic return-to-play protocols & SAAP sports center exposure.',
      },
    ],
    image: '/assets/sims/physio/477a108bb41baac3c8795cba44e3778b.png',
    secondaryImage: '/assets/sims/physio/95aa9a63acf7ca36c73e92c44aa67b6f.jpg',
  },
];

export const QUICK_EXPLORE_CARDS: {
  title: string;
  subtitle: string;
  page: PageId;
  iconSrc?: string;
}[] = [
  {
    title: 'Infrastructure',
    subtitle: 'OPD, Electrotherapy & Gait Labs',
    page: 'infrastructure',
    iconSrc: '/assets/sims/physio/29cb441b952b3672283c58e58fc28368.svg',
  },
  {
    title: 'Results & Distinctions',
    subtitle: 'University Academic Honors',
    page: 'results',
    iconSrc: '/assets/sims/physio/1a01e44d0854aaa4c9edc3d7dc3a665f.png',
  },
  {
    title: 'Central Library',
    subtitle: 'Thousands of Volumes & Journals',
    page: 'infrastructure',
    iconSrc: '/assets/sims/physio/f93f8e43aa69c5e3dad2a9231351fc4a.png',
  },
  {
    title: 'Placements',
    subtitle: '150+ Hospitals & 100+ Global MS',
    page: 'placements',
    iconSrc: '/assets/sims/physio/52b54ac896eabfef53ef41c1de279406.png',
  },
  {
    title: 'NIRF Disclosures',
    subtitle: 'Sanctioned Intake, IPR & Sustainability',
    page: 'results',
  },
];

export const DISTINCTION_RECORDS = [
  { year: '2021 – 2022', title: 'Distinctions in the Academic Year 2021–2022', url: 'https://www.physiotherapy.simscollege.ac.in/images/adf0a8a14bfd3496a110edf3897b52cd.pdf' },
  { year: '2020 – 2021', title: 'Distinctions in the Academic Year 2020–2021', url: 'https://www.physiotherapy.simscollege.ac.in/images/1b79d6a581ecca4d385566e6c94bacf2.pdf' },
  { year: '2019 – 2020', title: 'Distinctions in the Academic Year 2019–2020', url: 'https://www.physiotherapy.simscollege.ac.in/images/4f8f837ee6194e75830c99cb587c532f.pdf' },
  { year: '2018 – 2019', title: 'Distinctions in the Academic Year 2018–2019', url: 'https://www.physiotherapy.simscollege.ac.in/images/a345be7235ae3f164a6a97b8bbdff244.pdf' },
];

export const NIRF_DISCLOSURES = {
  driveUrl: 'https://drive.google.com/file/d/17THGrumVPrWazsFCKhcTc462a2LARmq1/view?usp=drive_link',
  pdfUrl: 'https://www.physiotherapy.simscollege.ac.in/images/1a3a018a8de49574820eef48891162f8.pdf',
  highlights: [
    'NIRF Sanctioned (Approved) Intake Details',
    'IPR & Sponsored Research Project Records',
    'Consultancy Project Details',
    'PCS Facilities & Barrier-Free Campus Accessibility',
    'Sustainability Details & Sustainable Living Practices',
    'Qualified Faculty & Academic Leadership Profiles',
  ],
};

export const FACILITIES: FacilityItem[] = [
  {
    id: 'opd',
    title: 'OPD Infrastructure',
    kicker: 'Live Patient Care & Clinical Assessment',
    description: 'We have a well-equipped Out-Patient Department (OPD) along with Electrotherapy, Exercise Therapy, and Anatomy & Physiology labs where undergraduate and postgraduate trainees conduct supervised patient intake, screening, and rehabilitation.',
    highlights: [
      'Daily patient intake, vitals screening & functional diagnosis',
      'Dedicated cubicles for orthopaedics, neuro & cardiopulmonary rehab',
      'Community outreach & patient education programs for chronic conditions',
      'Direct clinical supervision by experienced faculty physiotherapists',
    ],
    images: [
      { src: '/assets/sims/physio/170012840916989370131.jpg', caption: 'OPD Patient Registration & Clinical Vitals Assessment' },
      { src: '/assets/sims/physio/dd8a7294d7f5ccc738718be5f4cde2c0.jpg', caption: 'Faculty-Supervised Clinical Evaluation in OPD' },
    ],
  },
  {
    id: 'electrotherapy',
    title: 'Electrotherapy Lab',
    kicker: 'First of Its Kind in the Entire State',
    description: 'First of its kind in the entire state of Andhra Pradesh with advanced equipment including portable EMG device (Pheezee), Low-Level Laser Therapy (LLLT), Long Wave Diathermy, and D-Trac Traction Couch that gives segmental traction unlike conventional traction where individual segments are not pulled.',
    highlights: [
      'Portable EMG Device (Pheezee) for biofeedback & muscle assessment',
      'Low-Level Laser Therapy (LLLT) for tissue healing & pain modulation',
      'Long Wave Diathermy, IFT & Therapeutic Ultrasound stations',
      'D-Trac Segmental Traction Couch targeting individual vertebral segments',
    ],
    images: [
      { src: '/assets/sims/physio/16989370132.jpg', caption: 'Portable EMG & Range-of-Motion Diagnostic Kit' },
      { src: '/assets/sims/physio/16989370133.jpg', caption: 'D-Trac Segmental Cervical & Lumbar Traction Couch' },
      { src: '/assets/sims/main/1756784457ab1_0000_APPU4101.jpg', caption: 'Low-Level Laser Therapy (LLLT) Clinical Demonstration' },
      { src: '/assets/sims/physio/16989369942.jpg', caption: 'Electrotherapy Modalities & Therapeutic Ultrasound Station' },
    ],
  },
  {
    id: 'exercise',
    title: 'Exercise Therapy Lab',
    kicker: 'Neuro, Ortho, Sports & Lifestyle Rehab',
    description: 'The department serves to improve the fitness of patients and allow them to perform therapeutic exercises across musculoskeletal, neurological, sports, and cardiorespiratory conditions—equipped with Body Support Treadmill, units to rehabilitate stroke patients and children with cerebral palsy, gait training, and lifestyle modification programs for DM, HTN, Obesity & Women’s Health.',
    highlights: [
      'Body-Weight Support Treadmill & Gait Training Units',
      'Specialized neuro-rehabilitation for stroke & cerebral palsy',
      'Musculoskeletal, sports & cardiorespiratory exercise prescription',
      'Lifestyle modification exercise programs for Diabetes, Hypertension, Obesity & Women’s Health',
    ],
    images: [
      { src: '/assets/sims/physio/16989369941.jpg', caption: 'Body-Weight Support Treadmill & Gait Trainer in Action' },
      { src: '/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png', caption: 'Spinal Mobilization & Manual Therapy Clinical Training' },
      { src: '/assets/sims/physio/16989369943.jpg', caption: 'Therapeutic Exercise & Rehabilitation Bay' },
      { src: '/assets/sims/physio/16989369944.jpg', caption: 'Supervised Clinical Exercise & Mobility Practice' },
    ],
  },
  {
    id: 'anatomy',
    title: 'Anatomy & Physiology Labs',
    kicker: 'Maintained Strictly as per Dr. NTRUHS Norms',
    description: 'Besides Electrotherapy and Exercise Therapy, the Institute maintains a comprehensive Anatomy Museum and Human Physiology Lab built strictly in accordance with Dr. NTR University of Health Sciences (Dr. NTRUHS) norms.',
    highlights: [
      'Anatomy Museum with osteology specimens & anatomical models',
      'Human Physiology & Spirometry Assessment Stations',
      'Maintained strictly per Dr. NTRUHS university norms',
      '150-Seat Audio-Visual Conference & Seminar Hall',
    ],
    images: [
      { src: '/assets/sims/main/1756784084gal3_0000_APPU4389.jpg', caption: 'Pre-Clinical Health & Nutrition Demonstration Session' },
      { src: '/assets/sims/main/1756784084gal3_0002_APPU4330.jpg', caption: 'Applied Clinical Physiology & Nutrition Practical' },
      { src: '/assets/sims/main/1756784457ab1_0001_APPU4548.jpg', caption: 'Undergraduate Academic Lecture & Seminar Classroom' },
    ],
  },
  {
    id: 'library',
    title: 'Central Library',
    kicker: 'Thousands of Physiotherapy Volumes & Journals',
    description: 'SIMS College of Physiotherapy houses thousands of volumes of textbooks, monographs, and specialty national and international journals in the field of physiotherapy, supporting undergraduate, postgraduate, and faculty research.',
    highlights: [
      'Thousands of volumes across all physiotherapy specialties',
      'National & international peer-reviewed rehabilitation journals',
      'Spacious reading & study hall for UG & PG scholars',
      'Research & dissertation reference archive',
    ],
    images: [
      { src: '/assets/sims/physio/169651319942.jpg', caption: 'Central Physiotherapy Library Reading Hall' },
      { src: '/assets/sims/physio/169651319943.jpg', caption: 'Reference & Specialty Book Stacks' },
      { src: '/assets/sims/physio/169651319944.jpg', caption: 'Library Study & Journal Section' },
      { src: '/assets/sims/physio/169651320045.jpg', caption: 'Faculty & Postgraduate Research Desk Zone' },
      { src: '/assets/sims/physio/169651320046.jpg', caption: 'Digital Catalogue & Periodicals Desk' },
    ],
  },
];

export const MOUS = [
  {
    partner: 'ISO 9001:2008 Certified',
    type: 'Quality Management & Standards',
    description: 'Certified to ISO 9001:2008 quality and institutional governance standards, ensuring structured academic delivery, clinical safety, and continuous student mentorship.',
  },
  {
    partner: 'NOI Group, Australia',
    type: 'International CPD Collaboration',
    description: 'MoU with the Neuro Orthopaedic Institute (NOI Group), Australia, to deliver internationally recognized Continuing Professional Development (CPD) courses and pain science training.',
  },
  {
    partner: 'UCHVAS Transitional Care',
    type: 'Clinical Externship Partner',
    description: 'MoU with UCHVAS—an advanced transitional care and rehabilitation centre—offering supervised clinical externships in Neurology, Cardiopulmonary, and Oncology Rehabilitation.',
  },
  {
    partner: 'SINE — IIT Bombay',
    type: 'Innovation & Entrepreneurship MoU',
    description: 'MoU with the Society for Innovation and Entrepreneurship (SINE), IIT Bombay, empowering physiotherapy faculty and students to build assistive devices and healthcare startups.',
  },
  {
    partner: 'Lifespark Technologies',
    type: 'Neuro-Rehab Health-Tech MoU',
    description: 'Industry partnership with Lifespark Technologies to collaborate on clinical testing, wearable neuro-rehabilitation technology, and student exposure to biomedical innovation.',
  },
  {
    partner: 'Acharya Nagarjuna University (ANU)',
    type: 'Sports Physiotherapy MoU',
    description: 'Sports physiotherapy and wellness collaboration with Acharya Nagarjuna University supporting athletic screening, on-field sports injury management, and yoga outreach.',
  },
];

export const RESEARCH_DOMAINS = [
  'Diabetes Mellitus (DM)',
  'Hypertension (HTN)',
  'Oncology & Cancer Rehabilitation',
  'Women’s Health & Pelvic Rehab',
  'Obesity & Lifestyle Modification',
  'Manual Therapy & Spine Care',
  'Sports Injuries & Return-to-Play',
  'Hand & Upper-Limb Rehabilitation',
  'Stroke & Neuro-Rehabilitation',
  'Pulmonary & ICU Rehabilitation',
];

export const CPD_WORKSHOPS: CpdWorkshop[] = [
  { sl: 1, name: 'EMG (Electromyography) Workshop', resourcePerson: 'Dr. Vijay Bathina', date: '11–12 May 2023' },
  { sl: 2, name: 'Mobilisation of Neuro-Immune System (MONIS) Workshop', resourcePerson: 'Dr. Prakkash R Sharof', date: '24–25 Jun 2023' },
  { sl: 3, name: 'Kinesiotaping Workshop', resourcePerson: 'Dr. Subhanjan Das', date: '20–21 Jul 2022' },
  { sl: 4, name: 'BLS (Basic Life Support) Workshop', resourcePerson: 'IIMR Cochin', date: '22–23 Sep 2022' },
  { sl: 5, name: 'Oncology Awareness CME', resourcePerson: 'Dr. Mahathi (Oncologist)', date: '07 Nov 2022' },
  { sl: 6, name: 'Arthritis Management CME', resourcePerson: 'Dr. S.S.V. Ramana & Dr. Ashok Kumar', date: '08 Sep 2022' },
  { sl: 7, name: 'National Mental Health Week / CME', resourcePerson: 'Dr. Srilakshmi', date: '06 Oct 2022' },
  { sl: 8, name: 'Canada Immigration Seminar', resourcePerson: 'Dr. P. Goutham', date: '21 Aug 2021' },
  { sl: 9, name: 'Coma Stimulation Workshop', resourcePerson: 'Dr. Vijay Bathina', date: '20 Feb 2020' },
];

export const PLACEMENT_PARTNERS = [
  'Apollo Hospitals',
  'Yashoda Hospitals',
  'Srikara Hospitals',
  'Manipal Hospitals',
  'Citizens Hospitals',
  'V-Care Clinics',
  'Talwalkars',
  'UCHVAS Transitional Care Centre',
  'Leading Medical Coding Firms',
];

export const GLOBAL_DESTINATIONS = [
  'U.S.A', 'Canada', 'United Kingdom', 'Australia', 'Europe',
  'Dubai', 'Abu Dhabi', 'Oman', 'Singapore', 'Malaysia',
];

export const APPROVALS: ApprovalItem[] = [
  { name: 'Indian Association of Physiotherapists', shortName: 'IAP', logo: '/assets/sims/main/1756786127INDIAN_ASSOCIATE_OF_PHYSIOTHERAPIST_LOGO.jpg' },
  { name: 'Dr. NTR University of Health Sciences', shortName: 'Dr. NTRUHS', logo: '/assets/sims/main/1756786127NTR_UNIVERSITY_LOGO.png' },
  { name: 'Government of Andhra Pradesh', shortName: 'AP State Govt', logo: '/assets/sims/main/1756786127AP_STATE_GOVERNMENT_LOGO.jpg' },
  { name: 'Acharya Nagarjuna University', shortName: 'ANU Guntur', logo: '/assets/sims/main/1756786127ANU_LOGO.jpg' },
  { name: 'All India Council for Technical Education', shortName: 'AICTE', logo: '/assets/sims/main/1756786127AICTE_LOGO.jpg' },
  { name: 'Pharmacy Council of India', shortName: 'PCI', logo: '/assets/sims/main/1756786127PCI_LOGO.jpg' },
  { name: 'Indian Nursing Council', shortName: 'INC', logo: '/assets/sims/main/1756786127INC_LOGO.jpg' },
  { name: 'Andhra Pradesh Nurses & Midwives Council', shortName: 'APNMC', logo: '/assets/sims/main/1756786127APNMC1.jpg' },
  { name: 'Board of Intermediate Education', shortName: 'BIE AP', logo: '/assets/sims/main/1756786127BOARD_OF_INTERMEDIATE_EDUCATION_LOGO.jpg' },
];

export const SISTER_INSTITUTIONS: SisterInstitution[] = [
  { name: 'SIMS College of Physiotherapy', focus: 'BPT & MPT · Guntur (Est. 1996)', url: 'https://www.physiotherapy.simscollege.ac.in/' },
  { name: 'KSIMS College of Physiotherapy', focus: 'Physiotherapy · Kakinada Campus', url: 'http://kakinada.simscollege.ac.in/' },
  { name: 'SIMS College of Pharmacy', focus: 'B.Pharm, M.Pharm & Pharm.D', url: 'http://pharmacy.simscollege.ac.in/' },
  { name: 'SIMS College of Nursing', focus: 'B.Sc & M.Sc Nursing Sciences', url: 'http://nursing.simscollege.ac.in/' },
  { name: 'SIMS College of Life Sciences', focus: 'Biotechnology & Allied Health', url: 'http://lifesciences.simscollege.ac.in/' },
  { name: 'SIMS College of Education', focus: 'Teacher Education & Pedagogy', url: 'http://education.simscollege.ac.in/' },
  { name: 'Aswini College of Nursing', focus: 'Clinical Nursing Excellence', url: 'http://aswini.simscollege.ac.in/' },
  { name: 'Swamy School of Nursing', focus: 'GNM & Community Nursing', url: 'https://www.swamy.simscollege.ac.in/' },
];

export const LEADERSHIP_TEAM = [
  {
    name: 'Dr. B. Siva Sireesha',
    role: 'Secretary & Correspondent, SIMS Institutions',
    note: 'Stewarding institutional growth, national outreach initiatives, and interdisciplinary excellence across all eight SIMS campuses.',
  },
  {
    name: 'Dr. Christie Kiran Gotru (PT)',
    role: 'Principal, SIMS College of Physiotherapy',
    note: 'Championing preventive NCD care, evidence-based clinical curriculum, faculty development, and global academic partnerships.',
  },
  {
    name: 'Clinical & Teaching Faculty',
    role: 'Professors, Asst. Professors & Coordinators',
    note: 'Including Dr. Sai Priyanka Nerusu (PT), Dr. Roshni (PT), Dr. Nagendra, Dr. Satya Haveela, Dr. Alekhya, Dr. Divya, Dr. Harsha, Dr. Pooja (DFAP), and Dr. Sriharika.',
  },
];

export const NEWS_EVENTS: NewsItem[] = [
  {
    id: 'grad-2026',
    title: 'Graduation Day — 2026',
    dateLabel: 'November 2026',
    category: '2026 Highlights',
    summary: 'Convocation ceremony celebrating graduating physiotherapists with faculty, academic dignitaries, and leadership on stage at SIMS Institutions.',
    image: '/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg',
    gallery: [
      '/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg',
      '/assets/sims/physio/1794209095WhatsApp_Image_2026-11-05_at_10.36.34_AM.jpeg',
      '/assets/sims/physio/1794209095WhatsApp_Image_2026-11-05_at_10.36.59_AM.jpeg',
    ],
  },
  {
    id: 'heart-2026',
    title: 'World Heart Day — 2026',
    dateLabel: '29 September 2026',
    category: '2026 Highlights',
    summary: '"Don’t Miss A Beat" E-Poster competition and cardiovascular physiotherapy awareness program hosted at Mangaldas Nagar campus.',
    image: '/assets/sims/physio/e481045741442b2bc60756829926cd58.jpeg',
    gallery: [
      '/assets/sims/physio/e481045741442b2bc60756829926cd58.jpeg',
      '/assets/sims/physio/1790935209WhatsApp_Image_2026-09-29_at_3.47.33_PM.jpeg',
    ],
  },
  {
    id: 'wpt-2026',
    title: 'World Physiotherapy Day — 2026',
    dateLabel: '08 September 2026',
    category: '2026 Highlights',
    summary: 'Public awareness rally and clinical outreach focusing on prevention, management, and rehabilitation of cardiovascular diseases and stroke.',
    image: '/assets/sims/physio/d698d410a564e554f9defd5f10677c82.jpeg',
    gallery: [
      '/assets/sims/physio/d698d410a564e554f9defd5f10677c82.jpeg',
      '/assets/sims/physio/1789189912WhatsApp_Image_2026-09-12_at_10.30.02_AM.jpeg',
      '/assets/sims/physio/1789189912WhatsApp_Image_2026-09-12_at_10.32.21_AM.jpeg',
    ],
  },
  {
    id: 'breast-cancer-2026',
    title: 'Breast Cancer Rehabilitation Workshop — 2026',
    dateLabel: '17 February 2026',
    category: 'Workshops & CMEs',
    summary: 'Specialized oncology physiotherapy workshop covering post-mastectomy lymphedema management, shoulder mobility, and survivorship wellness.',
    image: '/assets/sims/physio/02bf3eaed8afc8254908047c40c9cb5b.jpeg',
  },
  {
    id: 'cygnus-2025',
    title: 'CYGNUS Cultural Fest & Six-Echoes Band Launch',
    dateLabel: '2025–2026 Session',
    category: '2026 Highlights',
    summary: 'Annual inter-collegiate cultural festival featuring vibrant student performances and the debut of SIMS student band Six-Echoes.',
    image: '/assets/sims/physio/da72ade1cf23c6a5d4c2418e80c52609.jpg',
  },
  {
    id: 'sankranthi-2026',
    title: 'Sankranthi Sambaralu — 2026',
    dateLabel: 'January 2026',
    category: '2026 Highlights',
    summary: 'Traditional harvest celebrations bringing together students from over 20 Indian states across the SIMS campus.',
    image: '/assets/sims/physio/ded4f296829d703c185898a48838cd10.jpg',
  },
  {
    id: 'unity-march',
    title: 'Sardar @ 150 Unity March & Vande Mataram 150 Years',
    dateLabel: '07 November 2025',
    category: 'Community Outreach & NSS',
    summary: 'Flagged off by Secretary & Correspondent Dr. B. Siva Sireesha alongside Principal Dr. Christie Kiran Gotru and the SIMS NSS Unit.',
    image: '/assets/sims/physio/cbbeda378fcae846f7342a50bfc953c6.jpeg',
  },
  {
    id: 'fdp-aiims',
    title: 'FDP 2025 — Research Writing with AIIMS Mangalagiri',
    dateLabel: '30 July 2025',
    category: 'Workshops & CMEs',
    summary: '"From data to impactful publication" — Faculty Development Program led by Dr. Arti Gupta (AIIMS Mangalagiri) for SIMS faculty.',
    image: '/assets/sims/physio/54ff54af14bf999551b6d963f6531fbc.jpeg',
  },
  {
    id: 'outreach-camps',
    title: 'Rural & Urban Screening Camps (2,500+ Beneficiaries)',
    dateLabel: 'Ongoing Outreach',
    category: 'Community Outreach & NSS',
    summary: 'Free medical & MSK screening camps at Dasaripalem, Venigandla, Manavatha Seva Samstha, Little Sisters of the Poor, and GMC sanitary workers.',
    image: '/assets/sims/physio/17013016051.jpg',
    gallery: [
      '/assets/sims/physio/17013016051.jpg',
      '/assets/sims/physio/17013016052.jpg',
      '/assets/sims/physio/17013016053.jpg',
      '/assets/sims/physio/17013016054.jpg',
      '/assets/sims/physio/17013016818.jpg',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Yarasani Venkatesh',
    batch: 'Alumnus · Batch 2012–2015',
    quote: 'Nice place to learn new things and mingle with students from different states—especially North-Eastern states like Manipur, Nagaland, Sikkim, as well as Uttar Pradesh and Gujarat. You experience diverse cultures, languages, and supportive, well-qualified teaching staff.',
  },
  {
    name: 'Pouleena Reddy',
    batch: 'Student Community · All-India Campus',
    quote: 'One of the best institutions with complete facilities. Students from over 20 states across India acquire their healthcare education at SIMS, guided by well-trained faculty with extensive clinical experience.',
  },
  {
    name: 'Kota Srikanth',
    batch: 'Healthcare Graduate · SIMS Group',
    quote: 'One of the finest institutions for building a disciplined healthcare career, supported by highly qualified clinical staff and an approachable management committed to student success.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'When was SIMS College of Physiotherapy established and which university is it affiliated to?',
    answer: 'SIMS College of Physiotherapy was established in 1996, making it the first physiotherapy college in Andhra Pradesh. It is affiliated to Dr. NTR University of Health Sciences (Dr. NTRUHS) and forms part of the SIMS Group of Institutions founded in 1978.',
  },
  {
    question: 'What is the duration and clinical training structure of the BPT program?',
    answer: 'The Bachelor of Physiotherapy (BPT) spans 5 years, comprising 4 years of academic study and 1 year of clinical internship. Students begin clinical exposure in their 2nd year across SAAP sports facilities, UCHVAS transitional care centers, geriatric homes, oncology rehab setups, and rural/urban screening camps.',
  },
  {
    question: 'What Master of Physiotherapy (MPT) specializations are offered?',
    answer: 'As the first college in Andhra Pradesh to introduce MPT, we offer a 2-year postgraduate degree in four specializations: Orthopaedics, Neurology, Cardiovascular & Pulmonary Sciences, and Sports Medicine.',
  },
  {
    question: 'What are the eligibility criteria for BPT and MPT admissions?',
    answer: 'For BPT, applicants need 10+2 with Bi.PC. For the 2-year MPT program, applicants need a BPT degree with a minimum of 55%. Contact the college to confirm admission details.',
  },
  {
    question: 'Where are SIMS Physiotherapy graduates placed?',
    answer: 'Over the past 5 years, ~150 graduates have been recruited by Apollo, Yashoda, Srikara, Manipal, Citizens, V-Care, Talwalkars, and UCHVAS, while ~100 graduates are pursuing Masters and clinical careers in the USA, UK, Canada, Australia, Europe, Dubai, Abu Dhabi, Oman, Singapore, and Malaysia.',
  },
];

export const CONTACT_INFO = {
  collegeName: 'SIMS College of Physiotherapy',
  address: '8F57+PFG, Guntur – Vijayawada Hwy, Mangaldas Nagar, Guntur, Andhra Pradesh 522509, India',
  phones: ['+91 95814 64444', '+91 98495 03803', '+91 97016 66633'],
  emails: ['physiotherapy@simscollege.ac.in', 'info@simscollege.ac.in'],
  fax: '+91 - 863 - 2321686',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3829.2665908290937!2d80.46112827514096!3d16.309317084405528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a0aafafa0f5bd%3A0xe3838232d225b37d!2sSims%20College%20Of%20Physiotherapy!5e0!3m2!1sen!2sau!4v1699394670618!5m2!1sen!2sau',
};
