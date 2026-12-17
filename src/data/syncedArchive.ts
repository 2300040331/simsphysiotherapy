export type PressCategory =
  | 'Workshops & CMEs'
  | 'Community & Health Drives'
  | 'Academic & MoUs'
  | 'Campus & Celebrations';

export interface SyncedPressEvent {
  id: string;
  title: string;
  dateLabel: string;
  year: string;
  category: PressCategory;
  image: string;
  gallery: string[];
}

export interface SyncedOutreachProgram {
  id: string;
  title: string;
  image: string;
  gallery: string[];
}

export const SYNCED_PRESS_EVENTS: SyncedPressEvent[] = [
  {
    "id": "graduation-day-2026",
    "title": "GRADUATION DAY - 2026",
    "dateLabel": "2026",
    "year": "2026",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg",
    "gallery": [
      "/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg",
      "/assets/sims/physio/1794209095WhatsApp_Image_2026-11-05_at_12.12.41_PM__1_.jpeg",
      "/assets/sims/physio/1794209095WhatsApp_Image_2026-11-05_at_12.12.41_PM.jpeg",
      "/assets/sims/physio/1794209095WhatsApp_Image_2026-11-05_at_10.36.34_AM.jpeg",
      "/assets/sims/physio/1794209095WhatsApp_Image_2026-11-05_at_10.36.59_AM.jpeg"
    ]
  },
  {
    "id": "world-heart-day-2026",
    "title": "WORLD HEART DAY 2026",
    "dateLabel": "2026",
    "year": "2026",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/e481045741442b2bc60756829926cd58.jpeg",
    "gallery": [
      "/assets/sims/physio/e481045741442b2bc60756829926cd58.jpeg",
      "/assets/sims/physio/1790935209WhatsApp_Image_2026-09-29_at_3.47.33_PM.jpeg",
      "/assets/sims/physio/1790935209WhatsApp_Image_2026-09-29_at_3.47.32_PM.jpeg",
      "/assets/sims/physio/1790935209WhatsApp_Image_2026-09-29_at_3.47.31_PM__1_.jpeg",
      "/assets/sims/physio/1790935209WhatsApp_Image_2026-09-29_at_3.47.31_PM.jpeg"
    ]
  },
  {
    "id": "world-physiotherapy-day-2026",
    "title": "WORLD PHYSIOTHERAPY DAY 2026",
    "dateLabel": "September 08, 2026",
    "year": "2026",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/d698d410a564e554f9defd5f10677c82.jpeg",
    "gallery": [
      "/assets/sims/physio/d698d410a564e554f9defd5f10677c82.jpeg",
      "/assets/sims/physio/1789189912WhatsApp_Image_2026-09-12_at_10.30.02_AM.jpeg",
      "/assets/sims/physio/1789189912WhatsApp_Image_2026-09-12_at_10.30.16_AM.jpeg",
      "/assets/sims/physio/1789189912WhatsApp_Image_2026-09-12_at_10.32.21_AM.jpeg",
      "/assets/sims/physio/1789189912WhatsApp_Image_2026-09-12_at_10.33.11_AM.jpeg"
    ]
  },
  {
    "id": "vinayaka-chavithi-ganesh-chaturthi-2026",
    "title": "Vinayaka Chavithi (Ganesh Chaturthi) 2026",
    "dateLabel": "September 10, 2026",
    "year": "2026",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/e4c59b5c27a475bd91321ad991afe0b7.jpeg",
    "gallery": [
      "/assets/sims/physio/e4c59b5c27a475bd91321ad991afe0b7.jpeg",
      "/assets/sims/physio/1789189727WhatsApp_Image_2026-09-12_at_10.26.27_AM.jpeg",
      "/assets/sims/physio/1789189727WhatsApp_Image_2026-09-12_at_10.26.05_AM.jpeg",
      "/assets/sims/physio/1789189727WhatsApp_Image_2026-09-12_at_10.25.32_AM.jpeg",
      "/assets/sims/physio/1789189727WhatsApp_Image_2026-09-12_at_10.22.00_AM.jpeg"
    ]
  },
  {
    "id": "independence-day-2026",
    "title": "Independence day 2026",
    "dateLabel": "2026",
    "year": "2026",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/1d18c1c7139c8dacac573aaee32f08b4.jpeg",
    "gallery": [
      "/assets/sims/physio/1d18c1c7139c8dacac573aaee32f08b4.jpeg",
      "/assets/sims/physio/1787302203WhatsApp_Image_2026-08-15_at_1.05.10_PM.jpeg",
      "/assets/sims/physio/1787302203WhatsApp_Image_2026-08-15_at_1.05.11_PM__1_.jpeg",
      "/assets/sims/physio/1787302203WhatsApp_Image_2026-08-15_at_1.05.11_PM.jpeg",
      "/assets/sims/physio/1787302203WhatsApp_Image_2026-08-15_at_1.05.14_PM.jpeg"
    ]
  },
  {
    "id": "world-environmental-day",
    "title": "WORLD ENVIRONMENTAL DAY",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/c071e35317ed7801b2e9030b79b4c0b8.jpeg",
    "gallery": [
      "/assets/sims/physio/c071e35317ed7801b2e9030b79b4c0b8.jpeg",
      "/assets/sims/physio/1782205402IMG-20260622-WA0004_1_.jpg.jpeg",
      "/assets/sims/physio/1782205402IMG-20260622-WA0007.jpg.jpeg",
      "/assets/sims/physio/1782205402IMG-20260622-WA0006.jpg.jpeg",
      "/assets/sims/physio/1782205402IMG-20260622-WA0013.jpg.jpeg"
    ]
  },
  {
    "id": "breast-cancer-workshop2026",
    "title": "BREAST CANCER WORKSHOP-2026",
    "dateLabel": "February 17, 2026",
    "year": "2026",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/02bf3eaed8afc8254908047c40c9cb5b.jpeg",
    "gallery": [
      "/assets/sims/physio/02bf3eaed8afc8254908047c40c9cb5b.jpeg",
      "/assets/sims/physio/1771496892WhatsApp_Image_2026-02-18_at_10.02.02_AM__3_.jpeg",
      "/assets/sims/physio/1771496892WhatsApp_Image_2026-02-18_at_10.02.02_AM__2_.jpeg",
      "/assets/sims/physio/1771496892WhatsApp_Image_2026-02-18_at_10.00.15_AM__2_.jpeg",
      "/assets/sims/physio/1771496892WhatsApp_Image_2026-02-18_at_10.00.15_AM__1_.jpeg"
    ]
  },
  {
    "id": "sankranthi-sambaralu-2026",
    "title": "Sankranthi Sambaralu - 2026",
    "dateLabel": "2026",
    "year": "2026",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/ded4f296829d703c185898a48838cd10.jpg",
    "gallery": [
      "/assets/sims/physio/ded4f296829d703c185898a48838cd10.jpg",
      "/assets/sims/physio/1770441031APPU1265__1_.jpg",
      "/assets/sims/physio/1770441031APPU1353__2_.jpg",
      "/assets/sims/physio/1770441031APPU1364__1_.jpg",
      "/assets/sims/physio/1770441031APPU1389__1_.jpg"
    ]
  },
  {
    "id": "cygnus-2025",
    "title": "CYGNUS - 2025",
    "dateLabel": "2025",
    "year": "2025",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/da72ade1cf23c6a5d4c2418e80c52609.jpg",
    "gallery": [
      "/assets/sims/physio/da72ade1cf23c6a5d4c2418e80c52609.jpg",
      "/assets/sims/physio/1770289978APPU7324__1_.jpg",
      "/assets/sims/physio/1770289978APPU7908.jpg",
      "/assets/sims/physio/1770289978APPU7832.jpg",
      "/assets/sims/physio/1770289978APPU7733.jpg"
    ]
  },
  {
    "id": "curtain-raising",
    "title": "CURTAIN RAISING",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/ffbc8a45ef9d2392c497da30c6c14e33.jpeg",
    "gallery": [
      "/assets/sims/physio/ffbc8a45ef9d2392c497da30c6c14e33.jpeg",
      "/assets/sims/physio/1763370959WhatsApp_Image_2025-11-17_at_2.35.43_PM.jpeg",
      "/assets/sims/physio/1763370959WhatsApp_Image_2025-11-17_at_2.35.42_PM.jpeg",
      "/assets/sims/physio/1763370959WhatsApp_Image_2025-11-17_at_2.35.41_PM.jpeg",
      "/assets/sims/physio/1763370959WhatsApp_Image_2025-11-17_at_2.35.04_PM.jpeg"
    ]
  },
  {
    "id": "commemoration-of-150-years-of-vandemataram",
    "title": "COMMEMORATION OF 150 YEARS OF VANDEMATARAM",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/bae4376802f213ffd3e3eda484865e52.jpeg",
    "gallery": [
      "/assets/sims/physio/bae4376802f213ffd3e3eda484865e52.jpeg",
      "/assets/sims/physio/1762748662WhatsApp_Image_2025-11-07_at_3.49.57_PM.jpeg",
      "/assets/sims/physio/1762748662WhatsApp_Image_2025-11-07_at_3.49.55_PM.jpeg",
      "/assets/sims/physio/1762748662WhatsApp_Image_2025-11-07_at_3.49.54_PM.jpeg"
    ]
  },
  {
    "id": "sardar-150-unity-march",
    "title": "SARDAR @ 150 UNITY MARCH",
    "dateLabel": "November 07, 2025",
    "year": "2025",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/cbbeda378fcae846f7342a50bfc953c6.jpeg",
    "gallery": [
      "/assets/sims/physio/cbbeda378fcae846f7342a50bfc953c6.jpeg",
      "/assets/sims/physio/1762504283WhatsApp_Image_2025-11-07_at_12.51.58_PM.jpeg",
      "/assets/sims/physio/1762504283WhatsApp_Image_2025-11-07_at_12.51.57_PM.jpeg"
    ]
  },
  {
    "id": "world-mental-health-day-2025",
    "title": "WORLD MENTAL HEALTH DAY 2025",
    "dateLabel": "2025",
    "year": "2025",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/94ca9608c7a31cace7d20038a3b3ea10.jpeg",
    "gallery": [
      "/assets/sims/physio/94ca9608c7a31cace7d20038a3b3ea10.jpeg",
      "/assets/sims/physio/1760166203WhatsApp_Image_2025-10-11_at_10.57.30_AM__1_.jpeg",
      "/assets/sims/physio/1760166203WhatsApp_Image_2025-10-11_at_10.57.30_AM.jpeg"
    ]
  },
  {
    "id": "world-heart-day-2025-expert-talk",
    "title": "WORLD HEART DAY 2025 EXPERT TALK",
    "dateLabel": "September 29, 2025",
    "year": "2025",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/54ff54af14bf999551b6d963f6531fbc.jpeg",
    "gallery": [
      "/assets/sims/physio/54ff54af14bf999551b6d963f6531fbc.jpeg",
      "/assets/sims/physio/1759141475WhatsApp_Image_2025-09-29_at_8.40.27_AM.jpeg",
      "/assets/sims/physio/1759141475WhatsApp_Image_2025-09-29_at_8.39.50_AM.jpeg"
    ]
  },
  {
    "id": "world-heart-day-2025-origami-competition",
    "title": "WORLD HEART DAY 2025 ORIGAMI COMPETITION",
    "dateLabel": "2025",
    "year": "2025",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/d4a05a5dd2b6fb87bc6be4e598729256.jpeg",
    "gallery": [
      "/assets/sims/physio/d4a05a5dd2b6fb87bc6be4e598729256.jpeg",
      "/assets/sims/physio/1759141292WhatsApp_Image_2025-09-28_at_2.10.22_PM.jpeg",
      "/assets/sims/physio/1759141292WhatsApp_Image_2025-09-28_at_2.09.05_PM.jpeg"
    ]
  },
  {
    "id": "nss-formation-day-2025",
    "title": "NSS FORMATION DAY 2025",
    "dateLabel": "2025",
    "year": "2025",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/194123d3f5bc8eaff43318c52811b104.jpeg",
    "gallery": [
      "/assets/sims/physio/194123d3f5bc8eaff43318c52811b104.jpeg",
      "/assets/sims/physio/1758782526WhatsApp_Image_2025-09-25_at_9.55.05_AM.jpeg",
      "/assets/sims/physio/1758782526WhatsApp_Image_2025-09-25_at_9.55.04_AM.jpeg"
    ]
  },
  {
    "id": "world-alzhimers-day",
    "title": "WORLD Alzheimer's DAY",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/b013229a32174078e9d0141bd70c19b7.jpeg",
    "gallery": [
      "/assets/sims/physio/b013229a32174078e9d0141bd70c19b7.jpeg",
      "/assets/sims/physio/1758610557WhatsApp_Image_2025-09-22_at_4.23.46_PM.jpeg",
      "/assets/sims/physio/1758610557WhatsApp_Image_2025-09-22_at_4.23.45_PM__1_.jpeg",
      "/assets/sims/physio/1758610557WhatsApp_Image_2025-09-22_at_4.23.45_PM.jpeg",
      "/assets/sims/physio/1758610557WhatsApp_Image_2025-09-22_at_4.23.43_PM.jpeg"
    ]
  },
  {
    "id": "graduation-day-2025-at-sims-institutions",
    "title": "GRADUATION DAY 2025 at SIMS INSTITUTIONS.",
    "dateLabel": "2025",
    "year": "2025",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/da5b2653cf86e73509ed28c72c924425.jpeg",
    "gallery": [
      "/assets/sims/physio/da5b2653cf86e73509ed28c72c924425.jpeg",
      "/assets/sims/physio/1758276590WhatsApp_Image_2025-09-19_at_3.24.08_PM.jpeg",
      "/assets/sims/physio/1758276590WhatsApp_Image_2025-09-19_at_3.24.06_PM.jpeg",
      "/assets/sims/physio/1758276590WhatsApp_Image_2025-09-19_at_3.24.05_PM.jpeg",
      "/assets/sims/physio/1758276590WhatsApp_Image_2025-09-17_at_2.41.34_PM__1_.jpeg"
    ]
  },
  {
    "id": "strength-in-steps-purpose-in-voices",
    "title": "Strength in steps, purpose in voices",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/326cf8c47213803d23165cfca56cd50a.jpeg",
    "gallery": [
      "/assets/sims/physio/326cf8c47213803d23165cfca56cd50a.jpeg",
      "/assets/sims/physio/1757392609WhatsApp_Image_2025-09-08_at_12.42.09_PM.jpeg",
      "/assets/sims/physio/1757392609WhatsApp_Image_2025-09-08_at_12.42.08_PM.jpeg",
      "/assets/sims/physio/1757392609WhatsApp_Image_2025-09-08_at_12.42.07_PM.jpeg",
      "/assets/sims/physio/1757392609WhatsApp_Image_2025-09-08_at_12.42.06_PM.jpeg"
    ]
  },
  {
    "id": "awareness-camp-at-dasaripalem-on-occasion-of-world-physiotherapy-day",
    "title": "AWARENESS CAMP AT DASARIPALEM ON OCCASION OF WORLD PHYSIOTHERAPY DAY",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/68a0b7718bdfc2010f0e5386c05f7573.jpeg",
    "gallery": [
      "/assets/sims/physio/68a0b7718bdfc2010f0e5386c05f7573.jpeg",
      "/assets/sims/physio/1757392403WhatsApp_Image_2025-09-09_at_9.38.17_AM__1_.jpeg",
      "/assets/sims/physio/1757392403WhatsApp_Image_2025-09-09_at_9.38.17_AM.jpeg",
      "/assets/sims/physio/1757392403WhatsApp_Image_2025-09-09_at_9.38.15_AM__1_.jpeg",
      "/assets/sims/physio/1757392403WhatsApp_Image_2025-09-09_at_9.38.15_AM.jpeg"
    ]
  },
  {
    "id": "day-three-of-physiotherapy-week-celebrations",
    "title": "DAY THREE OF PHYSIOTHERAPY WEEK CELEBRATIONS",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/c17bbbe7d8ade55b52813b86f964f47a.jpeg",
    "gallery": [
      "/assets/sims/physio/c17bbbe7d8ade55b52813b86f964f47a.jpeg",
      "/assets/sims/physio/1757391596WhatsApp_Image_2025-09-08_at_12.26.31_PM.jpeg",
      "/assets/sims/physio/1757391596WhatsApp_Image_2025-09-08_at_12.26.30_PM.jpeg",
      "/assets/sims/physio/1757391596WhatsApp_Image_2025-09-08_at_12.16.04_PM__1_.jpeg",
      "/assets/sims/physio/1757391596WhatsApp_Image_2025-09-08_at_12.16.03_PM__2_.jpeg"
    ]
  },
  {
    "id": "day-3-of-physiotherapy-week-celebrations",
    "title": "DAY 3 OF PHYSIOTHERAPY WEEK CELEBRATIONS",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/72ab1b7b678667ca1de7ff1c833c8aea.jpeg",
    "gallery": [
      "/assets/sims/physio/72ab1b7b678667ca1de7ff1c833c8aea.jpeg",
      "/assets/sims/physio/1757390449WhatsApp_Image_2025-09-08_at_12.08.44_PM__1_.jpeg",
      "/assets/sims/physio/1757390449WhatsApp_Image_2025-09-08_at_12.08.44_PM.jpeg",
      "/assets/sims/physio/1757390449WhatsApp_Image_2025-09-08_at_12.08.43_PM__2_.jpeg",
      "/assets/sims/physio/1757390449WhatsApp_Image_2025-09-08_at_12.08.43_PM__1_.jpeg"
    ]
  },
  {
    "id": "day-2-of-physiotherapy-week-celebrations",
    "title": "DAY 2 OF PHYSIOTHERAPY WEEK CELEBRATIONS",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/e95813cbfcb31fadad6cee5a6ae47411.jpeg",
    "gallery": [
      "/assets/sims/physio/e95813cbfcb31fadad6cee5a6ae47411.jpeg",
      "/assets/sims/physio/1757389866WhatsApp_Image_2025-09-08_at_9.09.24_PM__1_.jpeg",
      "/assets/sims/physio/1757389866WhatsApp_Image_2025-09-08_at_9.09.24_PM.jpeg"
    ]
  },
  {
    "id": "world-physiotherapy-day-awareness-program",
    "title": "WORLD PHYSIOTHERAPY DAY AWARENESS PROGRAM",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/f28e4a3b0742d434a9a8e9e98a1b0bc9.jpeg",
    "gallery": [
      "/assets/sims/physio/f28e4a3b0742d434a9a8e9e98a1b0bc9.jpeg",
      "/assets/sims/physio/1757152067WhatsApp_Image_2025-09-02_at_12.21.53_PM.jpeg",
      "/assets/sims/physio/1757152067WhatsApp_Image_2025-09-02_at_12.21.52_PM.jpeg",
      "/assets/sims/physio/1757152067WhatsApp_Image_2025-09-02_at_12.21.51_PM__1_.jpeg",
      "/assets/sims/physio/1757152067WhatsApp_Image_2025-09-02_at_12.21.51_PM.jpeg"
    ]
  },
  {
    "id": "fdp-2025",
    "title": "FDP - 2025",
    "dateLabel": "July 30, 2025",
    "year": "2025",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/bd27a38f524eb538a7a324ee69570d28.jpeg",
    "gallery": [
      "/assets/sims/physio/bd27a38f524eb538a7a324ee69570d28.jpeg",
      "/assets/sims/physio/1753875743WhatsApp_Image_2025-07-30_at_3.49.52_PM__1_.jpeg",
      "/assets/sims/physio/1753875743WhatsApp_Image_2025-07-30_at_3.49.51_PM__2_.jpeg",
      "/assets/sims/physio/1753875743WhatsApp_Image_2025-07-30_at_3.49.50_PM__1_.jpeg",
      "/assets/sims/physio/1753875743WhatsApp_Image_2025-07-30_at_3.49.50_PM.jpeg"
    ]
  },
  {
    "id": "mou-with-iit-bombay",
    "title": "MOU WITH IIT BOMBAY",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Academic & MoUs",
    "image": "/assets/sims/physio/077755b9abffd6b26bb185a11cbb50eb.jpeg",
    "gallery": [
      "/assets/sims/physio/077755b9abffd6b26bb185a11cbb50eb.jpeg",
      "/assets/sims/physio/1753857966WhatsApp_Image_2025-07-30_at_12.15.29_PM__1_.jpeg",
      "/assets/sims/physio/1753857966WhatsApp_Image_2025-07-30_at_12.15.29_PM.jpeg"
    ]
  },
  {
    "id": "awareness-session-substance-abuse-and-illicit-traffic-of-drugs",
    "title": "Awareness Session - Substance abuse and illicit traffic of Drugs",
    "dateLabel": "July 16, 2025",
    "year": "2025",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/04af8ac441626431150f9608c3fab1c1.jpeg",
    "gallery": [
      "/assets/sims/physio/04af8ac441626431150f9608c3fab1c1.jpeg",
      "/assets/sims/physio/1752730353WhatsApp_Image_2025-07-17_at_10.31.00_AM.jpeg",
      "/assets/sims/physio/1752730353WhatsApp_Image_2025-07-17_at_10.30.59_AM__2_.jpeg",
      "/assets/sims/physio/1752730353WhatsApp_Image_2025-07-17_at_10.30.59_AM__1_.jpeg",
      "/assets/sims/physio/1752730353WhatsApp_Image_2025-07-17_at_10.30.59_AM.jpeg"
    ]
  },
  {
    "id": "cme-on-kienbocks-disease",
    "title": "CME ON KIENBOCKS DISEASE",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/9c475750ee2350211532314a9e1f9ee0.jpeg",
    "gallery": [
      "/assets/sims/physio/9c475750ee2350211532314a9e1f9ee0.jpeg",
      "/assets/sims/physio/1752663045WhatsApp_Image_2025-07-16_at_4.08.24_PM.jpeg",
      "/assets/sims/physio/1752663045WhatsApp_Image_2025-07-16_at_4.08.16_PM__1_.jpeg",
      "/assets/sims/physio/1752663045WhatsApp_Image_2025-07-16_at_4.08.15_PM__1_.jpeg",
      "/assets/sims/physio/1752663045WhatsApp_Image_2025-07-16_at_4.08.12_PM.jpeg"
    ]
  },
  {
    "id": "conducted-parent-teacher-meetings",
    "title": "Conducted Parent & Teacher Meetings",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Academic & MoUs",
    "image": "/assets/sims/physio/8a3c442039a3111a8ae091e2c0c74460.jpeg",
    "gallery": [
      "/assets/sims/physio/8a3c442039a3111a8ae091e2c0c74460.jpeg",
      "/assets/sims/physio/1752663310WhatsApp_Image_2025-07-16_at_4.03.20_PM.jpeg"
    ]
  },
  {
    "id": "international-day-against-drug-abuse",
    "title": "International Day Against Drug Abuse",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/fd003aba77870e320035b007bdde52b7.jpeg",
    "gallery": [
      "/assets/sims/physio/fd003aba77870e320035b007bdde52b7.jpeg",
      "/assets/sims/physio/1752661848WhatsApp_Image_2025-07-16_at_3.51.30_PM__1_.jpeg",
      "/assets/sims/physio/1752661848WhatsApp_Image_2025-07-16_at_3.51.30_PM.jpeg",
      "/assets/sims/physio/1752661848WhatsApp_Image_2025-07-16_at_3.51.29_PM.jpeg",
      "/assets/sims/physio/1752661848WhatsApp_Image_2025-07-16_at_3.51.31_PM.jpeg"
    ]
  },
  {
    "id": "world-yoga-day-2025",
    "title": "WORLD YOGA DAY - 2025",
    "dateLabel": "2025",
    "year": "2025",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/a04fdadda6613b95dc289cc733560d26.jpeg",
    "gallery": [
      "/assets/sims/physio/a04fdadda6613b95dc289cc733560d26.jpeg",
      "/assets/sims/physio/1752660591WhatsApp_Image_2025-06-24_at_11.44.57_AM__3___1_.jpeg",
      "/assets/sims/physio/1752660591WhatsApp_Image_2025-06-24_at_11.44.57_AM__4___1_.jpeg",
      "/assets/sims/physio/1752660591WhatsApp_Image_2025-06-24_at_11.44.57_AM__5___1_.jpeg",
      "/assets/sims/physio/1752660591WhatsApp_Image_2025-06-24_at_11.44.57_AM__6___1_.jpeg"
    ]
  },
  {
    "id": "blood-donation-camp2025",
    "title": "BLOOD DONATION CAMP-2025",
    "dateLabel": "June 13, 2025",
    "year": "2025",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/51c5a80b144cd314aa8e39211d310d28.jpeg",
    "gallery": [
      "/assets/sims/physio/51c5a80b144cd314aa8e39211d310d28.jpeg",
      "/assets/sims/physio/1749876224WhatsApp_Image_2025-06-14_at_10.03.31_AM__1_.jpeg",
      "/assets/sims/physio/1749876224WhatsApp_Image_2025-06-14_at_10.03.31_AM.jpeg",
      "/assets/sims/physio/1749876224WhatsApp_Image_2025-06-14_at_10.03.30_AM__1_.jpeg",
      "/assets/sims/physio/1749876224WhatsApp_Image_2025-06-14_at_10.03.29_AM__1_.jpeg"
    ]
  },
  {
    "id": "empowering-students-with-clinical-knowledge-and-responsibility-a-successful-awareness-and-education-event-at-sims-for-world-brain-tumour-day-2025-neurophysio-tumourawareness-simsevents",
    "title": "Empowering students with clinical knowledge and responsibility. A successful awareness and education event at SIMS for World Brain Tumour Day 2025. #NeuroPhysio #TumourAwareness #SIMSEvents",
    "dateLabel": "2025",
    "year": "2025",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/a1e86f7c2081942b2c217cb7e491484c.jpeg",
    "gallery": [
      "/assets/sims/physio/a1e86f7c2081942b2c217cb7e491484c.jpeg",
      "/assets/sims/physio/1749875884WhatsApp_Image_2025-06-10_at_3.56.59_PM__3_.jpeg",
      "/assets/sims/physio/1749875884WhatsApp_Image_2025-06-10_at_3.56.59_PM__2_.jpeg",
      "/assets/sims/physio/1749875884WhatsApp_Image_2025-06-10_at_3.56.58_PM__3_.jpeg",
      "/assets/sims/physio/1749875884WhatsApp_Image_2025-06-10_at_3.56.58_PM__2_.jpeg"
    ]
  },
  {
    "id": "health-education-program-for-opd-patients-on-lifestyle-modifications-and-maintaining-blood-pressure-on-world-hypertension-day",
    "title": "Health education program for OPD patients on lifestyle modifications and maintaining blood pressure on world hypertension day.",
    "dateLabel": "May 17, 2025",
    "year": "2025",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/158aa9a8a0e0d593fccb43d8c7c31abe.jpeg",
    "gallery": [
      "/assets/sims/physio/158aa9a8a0e0d593fccb43d8c7c31abe.jpeg",
      "/assets/sims/physio/1747457715WhatsApp_Image_2025-05-17_at_7.44.19_AM.jpeg",
      "/assets/sims/physio/1747457715WhatsApp_Image_2025-05-17_at_7.44.17_AM__1_.jpeg",
      "/assets/sims/physio/1747457715WhatsApp_Image_2025-05-17_at_7.44.17_AM.jpeg",
      "/assets/sims/physio/1747457715WhatsApp_Image_2025-05-17_at_7.44.15_AM__1_.jpeg"
    ]
  },
  {
    "id": "mock-drill-session-conducted-to-our-bpt-students-by-drroshnipt-asst-prof-to-educate-nd-enhance-their-civil-defence",
    "title": "Mock drill session conducted to our BPT students by Dr.Roshni(PT) Asst prof to educate and Enhance their civil defence.",
    "dateLabel": "May 07, 2025",
    "year": "2025",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/e027c8f669c074467faf17aebbbda975.jpeg",
    "gallery": [
      "/assets/sims/physio/e027c8f669c074467faf17aebbbda975.jpeg",
      "/assets/sims/physio/1746766675WhatsApp_Image_2025-05-07_at_5.12.15_PM__2_.jpeg",
      "/assets/sims/physio/1746766675WhatsApp_Image_2025-05-07_at_5.12.15_PM__1_.jpeg",
      "/assets/sims/physio/1746766675WhatsApp_Image_2025-05-07_at_5.12.15_PM.jpeg",
      "/assets/sims/physio/1746766675WhatsApp_Image_2025-05-07_at_5.12.14_PM__2_.jpeg"
    ]
  },
  {
    "id": "sensitisation-session-fr-first-yr-bpt-students-of-sims-cop-by-or-dfap-coordinator-drpooja-l-focusing-on-comprehensive-development-nd-to-curate-better-citizens",
    "title": "Sensitisation session for First Year BPT students of SIMS COP by our DFAP coordinator Dr.Pooja l, focusing on comprehensive development and to Curate better citizens",
    "dateLabel": "May 06, 2025",
    "year": "2025",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/d12ad4cf76b85806cff0698e5ddc58ea.jpeg",
    "gallery": [
      "/assets/sims/physio/d12ad4cf76b85806cff0698e5ddc58ea.jpeg",
      "/assets/sims/physio/1746766581WhatsApp_Image_2025-05-07_at_5.05.05_PM__2_.jpeg",
      "/assets/sims/physio/1746766581WhatsApp_Image_2025-05-07_at_5.05.05_PM__1_.jpeg",
      "/assets/sims/physio/1746766581WhatsApp_Image_2025-05-07_at_5.05.05_PM.jpeg"
    ]
  },
  {
    "id": "austism-awareness-program1",
    "title": "Autism AWARENESS PROGRAM1",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/feec4694977079856f0aafc49d32b0e0.jpeg",
    "gallery": [
      "/assets/sims/physio/feec4694977079856f0aafc49d32b0e0.jpeg",
      "/assets/sims/physio/1745813893WhatsApp_Image_2025-04-28_at_8.53.58_AM__1_.jpeg",
      "/assets/sims/physio/1745813893WhatsApp_Image_2025-04-28_at_8.53.58_AM.jpeg",
      "/assets/sims/physio/1745813893WhatsApp_Image_2025-04-28_at_8.53.57_AM__2_.jpeg",
      "/assets/sims/physio/1745813893WhatsApp_Image_2025-04-28_at_8.53.57_AM__1_.jpeg"
    ]
  },
  {
    "id": "austism-awareness-program",
    "title": "Autism AWARENESS PROGRAM",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/777c77b57cd399309141144cff3eed76.jpeg",
    "gallery": [
      "/assets/sims/physio/777c77b57cd399309141144cff3eed76.jpeg",
      "/assets/sims/physio/1745813619WhatsApp_Image_2025-04-26_at_12.54.02_PM.jpeg"
    ]
  },
  {
    "id": "sawan-2024",
    "title": "SAWAN 2024",
    "dateLabel": "2024",
    "year": "2024",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/3977c06e7e83f94223772605f42ab1d8.jpeg",
    "gallery": [
      "/assets/sims/physio/3977c06e7e83f94223772605f42ab1d8.jpeg",
      "/assets/sims/physio/1745046256WhatsApp_Image_2025-04-19_at_12.33.20_PM.jpeg",
      "/assets/sims/physio/1745046257WhatsApp_Image_2025-04-19_at_12.33.08_PM.jpeg"
    ]
  },
  {
    "id": "screening-camp-in-opd",
    "title": "Screening Camp in OPD",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/ed5bebcb4b01239808c308e48576af06.jpeg",
    "gallery": [
      "/assets/sims/physio/ed5bebcb4b01239808c308e48576af06.jpeg",
      "/assets/sims/physio/1745046152WhatsApp_Image_2025-04-19_at_12.31.02_PM.jpeg"
    ]
  },
  {
    "id": "activities-of-14042025-ambedkar-jayanti",
    "title": "Activities of 14-04-2025 (AMBEDKAR Jayanti)",
    "dateLabel": "2025",
    "year": "2025",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/2daa5878d196b1c173e3959bf356d9d6.jpeg",
    "gallery": [
      "/assets/sims/physio/2daa5878d196b1c173e3959bf356d9d6.jpeg",
      "/assets/sims/physio/1745046051WhatsApp_Image_2025-04-19_at_12.27.31_PM.jpeg",
      "/assets/sims/physio/1745046051WhatsApp_Image_2025-04-19_at_12.27.30_PM__2_.jpeg",
      "/assets/sims/physio/1745046051WhatsApp_Image_2025-04-19_at_12.27.30_PM__1_.jpeg",
      "/assets/sims/physio/1745046051WhatsApp_Image_2025-04-19_at_12.27.30_PM.jpeg"
    ]
  },
  {
    "id": "program-on-basic-life-support",
    "title": "Program on Basic Life support",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/0d3bc044b69688fe490adf860c6e1622.jpeg",
    "gallery": [
      "/assets/sims/physio/0d3bc044b69688fe490adf860c6e1622.jpeg",
      "/assets/sims/physio/1745045798WhatsApp_Image_2025-04-19_at_12.24.55_PM__2_.jpeg",
      "/assets/sims/physio/1745045798WhatsApp_Image_2025-04-19_at_12.24.55_PM__1_.jpeg",
      "/assets/sims/physio/1745045798WhatsApp_Image_2025-04-19_at_12.24.55_PM.jpeg",
      "/assets/sims/physio/1745045798WhatsApp_Image_2025-04-19_at_12.24.54_PM__2_.jpeg"
    ]
  },
  {
    "id": "work-shop-on-taping",
    "title": "WORK SHOP on Taping",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/b257cb297b6aac527c5fdb9c4dfff0ba.jpeg",
    "gallery": [
      "/assets/sims/physio/b257cb297b6aac527c5fdb9c4dfff0ba.jpeg",
      "/assets/sims/physio/1745045676WhatsApp_Image_2025-04-19_at_12.22.44_PM.jpeg",
      "/assets/sims/physio/1745045676WhatsApp_Image_2025-04-19_at_12.22.43_PM__1_.jpeg",
      "/assets/sims/physio/1745045676WhatsApp_Image_2025-04-19_at_12.22.43_PM.jpeg"
    ]
  },
  {
    "id": "nss-achievement",
    "title": "NSS ACHIEVEMENT",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/aadffd08e4151b982352d5f1eebdd3e4.jpeg",
    "gallery": [
      "/assets/sims/physio/aadffd08e4151b982352d5f1eebdd3e4.jpeg",
      "/assets/sims/physio/1745045551WhatsApp_Image_2025-04-19_at_12.19.38_PM.jpeg",
      "/assets/sims/physio/1745045551WhatsApp_Image_2025-04-19_at_12.19.39_PM.jpeg"
    ]
  },
  {
    "id": "patient-education-program-on-epilepsy",
    "title": "Patient education program on epilepsy",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/01f55250c78a25d4d29168138af7a726.jpeg",
    "gallery": [
      "/assets/sims/physio/01f55250c78a25d4d29168138af7a726.jpeg",
      "/assets/sims/physio/1745045363WhatsApp_Image_2025-04-19_at_12.18.12_PM.jpeg"
    ]
  },
  {
    "id": "guest-lecture-on-yoga-at-anu",
    "title": "Guest lecture on YOGA at ANU",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/6ac45cb054a7e0715a8890281d7c3cdb.jpeg",
    "gallery": [
      "/assets/sims/physio/6ac45cb054a7e0715a8890281d7c3cdb.jpeg",
      "/assets/sims/physio/1745045251WhatsApp_Image_2025-04-19_at_12.15.41_PM.jpeg",
      "/assets/sims/physio/1745045251WhatsApp_Image_2025-04-19_at_12.15.40_PM__2_.jpeg",
      "/assets/sims/physio/1745045251WhatsApp_Image_2025-04-19_at_12.15.40_PM__1_.jpeg",
      "/assets/sims/physio/1745045251WhatsApp_Image_2025-04-19_at_12.15.40_PM.jpeg"
    ]
  },
  {
    "id": "sports-mou-with-anu",
    "title": "Sports MOU with ANU",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Academic & MoUs",
    "image": "/assets/sims/physio/1c69809b051398f26d99adfb5226db30.jpeg",
    "gallery": [
      "/assets/sims/physio/1c69809b051398f26d99adfb5226db30.jpeg",
      "/assets/sims/physio/1745045129WhatsApp_Image_2025-04-19_at_12.13.41_PM.jpeg",
      "/assets/sims/physio/1745045129WhatsApp_Image_2025-04-19_at_12.13.40_PM__1_.jpeg",
      "/assets/sims/physio/1745045129WhatsApp_Image_2025-04-19_at_12.13.40_PM.jpeg"
    ]
  },
  {
    "id": "mou-with-lifespark-technologies",
    "title": "MOU with Lifespark Technologies",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Academic & MoUs",
    "image": "/assets/sims/physio/e27581a3691dfed9fabe32d27eaf9f67.jpeg",
    "gallery": [
      "/assets/sims/physio/e27581a3691dfed9fabe32d27eaf9f67.jpeg",
      "/assets/sims/physio/1745044997WhatsApp_Image_2025-04-19_at_12.09.33_PM.jpeg"
    ]
  },
  {
    "id": "activities-of-world-health-day",
    "title": "ACTIVITIES of World Health Day",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/6bde6a606635c66c58a6460cbf486bb1.jpeg",
    "gallery": [
      "/assets/sims/physio/6bde6a606635c66c58a6460cbf486bb1.jpeg",
      "/assets/sims/physio/1745044841WhatsApp_Image_2025-04-19_at_12.06.16_PM.jpeg"
    ]
  },
  {
    "id": "graduation-ceremony-2024",
    "title": "GRADUATION CEREMONY 2024",
    "dateLabel": "September 16, 2024",
    "year": "2024",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/0022c7a91a8eb4524593a53a69e49905.jpeg",
    "gallery": [
      "/assets/sims/physio/0022c7a91a8eb4524593a53a69e49905.jpeg",
      "/assets/sims/physio/1726722598WhatsApp_Image_2024-09-18_at_4.31.09_PM.jpeg",
      "/assets/sims/physio/1726722598WhatsApp_Image_2024-09-18_at_4.29.49_PM__1_.jpeg",
      "/assets/sims/physio/1726722598WhatsApp_Image_2024-09-18_at_4.29.49_PM.jpeg",
      "/assets/sims/physio/1726722598WhatsApp_Image_2024-09-18_at_4.29.13_PM.jpeg"
    ]
  },
  {
    "id": "physiotherapy-screening-camp",
    "title": "Physiotherapy Screening Camp",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/b532d8a556c9c0ff94660251e73f69bb.jpg",
    "gallery": [
      "/assets/sims/physio/b532d8a556c9c0ff94660251e73f69bb.jpg",
      "/assets/sims/physio/1726472475371067409_306099728603901_7994631522415223551_n_17.jpg"
    ]
  },
  {
    "id": "community-physiotherapy-screening-camp",
    "title": "community Physiotherapy screening camp",
    "dateLabel": "September 04, 2023",
    "year": "2023",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/eba2f39db9c5c959ebe8f695e3745fba.jpg",
    "gallery": [
      "/assets/sims/physio/eba2f39db9c5c959ebe8f695e3745fba.jpg",
      "/assets/sims/physio/1726472230375799675_309709668242907_5526631545241868179_n_16.jpg"
    ]
  },
  {
    "id": "lecture-on-role-of-physiotherapy-in-womens-health",
    "title": "lecture on role of Physiotherapy in Womens Health",
    "dateLabel": "September 06, 2023",
    "year": "2023",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/0b6c7f597af40166b93c1bab733071cb.jpg",
    "gallery": [
      "/assets/sims/physio/0b6c7f597af40166b93c1bab733071cb.jpg",
      "/assets/sims/physio/1726471947375731043_310709174809623_1469607293066983189_n_15.jpg"
    ]
  },
  {
    "id": "poster-presentation",
    "title": "Poster presentation",
    "dateLabel": "September 06, 2023",
    "year": "2023",
    "category": "Academic & MoUs",
    "image": "/assets/sims/physio/53972159eba11e86cfb5a20fee9035ae.jpg",
    "gallery": [
      "/assets/sims/physio/53972159eba11e86cfb5a20fee9035ae.jpg",
      "/assets/sims/physio/1726471780375763947_310710381476169_3141419579549623078_n_14.jpg"
    ]
  },
  {
    "id": "graduation-ceremony-2023",
    "title": "Graduation ceremony 2023",
    "dateLabel": "September 18, 2023",
    "year": "2023",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/9ba6ab60231c4d7a33813b30ce58194e.jpg",
    "gallery": [
      "/assets/sims/physio/9ba6ab60231c4d7a33813b30ce58194e.jpg",
      "/assets/sims/physio/1726471411380053475_317005270846680_8408562218366153442_n_10.jpg"
    ]
  },
  {
    "id": "patient-education-program-world-heart-day",
    "title": "Patient education program world heart day",
    "dateLabel": "September 29, 2023",
    "year": "2023",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/d59a7aa4f5d34225fb571acac22da7eb.jpg",
    "gallery": [
      "/assets/sims/physio/d59a7aa4f5d34225fb571acac22da7eb.jpg",
      "/assets/sims/physio/1726471089376894599_323288306885043_770141235319179659_n_9.jpg"
    ]
  },
  {
    "id": "awareness-program",
    "title": "Awareness Program",
    "dateLabel": "September 29, 2023",
    "year": "2023",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/5794ca17d7e12b7249936184a669f3d3.jpg",
    "gallery": [
      "/assets/sims/physio/5794ca17d7e12b7249936184a669f3d3.jpg",
      "/assets/sims/physio/1726470824384766829_323289733551567_3675971295322350343_n_8.jpg"
    ]
  },
  {
    "id": "cme-on-national-of-physiotherapy-in-cardiac-conditions",
    "title": "CME on national of Physiotherapy in cardiac conditions",
    "dateLabel": "September 29, 2023",
    "year": "2023",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/acc155b813be91211ce9d53f5da2009b.jpg",
    "gallery": [
      "/assets/sims/physio/acc155b813be91211ce9d53f5da2009b.jpg",
      "/assets/sims/physio/1726470943384742378_323291530218054_8984959467630013839_n_7.jpg"
    ]
  },
  {
    "id": "nss-volunteers-came-forward-for-swatchtha-compaign-2023",
    "title": "NSS Volunteers came forward for Swachhta Campaign 2023",
    "dateLabel": "October 02, 2023",
    "year": "2023",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/8fd3abfc40d16d40671c2c9f0d9742e4.jpg",
    "gallery": [
      "/assets/sims/physio/8fd3abfc40d16d40671c2c9f0d9742e4.jpg",
      "/assets/sims/physio/1726131083386159843_324834000063807_8520951838842512126_n__5.jpg"
    ]
  },
  {
    "id": "cme",
    "title": "CME",
    "dateLabel": "October 07, 2024",
    "year": "2024",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/1191984230bc5bf7061b45167f17d794.jpg",
    "gallery": [
      "/assets/sims/physio/1191984230bc5bf7061b45167f17d794.jpg",
      "/assets/sims/physio/1726130963387826801_327942063086334_3832975544288134692_n_4.jpg"
    ]
  },
  {
    "id": "sims-soiree-2023",
    "title": "SIMS SOIREE 2023",
    "dateLabel": "2023",
    "year": "2023",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/86c5fa1e91d774ec5694612065d8b3a6.jpg",
    "gallery": [
      "/assets/sims/physio/86c5fa1e91d774ec5694612065d8b3a6.jpg",
      "/assets/sims/physio/1726126606399869586_344408191439721_561254132798673897_n_3.jpg"
    ]
  },
  {
    "id": "indo-german-cultural-educational-exchange-program",
    "title": "Indo German Cultural & Educational Exchange Program",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Academic & MoUs",
    "image": "/assets/sims/physio/02f9662a5523913145d1863cf947451a.jpg",
    "gallery": [
      "/assets/sims/physio/02f9662a5523913145d1863cf947451a.jpg",
      "/assets/sims/physio/1726126265456405661_511442074736331_5678318809719671076_n_2.jpg"
    ]
  },
  {
    "id": "state-level-best-nss-volunteer-award-at-the-andhra-pradesh-secretariat",
    "title": "State Level Best NSS Volunteer Award at the Andhra Pradesh Secretariat",
    "dateLabel": "January 12, 2024",
    "year": "2024",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/dccaeab72eda254d1cd1958b89680637.jpg",
    "gallery": [
      "/assets/sims/physio/dccaeab72eda254d1cd1958b89680637.jpg",
      "/assets/sims/physio/1726126077419378885_381211497759390_5624125318760245265_n.jpg"
    ]
  },
  {
    "id": "physiotherapy-day-celebrations",
    "title": "Physiotherapy day Celebrations",
    "dateLabel": "September 06, 2024",
    "year": "2024",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/4f76daf81de72ecd63e0fdecf86ffe67.jpeg",
    "gallery": [
      "/assets/sims/physio/4f76daf81de72ecd63e0fdecf86ffe67.jpeg",
      "/assets/sims/physio/1725956220WhatsApp_Image_2024-09-10_at_1.37.06_PM.jpeg"
    ]
  },
  {
    "id": "winners-were-announced-of-all-competition",
    "title": "Winners were announced of all competition",
    "dateLabel": "September 06, 2024",
    "year": "2024",
    "category": "Academic & MoUs",
    "image": "/assets/sims/physio/daf152951b126210e51118f0db0c3a31.jpeg",
    "gallery": [
      "/assets/sims/physio/daf152951b126210e51118f0db0c3a31.jpeg",
      "/assets/sims/physio/1725956087WhatsApp_Image_2024-09-10_at_1.36.53_PM.jpeg"
    ]
  },
  {
    "id": "physio-walk",
    "title": "Physio walk",
    "dateLabel": "September 06, 2024",
    "year": "2024",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/058f6de0f452367c2e166aeae355bce0.jpeg",
    "gallery": [
      "/assets/sims/physio/058f6de0f452367c2e166aeae355bce0.jpeg",
      "/assets/sims/physio/1725955900WhatsApp_Image_2024-09-10_at_1.34.03_PM.jpeg"
    ]
  },
  {
    "id": "innovations-entrepreneurship-in-physiotherapy-competition",
    "title": "Innovations & Entrepreneurship in Physiotherapy competition",
    "dateLabel": "September 05, 2024",
    "year": "2024",
    "category": "Academic & MoUs",
    "image": "/assets/sims/physio/9e7278f75a00fc5b507c4a121d87c338.jpeg",
    "gallery": [
      "/assets/sims/physio/9e7278f75a00fc5b507c4a121d87c338.jpeg",
      "/assets/sims/physio/1725955748WhatsApp_Image_2024-09-10_at_1.29.55_PM.jpeg"
    ]
  },
  {
    "id": "physiotherapy-screening-camp-for-msk-disorders",
    "title": "Physiotherapy Screening Camp for MSK disorders",
    "dateLabel": "September 05, 2024",
    "year": "2024",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/86beae647bc58af38714eb9f9e8779e8.jpeg",
    "gallery": [
      "/assets/sims/physio/86beae647bc58af38714eb9f9e8779e8.jpeg",
      "/assets/sims/physio/1725955453WhatsApp_Image_2024-09-10_at_1.25.09_PM.jpeg"
    ]
  },
  {
    "id": "paper-presentation-competition",
    "title": "Paper Presentation Competition",
    "dateLabel": "September 04, 2024",
    "year": "2024",
    "category": "Academic & MoUs",
    "image": "/assets/sims/physio/8015409b96053605e278909c291bac1b.jpeg",
    "gallery": [
      "/assets/sims/physio/8015409b96053605e278909c291bac1b.jpeg",
      "/assets/sims/physio/1725955040WhatsApp_Image_2024-09-10_at_1.23.50_PM.jpeg",
      "/assets/sims/physio/1725955188WhatsApp_Image_2024-09-10_at_1.23.53_PM.jpeg"
    ]
  },
  {
    "id": "poster-prersentation-competition",
    "title": "Poster Presentation competition",
    "dateLabel": "September 04, 2024",
    "year": "2024",
    "category": "Academic & MoUs",
    "image": "/assets/sims/physio/df61d2415ee4d0661d675dc43762363f.jpeg",
    "gallery": [
      "/assets/sims/physio/df61d2415ee4d0661d675dc43762363f.jpeg",
      "/assets/sims/physio/1725954769WhatsApp_Image_2024-09-10_at_1.18.47_PM.jpeg"
    ]
  },
  {
    "id": "community-outreach-activity",
    "title": "Community outreach activity",
    "dateLabel": "September 02, 2024",
    "year": "2024",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/447919e996213275ef50df3567932796.jpeg",
    "gallery": [
      "/assets/sims/physio/447919e996213275ef50df3567932796.jpeg",
      "/assets/sims/physio/1725954531WhatsApp_Image_2024-09-10_at_1.15.44_PM.jpeg"
    ]
  },
  {
    "id": "world-physiotherapy-day-2024",
    "title": "World Physiotherapy Day 2024",
    "dateLabel": "September 02, 2024",
    "year": "2024",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/98d11b5f8c74ed7c48238730380c380a.jpeg",
    "gallery": [
      "/assets/sims/physio/98d11b5f8c74ed7c48238730380c380a.jpeg",
      "/assets/sims/physio/1725953862WhatsApp_Image_2024-09-10_at_12.58.40_PM.jpeg"
    ]
  },
  {
    "id": "world-stroke-day",
    "title": "World Stroke Day",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/989c39bc57ae9a234e3b431ee755afca.jpg",
    "gallery": [
      "/assets/sims/physio/989c39bc57ae9a234e3b431ee755afca.jpg",
      "/assets/sims/physio/1699006600v.jpg"
    ]
  },
  {
    "id": "world-physiotherapy-day-2022",
    "title": "World Physiotherapy Day 2022",
    "dateLabel": "2022",
    "year": "2022",
    "category": "Community & Health Drives",
    "image": "/assets/sims/physio/dfd2aaa79e07bc787f58096305ccf0e8.jpg",
    "gallery": [
      "/assets/sims/physio/dfd2aaa79e07bc787f58096305ccf0e8.jpg",
      "/assets/sims/physio/16990062792.jpg",
      "/assets/sims/physio/16990062793.jpg",
      "/assets/sims/physio/16990062794.jpg"
    ]
  },
  {
    "id": "teachers-day-2022",
    "title": "Teachers Day 2022",
    "dateLabel": "2022",
    "year": "2022",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/c072ce7b407eab925addb192aa6839f7.jpg",
    "gallery": [
      "/assets/sims/physio/c072ce7b407eab925addb192aa6839f7.jpg",
      "/assets/sims/physio/16990062211.jpg",
      "/assets/sims/physio/16990062212.jpg",
      "/assets/sims/physio/16990062214.jpg",
      "/assets/sims/physio/16990062215.jpg"
    ]
  },
  {
    "id": "republic-day-celebrations",
    "title": "Republic Day Celebrations",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/91c648b8721d31ffa15e4094457c89ec.png",
    "gallery": [
      "/assets/sims/physio/91c648b8721d31ffa15e4094457c89ec.png",
      "/assets/sims/physio/16990060502.png",
      "/assets/sims/physio/16990060513.jpg"
    ]
  },
  {
    "id": "monis-workshop",
    "title": "MONIS Workshop",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/6ad60b9cdd604ac00e541b91449c817d.jpg",
    "gallery": [
      "/assets/sims/physio/6ad60b9cdd604ac00e541b91449c817d.jpg",
      "/assets/sims/physio/16990011971.jpg",
      "/assets/sims/physio/16990011973.jpg",
      "/assets/sims/physio/16990011974.jpg",
      "/assets/sims/physio/16990011975.jpg"
    ]
  },
  {
    "id": "integrated-tapping-techiniques",
    "title": "Integrated Tapping Techniques",
    "dateLabel": "Campus Archive",
    "year": "Archive",
    "category": "Workshops & CMEs",
    "image": "/assets/sims/physio/42fae55293eba3ffc8e66277d0c93e14.jpg",
    "gallery": [
      "/assets/sims/physio/42fae55293eba3ffc8e66277d0c93e14.jpg",
      "/assets/sims/physio/16990010811.jpg",
      "/assets/sims/physio/16990010813.jpg",
      "/assets/sims/physio/16990010814.jpg",
      "/assets/sims/physio/16990010815.jpg"
    ]
  },
  {
    "id": "freshers-2022",
    "title": "Freshers 2022",
    "dateLabel": "2022",
    "year": "2022",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/a99f52c826ddd4e647aaa8c815beff28.jpg",
    "gallery": [
      "/assets/sims/physio/a99f52c826ddd4e647aaa8c815beff28.jpg",
      "/assets/sims/physio/16990009722.jpg",
      "/assets/sims/physio/16990009723.jpg"
    ]
  },
  {
    "id": "freshers-2021",
    "title": "Freshers 2021",
    "dateLabel": "2021",
    "year": "2021",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/ad3c5987f5671d3d579eb738798dd618.jpg",
    "gallery": [
      "/assets/sims/physio/ad3c5987f5671d3d579eb738798dd618.jpg",
      "/assets/sims/physio/16990009031.jpg",
      "/assets/sims/physio/16990009032.jpg",
      "/assets/sims/physio/16990009033.jpg",
      "/assets/sims/physio/16990009034.jpg"
    ]
  },
  {
    "id": "freshers-2020",
    "title": "Freshers 2020",
    "dateLabel": "2020",
    "year": "2020",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/3ee62e0d5573e7facb1799c2c55eac61.jpg",
    "gallery": [
      "/assets/sims/physio/3ee62e0d5573e7facb1799c2c55eac61.jpg",
      "/assets/sims/physio/16989856871.jpg",
      "/assets/sims/physio/16989856872.jpg",
      "/assets/sims/physio/16989856873.jpg",
      "/assets/sims/physio/16989856875.jpg"
    ]
  },
  {
    "id": "freshers-2023",
    "title": "Freshers 2023",
    "dateLabel": "2023",
    "year": "2023",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/d0d4a2cc13ce4ab3c95038f53743df89.jpg",
    "gallery": [
      "/assets/sims/physio/d0d4a2cc13ce4ab3c95038f53743df89.jpg",
      "/assets/sims/physio/16989854922.jpg",
      "/assets/sims/physio/16989854923.jpg",
      "/assets/sims/physio/16989854924.jpg"
    ]
  },
  {
    "id": "farewell-party-2023",
    "title": "Farewell Party 2023",
    "dateLabel": "2023",
    "year": "2023",
    "category": "Campus & Celebrations",
    "image": "/assets/sims/physio/b940534dc7dc3793c4c647daf6bbac3c.jpg",
    "gallery": [
      "/assets/sims/physio/b940534dc7dc3793c4c647daf6bbac3c.jpg",
      "/assets/sims/physio/16989853892.jpg",
      "/assets/sims/physio/16989853893.jpg",
      "/assets/sims/physio/16989853894.jpg",
      "/assets/sims/physio/16989853895.jpg"
    ]
  }
];

