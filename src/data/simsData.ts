export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  ctaLabel: string;
  ctaTarget: string;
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
}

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

export const SIMS_CREST_LOGO = '/assets/aistudio/Screenshot_2026-12-17_at_12.47.59_05bd6768.png';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'excellence',
    kicker: 'Established 1996 · First Physiotherapy College in Andhra Pradesh',
    title: 'Transforming Lives through Physiotherapy Excellence',
    subtitle: 'Empowering Movement, Restoring Hope — Three decades of clinical mastery, evidence-based education, and compassionate healthcare leadership in Guntur.',
    image: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg',
    ctaLabel: 'Explore Programs',
    ctaTarget: '#programs',
  },
  {
    id: 'mpt',
    kicker: 'Postgraduate Mastery · First College in AP to Introduce MPT',
    title: 'Elevate Your Career with a Master of Physiotherapy',
    subtitle: 'Two-year specialized clinical and research training across Orthopaedics, Neurology, Cardiovascular & Pulmonary Sciences, and Sports Medicine.',
    image: '/assets/sims/physio/8fab98807f994b494ad943853468f7bd.jpg',
    ctaLabel: 'View MPT Specialties',
    ctaTarget: '#programs',
  },
  {
    id: 'clinical',
    kicker: 'Clinical Training from Year 2 · SAAP & UCHVAS Partnerships',
    title: 'Hands-On Rehabilitation & Diagnostic Precision',
    subtitle: 'Equipped with state-first Pheezee portable EMG, Low-Level Laser Therapy, Long Wave Diathermy, D-Trac segmental traction, and Body-Support Gait Trainers.',
    image: '/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png',
    ctaLabel: 'Tour Clinical Labs',
    ctaTarget: '#facilities',
  },
  {
    id: 'nirf',
    kicker: 'Institutional Transparency · Dr. YSRUHS Affiliated',
    title: 'Academic Distinction, Research & Global Placements',
    subtitle: 'NIRF sanctioned intake, IPR & consultancy initiatives, sustainable campus practices, and 250+ graduates placed in premier hospitals and global Masters programs.',
    image: '/assets/sims/main/1756784457ab1_0000_APPU4101.jpg',
    ctaLabel: 'Admissions Criteria',
    ctaTarget: '#admissions',
  },
];

export const KEY_METRICS = [
  { value: 1996, suffix: '', label: 'Established in Guntur', detail: 'First Physiotherapy College in AP', isYear: true },
  { value: 2500, suffix: '+', label: 'Outreach Beneficiaries', detail: 'Rural & urban rehabilitation camps', isYear: false },
  { value: 150, suffix: '+', label: 'Hospital Placements', detail: 'Top corporate networks (past 5 yrs)', isYear: false },
  { value: 100, suffix: '+', label: 'Global MS Admissions', detail: 'USA, UK, Canada, Australia & UAE', isYear: false },
];

export const ABOUT_TABS = [
  {
    id: 'about',
    index: '01',
    title: 'About SIMS',
    heading: 'Three Decades of Flag-Bearing Physiotherapy Education',
    paragraphs: [
      'SIMS College of Physiotherapy is a value-based, vibrant, innovative, and experienced educational institution established nearly three decades ago. Beginning modestly in 1996, it became the first physiotherapy college in Andhra Pradesh and has remained a flag bearer of physiotherapy education ever since.',
      'Renowned for academic excellence and individualized student mentorship at every stage, the institution prepares compassionate professionals and responsible citizens equipped to meet real-world clinical and healthcare challenges.',
    ],
  },
  {
    id: 'vision',
    index: '02',
    title: 'Vision & Mission',
    heading: 'Think Global and Act Local — Building an International Platform',
    paragraphs: [
      'Having established a benchmark in physiotherapy education across the state and nation, SIMS College of Physiotherapy is advancing toward global collaborations with overseas universities. Our core constant remains unwavering: bringing out the best in every student and operating as a centre of excellence.',
      'Guided by our motto "Think global and act local," we actively foster student exchange, evidence-based practice, and cross-system clinical governance knowledge while breaking cultural and financial barriers through national and international partnerships.',
    ],
  },
  {
    id: 'why-physio',
    index: '03',
    title: 'Why Physiotherapy?',
    heading: 'An Integral Pillar of Intensive, Preventive & Rehabilitative Health',
    paragraphs: [
      'Physiotherapy is central to recovery in Intensive Care Units (ICUs), outpatient clinics, and community health—a role underscored globally through respiratory rehabilitation during and after the Covid-19 pandemic.',
      'Physiotherapists drive optimal outcomes across orthopaedic, neurological, cardiovascular & pulmonary, sports injury, mental health, geriatric healthy aging, women’s health, and non-communicable disease lifestyle modification, while serving as health advocates, screeners, and policy contributors.',
    ],
  },
  {
    id: 'why-sims',
    index: '04',
    title: 'Why Choose SIMS?',
    heading: 'Holistic Learning Backed by Research & Experienced Faculty',
    paragraphs: [
      'SIMS combines modern clinical infrastructure with seasoned faculty who undergo regular Faculty Development Programs (FDPs) — including sessions led by experts from AIIMS Mangalagiri — to stay current with clinical innovations.',
      'With special emphasis on research, evidence-based physiotherapy practice, and a state-of-the-art library housing thousands of books and specialty journals, learning flourishes both inside and outside the classroom.',
    ],
  },
];

