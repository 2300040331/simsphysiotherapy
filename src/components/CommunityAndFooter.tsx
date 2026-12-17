import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Maximize2,
  Phone,
} from 'lucide-react';
import {
  ALL_PAGES,
  APPROVALS,
  CONTACT_INFO,
  FAQS,
  LEADERSHIP_TEAM,
  NEWS_EVENTS,
  NewsItem,
  PageId,
  SIMS_CREST_LOGO,
  SISTER_INSTITUTIONS,
  TESTIMONIALS,
} from '../data/simsData';
import { LightboxImage, Reveal, SafeImage, TiltCard } from './MotionPrimitives';

interface CommunityAndFooterProps {
  onNavigate: (page: PageId) => void;
  onOpenEnquiry: (programLabel?: string) => void;
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

export const CommunityAndFooter: React.FC<CommunityAndFooterProps> = ({
  onNavigate,
  onOpenEnquiry,
  onOpenLightbox,
}) => {
  // Admissions quick eligibility checker state
  const [eligProgram, setEligProgram] = useState<'bpt' | 'mpt'>('bpt');
  const [eligCategory, setEligCategory] = useState<'general' | 'reserved'>('general');
  const [eligMarks, setEligMarks] = useState(65);

  const requiredPercent =
    eligProgram === 'bpt'
      ? eligCategory === 'general'
        ? 50
        : 40
      : eligCategory === 'general'
      ? 55
      : 50;
  const isEligible = eligMarks >= requiredPercent;

  // News & Outreach filter
  const [newsFilter, setNewsFilter] = useState<string>('All');
  const filteredNews =
    newsFilter === 'All'
      ? NEWS_EVENTS
      : NEWS_EVENTS.filter((n) => n.category === newsFilter);

  // FAQ accordion
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Contact form
  const [cFirst, setCFirst] = useState('');
  const [cLast, setCLast] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cMsg, setCMsg] = useState('');
  const [cError, setCError] = useState('');
  const [cSent, setCSent] = useState(false);