export const SYNCED_OUTREACH_PROGRAMS: SyncedOutreachProgram[] = [
  {
    "id": "outreach-1",
    "title": "SWACHHTA ACTION PLAN (one day massive cleaning program) ALONG with Dr. NTRUHS VICE CHANCELLOR AND REGISTRAR",
    "image": "/assets/sims/physio/17013016051.jpg",
    "gallery": [
      "/assets/sims/physio/17013016051.jpg",
      "/assets/sims/physio/17013016052.jpg",
      "/assets/sims/physio/17013016053.jpg",
      "/assets/sims/physio/17013016054.jpg"
    ]
  },
  {
    "id": "outreach-2",
    "title": "Azadi Ka Amrit MAHOTSAV Independence DAY CELEBRATIONS",
    "image": "/assets/sims/physio/17013016818.jpg",
    "gallery": [
      "/assets/sims/physio/17013016818.jpg",
      "/assets/sims/physio/17013018775.jpg",
      "/assets/sims/physio/17013018776.jpg",
      "/assets/sims/physio/17013018777.jpg"
    ]
  },
  {
    "id": "outreach-3",
    "title": "NATIONAL UNITY DAY CELEBRATIONS",
    "image": "/assets/sims/physio/17013019619.jpg",
    "gallery": [
      "/assets/sims/physio/17013019619.jpg",
      "/assets/sims/physio/170130196110.jpg",
      "/assets/sims/physio/170130196111.jpg"
    ]
  },
  {
    "id": "outreach-4",
    "title": "NATIONAL INTEGRATION CAMP (HYDERABAD) TELANGANA",
    "image": "/assets/sims/physio/170130202212.jpg",
    "gallery": [
      "/assets/sims/physio/170130202212.jpg",
      "/assets/sims/physio/170130202213.jpg",
      "/assets/sims/physio/170130202214.jpg",
      "/assets/sims/physio/170130202215.jpg"
    ]
  },
  {
    "id": "outreach-5",
    "title": "INTERNATIONAL YOGA DAY CELEBRATIONS",
    "image": "/assets/sims/physio/170130205216.jpg",
    "gallery": [
      "/assets/sims/physio/170130205216.jpg"
    ]
  },
  {
    "id": "outreach-6",
    "title": "MERI MAATI MERA DESH PLANTATION Programme IN COLLABORATION WITH NEHRU YUVA KENDRA",
    "image": "/assets/sims/physio/170130217317.jpg",
    "gallery": [
      "/assets/sims/physio/170130217317.jpg",
      "/assets/sims/physio/170130217318.jpg",
      "/assets/sims/physio/170130217319.jpg",
      "/assets/sims/physio/170130217320.jpg",
      "/assets/sims/physio/170130217321.jpg",
      "/assets/sims/physio/170130217322.jpg"
    ]
  },
  {
    "id": "outreach-7",
    "title": "NATIONAL YOUTH FESTIVAL 2023",
    "image": "/assets/sims/physio/170130226723.jpg",
    "gallery": [
      "/assets/sims/physio/170130226723.jpg",
      "/assets/sims/physio/170130226724.jpg",
      "/assets/sims/physio/170130226725.jpg",
      "/assets/sims/physio/170130226726.jpg",
      "/assets/sims/physio/170130226727.jpg",
      "/assets/sims/physio/170130226728.jpg"
    ]
  },
  {
    "id": "outreach-8",
    "title": "POSHAN MAHAN WEEK (CREATING AWARENESS ON NUTRITION AND HYGIENE) IN A SCHOOL AT DASARIPALEM",
    "image": "/assets/sims/physio/170130230729.jpg",
    "gallery": [
      "/assets/sims/physio/170130230729.jpg"
    ]
  },
  {
    "id": "outreach-9",
    "title": "NATIONAL MENTAL HEALTH WEEK CELEBRATIONS",
    "image": "/assets/sims/physio/170130236730.jpg",
    "gallery": [
      "/assets/sims/physio/170130236730.jpg",
      "/assets/sims/physio/170130236731.jpg",
      "/assets/sims/physio/170130236732.jpg"
    ]
  },
  {
    "id": "outreach-10",
    "title": "Women’s day celebration",
    "image": "/assets/sims/physio/170130239933.jpg",
    "gallery": [
      "/assets/sims/physio/170130239933.jpg"
    ]
  },
  {
    "id": "outreach-11",
    "title": "NATIONAL HUMAN RIGHTS DAY",
    "image": "/assets/sims/physio/170130245534.jpg",
    "gallery": [
      "/assets/sims/physio/170130245534.jpg",
      "/assets/sims/physio/170130245535.jpg",
      "/assets/sims/physio/170130245536.jpg"
    ]
  },
  {
    "id": "outreach-12",
    "title": "WORLD ENVIRONMENT DAY",
    "image": "/assets/sims/physio/170130248637.jpg",
    "gallery": [
      "/assets/sims/physio/170130248637.jpg"
    ]
  },
  {
    "id": "outreach-13",
    "title": "REPUBLIC DAY CELEBRATIONS",
    "image": "/assets/sims/physio/170130251538.jpg",
    "gallery": [
      "/assets/sims/physio/170130251538.jpg"
    ]
  },
  {
    "id": "outreach-14",
    "title": "WORLD HEALTH DAY CELEBRATIONS",
    "image": "/assets/sims/physio/170130259939.jpg",
    "gallery": [
      "/assets/sims/physio/170130259939.jpg",
      "/assets/sims/physio/170130259940.jpg",
      "/assets/sims/physio/170130259941.jpg",
      "/assets/sims/physio/170130259942.jpg"
    ]
  },
  {
    "id": "outreach-15",
    "title": "FREE MEDICAL CAMP",
    "image": "/assets/sims/physio/170130266443.jpg",
    "gallery": [
      "/assets/sims/physio/170130266443.jpg",
      "/assets/sims/physio/170130266444.jpg",
      "/assets/sims/physio/170130266445.jpg",
      "/assets/sims/physio/170130266446.jpg"
    ]
  },
  {
    "id": "outreach-16",
    "title": "CLEAN INDIA CAMPAIGN 2.0",
    "image": "/assets/sims/physio/170130276147.jpg",
    "gallery": [
      "/assets/sims/physio/170130276147.jpg",
      "/assets/sims/physio/170130276148.jpg",
      "/assets/sims/physio/170130276149.jpg",
      "/assets/sims/physio/170130276150.jpg"
    ]
  },
  {
    "id": "outreach-17",
    "title": "Ambedkar JAYANTHI CELEBRATIONS",
    "image": "/assets/sims/physio/170130282651.jpg",
    "gallery": [
      "/assets/sims/physio/170130282651.jpg",
      "/assets/sims/physio/170130282652.jpg",
      "/assets/sims/physio/170130282653.jpg"
    ]
  },
  {
    "id": "outreach-18",
    "title": "WORLD POPULATION DAY CELEBRATION",
    "image": "/assets/sims/physio/170130287154.jpg",
    "gallery": [
      "/assets/sims/physio/170130287154.jpg",
      "/assets/sims/physio/170130287155.jpg"
    ]
  },
  {
    "id": "outreach-19",
    "title": "JAGJEEVAN RAM JAYANTHI CELEBRATIONS",
    "image": "/assets/sims/physio/170130291156.jpg",
    "gallery": [
      "/assets/sims/physio/170130291156.jpg",
      "/assets/sims/physio/170130291157.jpg"
    ]
  },
  {
    "id": "outreach-20",
    "title": "TRAUMA AWARENESS CAMP",
    "image": "/assets/sims/physio/170130298458.jpg",
    "gallery": [
      "/assets/sims/physio/170130298458.jpg",
      "/assets/sims/physio/170130298459.jpg",
      "/assets/sims/physio/170130298460.jpg",
      "/assets/sims/physio/170130298461.jpg"
    ]
  },
  {
    "id": "outreach-21",
    "title": "WORLD PHYSIOTHERAPY DAY CELEBRATIONS",
    "image": "/assets/sims/physio/170130304362.jpg",
    "gallery": [
      "/assets/sims/physio/170130304362.jpg",
      "/assets/sims/physio/170130304363.jpg",
      "/assets/sims/physio/170130304364.jpg",
      "/assets/sims/physio/170130304365.jpg"
    ]
  }
];