export const FOUNDER_DATA = {
  name: 'Late Ln. B.R. Prasad',
  role: 'Founder, SIMS Group of Institutions (Est. 1978)',
  quote: 'A man who thinks of a week raises grass. A man who thinks of a year plants trees. A man who thinks of generations establishes educational institutions.',
  portrait: '/assets/sims/main/a57a45cab7df913e720fc85302108b90.jpg',
  story: [
    'Every significant breakthrough owes its birth to somebody with undaunted belief and dedication. For SIMS, that visionary was Late Ln. B.R. Prasad, who began his career modestly as an ITI Diesel Mechanic before founding his own Indian ITI and Asian ITI.',
    'Stepping forward into healthcare education, he launched the SIMS Nursing Institute and nurtured it into a multidisciplinary group of premier colleges across Pharmacy, Physiotherapy, Nursing, Education, and Life Sciences. An active Lions Club leader who served as Vice Governor-elect, he believed educating people is the truest foundation for building a developed nation.',
  ],
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'bpt',
    code: 'Undergraduate · 4½ Years',
    title: 'Bachelor of Physiotherapy (BPT)',
    duration: '4 Years Academic + 6 Months Compulsory Rotatory Internship',
    tagLine: 'Clinical training starts from the 2nd year across hospitals, sports academies, and community setups.',
    summary: 'Delivered to transform aspiring students into skilled, ethical physiotherapy practitioners, BPT at SIMS pairs foundational medical sciences with early real-patient exposure and compulsory rotatory hospital internship.',
    highlights: [
      'Early clinical immersion beginning in the 2nd academic year',
      'Sports Physiotherapy postings at SAAP (Sports Authority of Andhra Pradesh)',
      'Advanced Transitional Care & Neuro-Rehabilitation at UCHVAS',
      'Geriatric Rehabilitation centers & Oncology Rehabilitation setups',
      'Rural & Urban Community Health Screening camps across Guntur district',
    ],
    image: '/assets/sims/physio/dd8a7294d7f5ccc738718be5f4cde2c0.jpg',
  },
  {
    id: 'mpt',
    code: 'Postgraduate · 2 Years',
    title: 'Master of Physiotherapy (MPT)',
    duration: '2 Years Full-Time Postgraduate Specialization',
    tagLine: 'First college in Andhra Pradesh to introduce Masters in Physiotherapy.',
    summary: 'Designed to cultivate advanced clinical reasoning, specialized manual and electro-diagnostic skills, and independent research capabilities for academic, hospital leadership, and global clinical careers.',
    highlights: [
      'Pioneer postgraduate physiotherapy program in Andhra Pradesh',
      'Research mentorship in lifestyle disorders, stroke, sports & manual therapy',
      '150-seat Conference Hall for CMEs, paper presentations & international seminars',
      'Continuing Professional Development with NOI Group (Australia) & IIT Bombay SINE',
    ],
    specialties: [
      {
        name: 'MPT in Orthopaedics',
        focus: 'Advanced musculoskeletal assessment, spinal mobilization, post-arthroplasty & trauma rehabilitation, and manual therapy.',
      },
      {
        name: 'MPT in Neurology',
        focus: 'Neuro-developmental therapy, stroke & coma stimulation, cerebral palsy gait training, and EMG-guided neuro-rehab.',
      },
      {
        name: 'MPT in Cardiovascular & Pulmonary Sciences',
        focus: 'ICU cardiopulmonary physiotherapy, post-CABG cardiac rehabilitation, airway clearance, and endurance conditioning.',
      },
      {
        name: 'MPT in Sports Medicine',
        focus: 'On-field injury prevention, biomechanical screening, kinesiotaping, athletic return-to-play protocols & SAAP training.',
      },
    ],
    image: '/assets/sims/physio/5da0016efa6b9fa71ee815a8852daff8.png',
  },
];