  const handleOpenNewsGallery = (item: NewsItem) => {
    const imgs = (item.gallery && item.gallery.length > 0 ? item.gallery : [item.image]).map(
      (src) => ({
        src,
        caption: `${item.title} (${item.dateLabel}) — ${item.summary}`,
      })
    );
    onOpenLightbox(imgs, 0);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCError('');
    if (!cFirst.trim() || !cLast.trim()) {
      setCError('Please provide your first and last name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cEmail.trim())) {
      setCError('Please enter a valid email address.');
      return;
    }
    if (!/^[+\d\s-]{8,16}$/.test(cPhone.trim())) {
      setCError('Please enter a valid contact phone number.');
      return;
    }
    if (cMsg.trim().length < 8) {
      setCError('Please write a brief message (at least 8 characters).');
      return;
    }
    setCSent(true);
  };

  return (
    <>
      {/* SECTION 7: APPROVALS MARQUEE, SISTER INSTITUTIONS & LEADERSHIP */}
      <section className="py-20 sm:py-28 bg-[#FAF8F3] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F3D24]/70 mb-3">
                Statutory Approvals & Affiliations
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                Recognized by National & State Health Authorities
              </h2>
            </div>
          </Reveal>
        </div>

        {/* Dual-track GPU Marquee of all 9 Official Logos */}
        <div className="marquee-container relative py-4 border-y border-[#0F3D24]/10 bg-white/70">
          <div className="animate-marquee flex items-center gap-6 px-3">
            {[...APPROVALS, ...APPROVALS].map((ap, i) => (
              <div
                key={`${ap.shortName}-${i}`}
                className="flex items-center gap-4 px-5 py-3.5 rounded-xl bg-[#FAF8F3] border border-[#0F3D24]/12 shrink-0 min-w-[240px]"
              >
                <div className="w-12 h-12 rounded-lg bg-white p-1 border border-[#0F3D24]/10 flex items-center justify-center shrink-0">
                  <SafeImage
                    src={ap.logo}
                    alt={ap.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0F3D24]">{ap.shortName}</p>
                  <p className="text-[11px] text-[#43564B] max-w-[160px] truncate">{ap.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-20 space-y-20">
          {/* Leadership & Graduation Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F3D24]/70 mb-2">
                  Academic & Institutional Leadership
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                  Guided by Seasoned Clinical & Educational Leaders
                </h2>
              </div>

              <div className="space-y-4">
                {LEADERSHIP_TEAM.map((leader) => (
                  <div
                    key={leader.name}
                    className="p-5 rounded-2xl bg-white border border-[#0F3D24]/12"
                  >
                    <p className="text-xs font-semibold text-[#9A7A2F]">{leader.role}</p>
                    <h3 className="font-serif text-2xl font-semibold text-[#0F3D24] mt-0.5">
                      {leader.name}
                    </h3>
                    <p className="text-sm text-[#14251C]/80 mt-2 leading-relaxed">
                      {leader.note}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    [
                      {
                        src: '/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg',
                        caption: 'Graduation Day 2026 — Leadership & Faculty Dignitaries at SIMS Institutions',
                      },
                    ],
                    0
                  )
                }
                className="group relative w-full rounded-2xl overflow-hidden border border-[#0F3D24]/15 bg-[#0F3D24] text-left cursor-pointer aspect-[4/3]"
              >
                <SafeImage
                  src="/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg"
                  alt="Graduation Day 2026 Leadership and Faculty"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D3520]/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#E8D49E]">
                      Convocation & Faculty Assembly
                    </p>
                    <p className="font-serif text-2xl font-semibold text-[#FAF8F3]">
                      Graduation Day — 2026
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-[#FAF8F3]/90 text-[#0F3D24] flex items-center justify-center shrink-0">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </button>
            </Reveal>
          </div>

          {/* SIMS Group of Institutions Directory */}
          <div>
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F3D24]/70 mb-2">
                    SIMS Group of Institutions · Since 1978
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                    Our Multidisciplinary Institutions
                  </h2>
                </div>
                <p className="text-sm text-[#43564B] max-w-md">
                  Eight specialized colleges cultivating excellence across Physiotherapy, Pharmacy, Nursing, Life Sciences, and Education.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SISTER_INSTITUTIONS.map((inst, idx) => (
                <Reveal key={inst.name} delay={idx * 45}>
                  <a
                    href={inst.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full p-5 rounded-xl bg-white border border-[#0F3D24]/12 hover:border-[#C9A452] hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-[#9A7A2F] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#0F3D24]/40 group-hover:text-[#0F3D24] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#0F3D24] mt-3 group-hover:text-[#0D3520]">
                      {inst.name}
                    </h3>
                    <p className="text-xs text-[#43564B] mt-1.5">{inst.focus}</p>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: ADMISSIONS CRITERIA & INTERACTIVE ELIGIBILITY ESTIMATOR */}
      <section
        id="admissions"
        className="py-20 sm:py-28 bg-gradient-to-br from-[#0F3D24] via-[#0D3520] to-[#082415] text-[#FAF8F3]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D49E] mb-3">
                  Admission Criteria · Dr. YSR University of Health Sciences
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FAF8F3] leading-tight">
                  Admissions & Eligibility Criteria
                </h2>
                <p className="mt-4 text-base text-[#FAF8F3]/80 leading-relaxed">
                  SIMS College of Physiotherapy follows the admission and eligibility norms prescribed by Dr. YSR University of Health Sciences (Dr. YSRUHS).
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C9A452] text-[#0F3D24] text-xs font-semibold hover:bg-[#E8D49E] transition-colors cursor-pointer whitespace-nowrap"
              >
                Full Admissions Page
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Official Criteria Cards */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="rounded-2xl bg-[#082415]/75 border border-[#C9A452]/25 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF8F3]">
                      BPT Admission Eligibility
                    </h3>
                    <span className="text-xs font-semibold text-[#E8D49E] tabular-nums">
                      10+2 · PCB / Vocational PT
                    </span>
                  </div>
                  <p className="text-sm text-[#FAF8F3]/85 leading-relaxed">
                    Candidates must have passed the 10+2 qualifying examination with English, Physics, Chemistry, and Biology (Botany & Zoology), or Vocational Physiotherapy at the 10+2 level. Applicants must pass individually in Physics, Chemistry, Biology, and English and obtain at least{' '}
                    <span className="font-semibold text-[#E8D49E] tabular-nums">50% aggregate marks</span> in Physics, Chemistry, and Biology (minimum{' '}
                    <span className="font-semibold text-[#E8D49E] tabular-nums">40% marks</span> for SC/ST/OBC categories).
                  </p>
                </div>
              </Reveal>

              <Reveal delay={90}>
                <div className="rounded-2xl bg-[#082415]/75 border border-[#C9A452]/25 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF8F3]">
                      MPT Admission Eligibility
                    </h3>
                    <span className="text-xs font-semibold text-[#E8D49E] tabular-nums">
                      BPT Degree · Age Limit Norm
                    </span>
                  </div>
                  <p className="text-sm text-[#FAF8F3]/85 leading-relaxed">
                    Candidates must hold a BPT degree from any recognized university with a minimum of{' '}
                    <span className="font-semibold text-[#E8D49E] tabular-nums">55% aggregate marks</span> (with 5% relaxation for SC/ST candidates). Applicants should not have completed{' '}
                    <span className="font-semibold text-[#E8D49E] tabular-nums">45 years of age</span> as on 31st December of the admission year (maximum age limit of{' '}
                    <span className="font-semibold text-[#E8D49E] tabular-nums">48 years</span> for SC and ST categories).
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Interactive Quick Eligibility Checker */}
            <Reveal delay={140} className="lg:col-span-5">
              <div className="rounded-2xl bg-[#FAF8F3] text-[#14251C] p-6 sm:p-8 border border-[#C9A452]/50 shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7A2F]">
                  Interactive Quick Check
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3D24] mt-1">
                  Check Your Eligibility
                </h3>

                <div className="mt-6 space-y-5">
                  <div>
                    <span className="block text-xs font-semibold text-[#14251C] mb-2">
                      Target Program
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['bpt', 'mpt'] as const).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setEligProgram(p)}
                          className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            eligProgram === p
                              ? 'bg-[#0F3D24] text-[#FAF8F3]'
                              : 'bg-[#EDE8DC] text-[#14251C] hover:bg-[#E2DBCB]'
                          }`}
                        >
                          {p === 'bpt' ? 'BPT (10+2 PCB)' : 'MPT (BPT Grad)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-[#14251C] mb-2">
                      Reservation Category
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setEligCategory('general')}
                        className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          eligCategory === 'general'
                            ? 'bg-[#0F3D24] text-[#FAF8F3]'
                            : 'bg-[#EDE8DC] text-[#14251C] hover:bg-[#E2DBCB]'
                        }`}
                      >
                        General / OC
                      </button>
                      <button
                        type="button"
                        onClick={() => setEligCategory('reserved')}
                        className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          eligCategory === 'reserved'
                            ? 'bg-[#0F3D24] text-[#FAF8F3]'
                            : 'bg-[#EDE8DC] text-[#14251C] hover:bg-[#E2DBCB]'
                        }`}
                      >
                        {eligProgram === 'bpt' ? 'SC / ST / OBC' : 'SC / ST'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold mb-2">
                      <label htmlFor="elig-slider">
                        {eligProgram === 'bpt' ? '10+2 PCB Aggregate %' : 'BPT Degree Aggregate %'}
                      </label>
                      <span className="text-[#0F3D24] text-sm tabular-nums">{eligMarks}%</span>
                    </div>
                    <input
                      id="elig-slider"
                      type="range"
                      min={30}
                      max={100}
                      value={eligMarks}
                      onChange={(e) => setEligMarks(Number(e.target.value))}
                      className="w-full accent-[#0F3D24] cursor-pointer"
                    />
                  </div>

                  <div
                    className={`p-4 rounded-xl border text-sm ${
                      isEligible
                        ? 'bg-[#0F3D24]/8 border-[#0F3D24]/25 text-[#0F3D24]'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    <p className="font-semibold">
                      {isEligible
                        ? `Eligible for ${eligProgram.toUpperCase()} Admission`
                        : `Minimum ${requiredPercent}% Required`}
                    </p>
                    <p className="text-xs mt-1 opacity-85 tabular-nums">
                      Dr. YSRUHS threshold for selected profile: {requiredPercent}% aggregate.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry(
                        eligProgram === 'bpt'
                          ? 'BPT — Bachelor of Physiotherapy (4½ Years)'
                          : 'MPT in Orthopaedics (2 Years)'
                      )
                    }
                    className="w-full py-3 px-5 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-sm font-semibold hover:bg-[#0D3520] transition-colors cursor-pointer"
                  >
                    Proceed to Admissions Enquiry
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 9: LATEST NEWS, EVENTS & COMMUNITY OUTREACH */}
      <section id="news" className="py-20 sm:py-28 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F3D24]/70 mb-2">
                  Campus Chronicles & NSS Outreach (2,500+ Beneficiaries)
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F3D24]">
                  News, Events & Community Camps
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {['All', '2026 Highlights', 'Workshops & CMEs', 'Community Outreach & NSS'].map(
                  (cat) => {
                    const active = newsFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNewsFilter(cat)}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#0F3D24] text-[#FAF8F3]'
                            : 'bg-[#EFEBE0] text-[#14251C]/80 hover:bg-[#E4DEC9]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  }
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('news')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C9A452] text-[#0F3D24] text-xs font-semibold hover:bg-[#E8D49E] transition-colors whitespace-nowrap cursor-pointer"
                >
                  View All 83 Events
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('outreach')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#0F3D24]/25 text-[#0F3D24] text-xs font-semibold hover:bg-[#0F3D24] hover:text-[#FAF8F3] transition-colors whitespace-nowrap cursor-pointer"
                >
                  21 Outreach Programs
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) * 70}>
                <TiltCard className="h-full rounded-2xl bg-white border border-[#0F3D24]/12 overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={() => handleOpenNewsGallery(item)}
                    className="group relative aspect-[16/10] w-full overflow-hidden bg-[#0D3520] text-left cursor-pointer"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF8F3]/90 text-[#0F3D24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#43564B] mb-2">
                        <span className="font-medium text-[#9A7A2F]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.dateLabel}</span>
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-[#0F3D24] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#14251C]/80 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenNewsGallery(item)}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D24] hover:text-[#9A7A2F] transition-colors cursor-pointer self-start"
                    >
                      View Event Photos
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: TESTIMONIALS & FAQS */}
      <section className="py-20 sm:py-28 bg-[#F3EFE6] border-y border-[#0F3D24]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Student Testimonials */}
          <div>
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-12">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F3D24]/70 mb-2">
                  Students from 20+ Indian States
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                  Student & Alumni Voices
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t, idx) => (
                <Reveal key={t.name} delay={idx * 80}>
                  <div className="h-full rounded-2xl bg-[#FAF8F3] border border-[#0F3D24]/12 p-7 flex flex-col justify-between">
                    <p className="font-serif text-lg sm:text-xl italic text-[#14251C] leading-relaxed">
                      “{t.quote}”
                    </p>
                    <div className="mt-6 pt-4 border-t border-[#0F3D24]/10">
                      <p className="font-semibold text-sm text-[#0F3D24]">{t.name}</p>
                      <p className="text-xs text-[#43564B] mt-0.5">{t.batch}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => onNavigate('alumni')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#0F3D24]/25 text-xs font-semibold text-[#0F3D24] hover:bg-[#0F3D24] hover:text-[#FAF8F3] transition-colors cursor-pointer"
              >
                Explore Alumni Network & Connect
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* FAQs */}
          <div className="max-w-3xl mx-auto">
            <Reveal>
              <div className="text-center mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F3D24]/70 mb-2">
                  Common Questions
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                  Frequently Asked Questions
                </h2>
              </div>
            </Reveal>

            <div className="divide-y divide-[#0F3D24]/12 rounded-2xl bg-[#FAF8F3] border border-[#0F3D24]/12 overflow-hidden">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#0F3D24]/[0.03] transition-colors cursor-pointer"
                    >
                      <span className="font-serif text-xl font-semibold text-[#0F3D24]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#0F3D24] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#14251C]/85 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: CONTACT & LOCATION */}
      <section id="contact" className="py-20 sm:py-28 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F3D24]/70 mb-2">
                  Visit or Write to Us
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F3D24]">
                  Contact Campus
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#14251C]/80 leading-relaxed">
                  Reach our admissions office, clinical OPD desk, or administrative secretariat on the Guntur–Vijayawada Highway.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-[#0F3D24]/12">
                  <MapPin className="w-5 h-5 text-[#0F3D24] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#9A7A2F]">Campus Address</p>
                    <p className="text-sm text-[#14251C] mt-0.5 leading-relaxed">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-[#0F3D24]/12">
                  <Phone className="w-5 h-5 text-[#0F3D24] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#9A7A2F]">Telephone & Admissions</p>
                    <p className="text-sm text-[#14251C] mt-0.5 tabular-nums">
                      {CONTACT_INFO.phones.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-[#0F3D24]/12">
                  <Mail className="w-5 h-5 text-[#0F3D24] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#9A7A2F]">Official Email</p>
                    <p className="text-sm text-[#14251C] mt-0.5">
                      {CONTACT_INFO.emails.join(' · ')}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F3D24] hover:text-[#9A7A2F] cursor-pointer pt-1"
                >
                  Open Interactive Campus Map & Location Page
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#0F3D24]/12 p-6 sm:p-9">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3D24] mb-6">
                  Send Us A Message
                </h3>

                {cSent ? (
                  <div className="py-10 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-[#0F3D24] mx-auto" />
                    <h4 className="font-serif text-2xl font-semibold text-[#0F3D24]">
                      Message Sent Successfully
                    </h4>
                    <p className="text-sm text-[#43564B] max-w-md mx-auto">
                      Thank you, {cFirst} {cLast}. Our campus desk will reply to {cEmail} shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCSent(false);
                        setCFirst('');
                        setCLast('');
                        setCEmail('');
                        setCPhone('');
                        setCMsg('');
                      }}
                      className="mt-3 px-5 py-2.5 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-xs font-semibold cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                    {cError && (
                      <div
                        role="alert"
                        className="px-4 py-2.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs font-medium"
                      >
                        {cError}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="c-first" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                          First Name *
                        </label>
                        <input
                          id="c-first"
                          type="text"
                          value={cFirst}
                          onChange={(e) => setCFirst(e.target.value)}
                          placeholder="First name"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="c-last" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                          Last Name *
                        </label>
                        <input
                          id="c-last"
                          type="text"
                          value={cLast}
                          onChange={(e) => setCLast(e.target.value)}
                          placeholder="Last name"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="c-email" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                          Email *
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          value={cEmail}
                          onChange={(e) => setCEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="c-phone" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          value={cPhone}
                          onChange={(e) => setCPhone(e.target.value)}
                          placeholder="+91 98495 03803"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-msg" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                        Message *
                      </label>
                      <textarea
                        id="c-msg"
                        rows={4}
                        value={cMsg}
                        onChange={(e) => setCMsg(e.target.value)}
                        placeholder="How can our faculty or admissions office assist you?"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-3 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-sm font-semibold hover:bg-[#0D3520] transition-colors cursor-pointer"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

/* ============================================================================
   QUIET INSTITUTIONAL FOOTER — COMPLETE 13-PAGE DIRECTORY FOR ALL VIEWS
   ============================================================================ */
export const SiteFooter: React.FC<{ onNavigate: (page: PageId) => void }> = ({
  onNavigate,
}) => {
  const navCol1 = ALL_PAGES.slice(0, 7);
  const navCol2 = ALL_PAGES.slice(7);

  return (
    <footer className="bg-[#0D3520] text-[#FAF8F3] border-t border-[#C9A452]/25">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-xl bg-white p-1 border border-[#C9A452]/50 shrink-0">
                <SafeImage
                  src={SIMS_CREST_LOGO}
                  alt="SIMS Group of Institutions Crest"
                  className="w-full h-full object-contain"
                />
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#FAF8F3]">
                  SIMS College of Physiotherapy
                </p>
                <p className="text-xs text-[#E8D49E]">
                  First Physiotherapy College in Andhra Pradesh · Est. 1996
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF8F3]/75 leading-relaxed max-w-md">
              {CONTACT_INFO.address}
            </p>
          </div>

          <div className="md:col-span-2 space-y-2 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E8D49E] mb-3">
              Academics
            </p>
            {navCol1.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onNavigate(p.id)}
                className="block text-left text-[#FAF8F3]/80 hover:text-[#E8D49E] transition-colors cursor-pointer"
              >
                {p.shortLabel}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E8D49E] mb-3">
              Research & Campus
            </p>
            {navCol2.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onNavigate(p.id)}
                className="block text-left text-[#FAF8F3]/80 hover:text-[#E8D49E] transition-colors cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E8D49E] mb-3">
              Contact & Desk
            </p>
            <p className="text-[#FAF8F3]/85 tabular-nums">Tel: {CONTACT_INFO.phones[0]}</p>
            <p className="text-[#FAF8F3]/85 tabular-nums">Mobile: {CONTACT_INFO.phones[1]}</p>
            <p className="text-[#FAF8F3]/85 tabular-nums">Fax: {CONTACT_INFO.fax}</p>
            <p className="text-[#FAF8F3]/85">{CONTACT_INFO.emails[0]}</p>
            <p className="text-[#FAF8F3]/85">{CONTACT_INFO.emails[1]}</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#C9A452]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8D49E]/80">
          <p>© 2026 SIMS College of Physiotherapy · SIMS Group of Institutions. All Rights Reserved.</p>
          <p>Affiliated to Dr. YSR University of Health Sciences, Andhra Pradesh</p>
        </div>
      </div>
    </footer>
  );
};