export const DISTINCTION_RECORDS = [
  { year: '2021 – 2022', title: 'University Academic Distinctions', url: 'https://www.physiotherapy.simscollege.ac.in/images/adf0a8a14bfd3496a110edf3897b52cd.pdf' },
  { year: '2020 – 2021', title: 'University Academic Distinctions', url: 'https://www.physiotherapy.simscollege.ac.in/images/1b79d6a581ecca4d385566e6c94bacf2.pdf' },
  { year: '2019 – 2020', title: 'University Academic Distinctions', url: 'https://www.physiotherapy.simscollege.ac.in/images/4f8f837ee6194e75830c99cb587c532f.pdf' },
  { year: '2018 – 2019', title: 'University Academic Distinctions', url: 'https://www.physiotherapy.simscollege.ac.in/images/a345be7235ae3f164a6a97b8bbdff244.pdf' },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'electrotherapy',
    title: 'Electrotherapy Lab',
    kicker: 'First of Its Kind in the State',
    description: 'First of its kind in the entire state of Andhra Pradesh, equipped with next-generation electro-diagnostic and pain-modulation modalities for precision musculoskeletal and neurological recovery.',
    highlights: [
      'Pheezee Portable EMG & Biofeedback Device',
      'Low-Level Laser Therapy (LLLT) Unit',
      'Long Wave Diathermy & IFT / Ultrasound Therapy',
      'D-Trac Segmental Traction Couch (targets individual vertebral segments)',
    ],
    images: [
      { src: '/assets/sims/physio/16989370132.jpg', caption: 'Pheezee Portable EMG & Range-of-Motion Diagnostic Kit' },
      { src: '/assets/sims/physio/16989370133.jpg', caption: 'D-Trac Segmental Cervical & Lumbar Traction Couch' },
      { src: '/assets/sims/main/1756784457ab1_0000_APPU4101.jpg', caption: 'Low-Level Laser Therapy (LLLT) Clinical Demonstration' },
      { src: '/assets/sims/physio/16989369942.jpg', caption: 'Interferential Therapy (IFT) & Therapeutic Ultrasound Station' },
    ],
  },
  {
    id: 'exercise',
    title: 'Exercise Therapy & Gait Lab',
    kicker: 'Neuro, Ortho & Lifestyle Rehab',
    description: 'Dedicated to restoring functional mobility, strength, and cardiopulmonary fitness across musculoskeletal, neurological, paediatric, sports, and lifestyle conditions including DM, hypertension, obesity, and women’s health.',
    highlights: [
      'Body-Weight Support Treadmill & Gait Trainer',
      'Stroke & Cerebral Palsy Neuro-Rehabilitation Units',
      'Parallel Bars, Suspension Therapy & Balance Stations',
      'Metabolic & Women’s Health Exercise Prescription',
    ],
    images: [
      { src: '/assets/sims/physio/16989369941.jpg', caption: 'Body-Weight Support Treadmill & Gait Trainer in Action' },
      { src: '/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png', caption: 'Spinal Mobilization & Manual Therapy Clinical Training' },
      { src: '/assets/sims/physio/16989369943.jpg', caption: 'Therapeutic Exercise & Rehabilitation Bay' },
      { src: '/assets/sims/physio/16989369944.jpg', caption: 'Supervised Clinical Exercise & Mobility Practice' },
    ],
  },
  {
    id: 'opd',
    title: 'Out-Patient Department (OPD)',
    kicker: 'Live Patient Care & Assessment',
    description: 'A bustling, well-equipped Out-Patient Department where undergraduate and postgraduate trainees conduct patient intake, vital signs screening, functional diagnosis, and supervised rehabilitation.',
    highlights: [
      'Daily patient intake, vitals & functional screening',
      'Dedicated cubicles for orthopaedics, neuro & cardiopulmonary rehab',
      'Free and subsidized community physiotherapy consultations',
      'Patient education sessions for chronic pain & stroke prevention',
    ],
    images: [
      { src: '/assets/sims/physio/170012840916989370131.jpg', caption: 'OPD Patient Registration & Clinical Vitals Assessment' },
      { src: '/assets/sims/physio/dd8a7294d7f5ccc738718be5f4cde2c0.jpg', caption: 'Faculty-Supervised Clinical Evaluation in OPD' },
    ],
  },
  {
    id: 'anatomy',
    title: 'Anatomy Museum & Physiology Lab',
    kicker: 'Maintained as per Dr. YSRUHS Norms',
    description: 'Comprehensive pre-clinical facilities built strictly to Dr. YSR University of Health Sciences standards, housing osteology specimens, anatomical models, hematology stations, and clinical physiology apparatus.',
    highlights: [
      'Dissection & Osteology Specimen Museum',
      'Human Physiology & Spirometry Assessment Stations',
      'Nutrition & Metabolic Health Demonstration Modules',
      '150-Seat Audio-Visual Conference & Seminar Hall',
    ],
    images: [
      { src: '/assets/sims/main/1756784084gal3_0000_APPU4389.jpg', caption: 'Clinical Nutrition & Health Promotion Practical Session' },
      { src: '/assets/sims/main/1756784084gal3_0002_APPU4330.jpg', caption: 'Applied Therapeutic Nutrition Demonstration' },
      { src: '/assets/sims/main/1756784457ab1_0001_APPU4548.jpg', caption: 'Undergraduate Academic Lecture & Seminar Classroom' },
    ],
  },
  {
    id: 'library',
    title: 'Central Library & Study Hall',
    kicker: 'Thousands of Volumes & Journals',
    description: 'A spacious, quiet academic sanctuary housing thousands of national and international physiotherapy textbooks, reference monographs, indexed journals, and digital research terminals.',
    highlights: [
      'Thousands of specialty physiotherapy & medical volumes',
      'National & international peer-reviewed rehabilitation journals',
      'Dedicated reading zones for UG, PG & faculty researchers',
      'Digital access for thesis & evidence-based literature reviews',
    ],
    images: [
      { src: '/assets/sims/physio/169651319942.jpg', caption: 'Central Physiotherapy Library Reading Hall' },
      { src: '/assets/sims/physio/169651319943.jpg', caption: 'Reference & Specialty Book Stacks' },
      { src: '/assets/sims/physio/169651320045.jpg', caption: 'Faculty & Postgraduate Research Desk Zone' },
      { src: '/assets/sims/physio/169651320046.jpg', caption: 'Digital Catalogue & Periodicals Desk' },
    ],
  },
];

export const MOUS = [
  {
    partner: 'SINE — IIT Bombay',
    type: 'Innovation & Entrepreneurship MoU',
    description: 'MoU with Society for Innovation and Entrepreneurship (SINE), IIT Bombay, empowering physiotherapy innovators to translate clinical ideas into healthcare startups and assistive devices.',
  },
  {
    partner: 'NOI Group, Australia',
    type: 'International CPD Collaboration',
    description: 'Strategic MoU with the Neuro Orthopaedic Institute (NOI Group), Australia, to deliver internationally recognized Continuing Professional Development (CPD) courses.',
  },
  {
    partner: 'UCHVAS Transitional Care',
    type: 'Clinical Externship Partner',
    description: 'Clinical externship partnership offering intensive hands-on exposure in Neurology Rehabilitation, Cardiopulmonary Rehabilitation, and Oncology Rehabilitation.',
  },
  {
    partner: 'Lifespark Technologies & ANU',
    type: 'Health-Tech & Sports MoUs',
    description: 'Collaborations with Lifespark Technologies for neuro-rehab innovation and Acharya Nagarjuna University (ANU) for inter-university sports medicine & athletic care.',
  },
];

export const CPD_WORKSHOPS: CpdWorkshop[] = [
  { sl: 1, name: 'EMG (Electromyography) Workshop', resourcePerson: 'Dr. Vijay Bathina', date: '11–12 May 2023' },
  { sl: 2, name: 'Mobilisation of Neuro-Immune System (MONIS) Workshop', resourcePerson: 'Dr. Prakkash R Sharof', date: '24–25 Jun 2023' },
  { sl: 3, name: 'Kinesiotaping Workshop', resourcePerson: 'Dr. Subhanjan Das', date: '20–21 Jul 2022' },
  { sl: 4, name: 'BLS (Basic Life Support) Certification Workshop', resourcePerson: 'IIMR Cochin', date: '22–23 Sep 2022' },
  { sl: 5, name: 'Oncology Awareness & Rehab CME', resourcePerson: 'Dr. Mahathi (Oncologist)', date: '07 Nov 2022' },
  { sl: 6, name: 'Arthritis Management CME', resourcePerson: 'Dr. S.S.V. Ramana & Dr. Ashok Kumar', date: '08 Sep 2022' },
  { sl: 7, name: 'National Mental Health Week CME', resourcePerson: 'Dr. Srilakshmi', date: '06 Oct 2022' },
  { sl: 8, name: 'Canada Immigration & Global Licensure Seminar', resourcePerson: 'Dr. P. Goutham', date: '21 Aug 2021' },
  { sl: 9, name: 'Coma Stimulation Protocol Workshop', resourcePerson: 'Dr. Vijay Bathina', date: '20 Feb 2020' },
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
];

export const GLOBAL_DESTINATIONS = [
  'U.S.A', 'Canada', 'United Kingdom', 'Australia', 'Europe',
  'Dubai', 'Abu Dhabi', 'Oman', 'Singapore', 'Malaysia',
];

export const APPROVALS: ApprovalItem[] = [
  { name: 'Indian Association of Physiotherapists', shortName: 'IAP', logo: '/assets/sims/main/1756786127INDIAN_ASSOCIATE_OF_PHYSIOTHERAPIST_LOGO.jpg' },
  { name: 'Dr. NTR / YSR University of Health Sciences', shortName: 'Dr. YSRUHS', logo: '/assets/sims/main/1756786127NTR_UNIVERSITY_LOGO.png' },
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
    answer: 'SIMS College of Physiotherapy was established in 1996, making it the first physiotherapy college in Andhra Pradesh. It is affiliated to Dr. YSR University of Health Sciences (Dr. YSRUHS) and forms part of the SIMS Group of Institutions founded in 1978.',
  },
  {
    question: 'What is the duration and clinical training structure of the BPT program?',
    answer: 'The Bachelor of Physiotherapy (BPT) spans 4½ years, including a compulsory 6-month rotatory internship. Students begin clinical exposure in their 2nd year across SAAP sports facilities, UCHVAS transitional care centers, geriatric homes, oncology rehab setups, and rural/urban screening camps.',
  },
  {
    question: 'What Master of Physiotherapy (MPT) specializations are offered?',
    answer: 'As the first college in Andhra Pradesh to introduce MPT, we offer a 2-year postgraduate degree in four specializations: Orthopaedics, Neurology, Cardiovascular & Pulmonary Sciences, and Sports Medicine.',
  },
  {
    question: 'What are the eligibility criteria for BPT and MPT admissions?',
    answer: 'For BPT: 10+2 with English, Physics, Chemistry, and Biology (or Vocational Physiotherapy) with at least 50% aggregate in PCB (40% for SC/ST/OBC), passing each subject individually. For MPT: Recognized BPT degree with 55% aggregate (50% for SC/ST) and age under 45 years (48 years for SC/ST) as of December 31 of the admission year.',
  },
  {
    question: 'Where are SIMS Physiotherapy graduates placed?',
    answer: 'Over the past 5 years, ~150 graduates have been recruited by Apollo, Yashoda, Srikara, Manipal, Citizens, V-Care, Talwalkars, and UCHVAS, while ~100 graduates are pursuing Masters and clinical careers in the USA, UK, Canada, Australia, Europe, Dubai, Abu Dhabi, Oman, Singapore, and Malaysia.',
  },
];

export const CONTACT_INFO = {
  collegeName: 'SIMS College of Physiotherapy',
  address: '8F57+PFG, Guntur – Vijayawada Hwy, Mangaldas Nagar, Guntur, Andhra Pradesh 522509, India',
  phones: ['+91 0863-2225201', '+91 98495 03803'],
  emails: ['physiotherapy@simscollege.ac.in', 'info@simscollege.ac.in'],
  fax: '+91 - 863 - 2321686',
};
