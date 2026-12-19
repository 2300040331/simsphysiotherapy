import { GoldRule, MotionGrid } from './MotionPrimitives';
import { LeadershipGallery } from './LeadershipGallery';
import { motion } from 'framer-motion';
import { Pill } from './MotionPrimitives';
import React, { useState } from 'react';
import { EligibilityChecker } from './InstitutionDetails';
import { Marquee } from './Marquee';
import { AlumniVoices } from './AlumniVoices';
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
  APPROVALS,
  CONTACT_INFO,
  FAQS,
  NEWS_EVENTS,
  NewsItem,
  PageId,
  SIMS_CREST_LOGO,
  SISTER_INSTITUTIONS,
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
      <section className="py-20 sm:py-28 ivory-subtle-grain overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <GoldRule className="mb-3" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967227] mb-3">
                Statutory Approvals & Affiliations
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F3D24]">
                Recognized by National & State <em className="editorial-accent">Health Authorities</em>
              </h2>
            </div>
          </Reveal>
        </div>

        <Marquee continuous label="SIMS accreditations and academic partners" className="approval-marquee relative py-4 border-y border-[#D8C7A0]/65 bg-[#FCF9F2]/85">
          {APPROVALS.map((ap) => (
            <div
              key={ap.shortName}
              className="flex items-center gap-3 px-4 py-4 rounded-xl bg-[#FCF9F2] border border-[#E9DEC7] shadow-[0_8px_22px_-16px_rgba(8,36,21,0.22)] w-[min(296px,88vw)]"
            >
              <div className="w-12 h-12 rounded-lg bg-white p-1 border border-[#E9DEC7] flex items-center justify-center shrink-0">
                <SafeImage
                  src={ap.logo}
                  alt={ap.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0F3D24]">{ap.shortName}</p>
                <p className="mt-0.5 text-xs leading-4 text-[#36453C] whitespace-normal [overflow-wrap:anywhere]">{ap.name}</p>
              </div>
            </div>
          ))}
        </Marquee>

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-20 space-y-20">
          <LeadershipGallery onOpenLightbox={onOpenLightbox} />

          {/* SIMS Group of Institutions Directory */}
          <div>
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <GoldRule className="mb-3" />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967227] mb-2">
                    SIMS Group of Institutions · Since 1978
                  </p>
                  <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F3D24]">
                    Our <em className="editorial-accent">Multidisciplinary Institutions</em>
                  </h2>
                </div>
                <p className="text-sm text-[#36453C] max-w-md">
                  Eight specialized colleges cultivating excellence across Physiotherapy, Pharmacy, Nursing, Life Sciences, and Education.
                </p>
              </div>
            </Reveal>

            <MotionGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SISTER_INSTITUTIONS.map((inst, idx) => (
                <Reveal key={inst.name} delay={idx * 45}>
                  <a
                    href={inst.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group color-card institution-card block h-full p-5 rounded-xl"
                    data-tone={idx % 4}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="color-card-badge tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <ArrowUpRight className="color-card-arrow h-5 w-5" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold mt-3">
                      {inst.name}
                    </h3>
                    <p className="text-xs mt-1.5">{inst.focus}</p>
                  </a>
                </Reveal>
              ))}
            </MotionGrid>
          </div>
        </div>
      </section>

      {/* SECTION 8: ADMISSIONS CRITERIA & INTERACTIVE ELIGIBILITY ESTIMATOR */}
      <section
        id="admissions"
        className="relative isolate overflow-hidden py-20 sm:py-28 admissions-forest-espresso border-y border-[#E6C87E]/30 text-[#FAF8F3]"
      >
        <div aria-hidden="true" className="hero-vertical-sheen pointer-events-none absolute inset-0 -z-10 opacity-45" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-3xl">
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0DC9E] mb-3">
                  Admission Criteria · Dr. NTR University of Health Sciences
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FCF9F2] leading-tight">
                  Admissions & <em className="editorial-accent">Eligibility Criteria</em>
                </h2>
                <p className="mt-4 text-base text-[#FAF8F3]/85 leading-relaxed">
                  SIMS College of Physiotherapy follows the admission and eligibility norms prescribed by Dr. NTR University of Health Sciences (Dr. NTRUHS).
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="gold-foil-btn self-start inline-flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap"
              >
                Full Admissions Page
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <MotionGrid className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Official Criteria Cards */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="leather-detail-card rounded-2xl border border-[#E6C87E]/35 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FCF9F2]">
                      BPT Admission Eligibility
                    </h3>
                    <span className="text-xs font-semibold text-[#F4E1AC] tabular-nums">
                      10+2 · Bi.PC
                    </span>
                  </div>
                  <p className="text-sm text-[#FAF8F3]/85 leading-relaxed">
                    BPT requires 10+2 with Bi.PC. The program includes 4 years of academic study and 1 year of clinical internship.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={90}>
                <div className="leather-scholarship-plaque rounded-2xl border border-[#E6C87E]/35 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FCF9F2]">
                      MPT Admission Eligibility
                    </h3>
                    <span className="text-xs font-semibold text-[#F4E1AC] tabular-nums">
                      BPT Degree · 55% Minimum
                    </span>
                  </div>
                  <p className="text-sm text-[#FAF8F3]/85 leading-relaxed">
                    MPT is a 2-year program. Applicants must hold a BPT degree with a minimum of 55%.
                  </p>
                </div>
              </Reveal>
            </div>

            <EligibilityChecker onEnquire={onOpenEnquiry} />
          </MotionGrid>
        </div>
      </section>

      {/* SECTION 9: LATEST NEWS, EVENTS & COMMUNITY OUTREACH */}
      <section id="news" className="py-20 sm:py-28 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967227] mb-2">
                  Campus Chronicles & NSS Outreach (2,500+ Beneficiaries)
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F3D24]">
                  News, Events & <em className="editorial-accent">Community Camps</em>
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
                            ? 'bg-[#0F3D24] text-[#F4E1AC] border border-[#0F3D24]'
                            : 'bg-[#FCF9F2] text-[#36453C] border border-[#E9DEC7] hover:border-[#D2AC58]'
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
                  className="gold-foil-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer"
                >
                  View All 83 Events
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('outreach')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#D8C7A0] bg-[#FCF9F2] text-[#0F3D24] text-xs font-semibold hover:bg-[#0F3D24] hover:text-[#F4E1AC] transition-colors whitespace-nowrap cursor-pointer"
                >
                  21 Outreach Programs
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </Reveal>

          <MotionGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) * 70}>
                <TiltCard className="h-full rounded-2xl bg-[#FCF9F2] border border-[#E9DEC7] overflow-hidden flex flex-col shadow-[0_14px_34px_-22px_rgba(8,36,21,0.28)]">
                  <button
                    type="button"
                    onClick={() => handleOpenNewsGallery(item)}
                    className="group relative aspect-[16/10] w-full overflow-hidden bg-[#082415] text-left cursor-pointer"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#082415]/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FCF9F2]/92 text-[#0F3D24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#36453C] mb-2">
                        <span className="font-semibold text-[#967227]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.dateLabel}</span>
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-[#0F3D24] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#36453C] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenNewsGallery(item)}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D24] hover:text-[#967227] transition-colors cursor-pointer self-start"
                    >
                      View Event Photos
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </MotionGrid>
        </div>
      </section>

      {/* SECTION 10: TESTIMONIALS & FAQS */}
      <section className="py-20 sm:py-28 ivory-subtle-grain border-y border-[#E9DEC7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Student Testimonials */}
          <div>
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-12">
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967227] mb-2">
                  Students from 20+ Indian States
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F3D24]">
                  Student & <em className="editorial-accent">Alumni Voices</em>
                </h2>
              </div>
            </Reveal>

            <AlumniVoices />
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => onNavigate('alumni')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#D8C7A0] bg-[#FCF9F2] text-xs font-semibold text-[#0F3D24] hover:bg-[#0F3D24] hover:text-[#F4E1AC] hover:border-[#0F3D24] transition-colors cursor-pointer"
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
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967227] mb-2">
                  Common Questions
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F3D24]">
                  Frequently <em className="editorial-accent">Asked Questions</em>
                </h2>
              </div>
            </Reveal>

            <div className="divide-y divide-[#E9DEC7] rounded-2xl bg-[#FCF9F2] border border-[#E9DEC7] shadow-[0_14px_34px_-24px_rgba(8,36,21,0.22)] overflow-hidden">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <motion.div layout="position" transition={{type:"spring",stiffness:340,damping:32}} key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F4EEE0]/65 transition-colors cursor-pointer"
                    >
                      <span className="font-serif text-xl sm:text-2xl font-semibold text-[#0F3D24]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#967227] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="answer px-6 pb-5 text-sm text-[#36453C] leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: CONTACT & LOCATION */}
      <section id="contact" className="relative isolate overflow-hidden py-20 sm:py-28 contact-emerald-espresso text-[#FAF8F3]">
        <div aria-hidden="true" className="hero-vertical-sheen pointer-events-none absolute inset-0 -z-10 opacity-35" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <MotionGrid className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0DC9E] mb-2">
                  Visit or Write to Us
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FCF9F2]">
                  Contact <em className="editorial-accent">Campus</em>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#FAF8F3]/80 leading-relaxed">
                  Reach our admissions office, clinical OPD desk, or administrative secretariat on the Guntur–Vijayawada Highway.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="contact-info-card flex items-start gap-3.5 p-4 rounded-xl border border-[#E6C87E]/30">
                  <MapPin className="w-5 h-5 text-[#F0DC9E] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#F0DC9E]">Campus Address</p>
                    <p className="text-sm text-[#FAF8F3] mt-0.5 leading-relaxed">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="contact-info-card flex items-start gap-3.5 p-4 rounded-xl border border-[#E6C87E]/30">
                  <Phone className="w-5 h-5 text-[#F0DC9E] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#F0DC9E]">Telephone & Admissions</p>
                    <p className="text-sm text-[#FAF8F3] mt-0.5 tabular-nums">
                      {CONTACT_INFO.phones.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="contact-info-card flex items-start gap-3.5 p-4 rounded-xl border border-[#E6C87E]/30">
                  <Mail className="w-5 h-5 text-[#F0DC9E] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#F0DC9E]">Official Email</p>
                    <p className="text-sm text-[#FAF8F3] mt-0.5">
                      {CONTACT_INFO.emails.join(' · ')}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4E1AC] hover:text-[#FCF9F2] cursor-pointer pt-1 transition-colors"
                >
                  Open Interactive Campus Map & Location Page
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-7">
              <div className="contact-enquiry-glass rounded-2xl border border-[#E6C87E]/35 p-6 sm:p-9">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FCF9F2] mb-6">
                  Send Us A Message
                </h3>

                {cSent ? (
                  <div className="py-10 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-[#F0DC9E] mx-auto" />
                    <h4 className="font-serif text-2xl font-semibold text-[#FCF9F2]">
                      Message Sent Successfully
                    </h4>
                    <p className="text-sm text-[#FAF8F3]/85 max-w-md mx-auto">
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
                      className="gold-foil-btn mt-3 px-5 py-2.5 rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                    {cError && (
                      <div
                        role="alert"
                        className="px-4 py-2.5 rounded-lg bg-[#2B180F]/85 border border-[#E6C87E]/60 text-[#F4E1AC] text-xs font-medium"
                      >
                        {cError}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="c-first" className="block text-xs font-semibold text-[#F0DC9E] mb-1.5">
                          First Name *
                        </label>
                        <input
                          id="c-first"
                          type="text"
                          value={cFirst}
                          onChange={(e) => setCFirst(e.target.value)}
                          placeholder="First name"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#082415]/60 border border-[#E6C87E]/30 text-sm text-[#FAF8F3] placeholder:text-[#FAF8F3]/45 focus:border-[#F0DC9E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="c-last" className="block text-xs font-semibold text-[#F0DC9E] mb-1.5">
                          Last Name *
                        </label>
                        <input
                          id="c-last"
                          type="text"
                          value={cLast}
                          onChange={(e) => setCLast(e.target.value)}
                          placeholder="Last name"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#082415]/60 border border-[#E6C87E]/30 text-sm text-[#FAF8F3] placeholder:text-[#FAF8F3]/45 focus:border-[#F0DC9E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="c-email" className="block text-xs font-semibold text-[#F0DC9E] mb-1.5">
                          Email *
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          value={cEmail}
                          onChange={(e) => setCEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#082415]/60 border border-[#E6C87E]/30 text-sm text-[#FAF8F3] placeholder:text-[#FAF8F3]/45 focus:border-[#F0DC9E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="c-phone" className="block text-xs font-semibold text-[#F0DC9E] mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          value={cPhone}
                          onChange={(e) => setCPhone(e.target.value)}
                          placeholder="+91 95814 64444"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#082415]/60 border border-[#E6C87E]/30 text-sm text-[#FAF8F3] placeholder:text-[#FAF8F3]/45 focus:border-[#F0DC9E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-msg" className="block text-xs font-semibold text-[#F0DC9E] mb-1.5">
                        Message *
                      </label>
                      <textarea
                        id="c-msg"
                        rows={4}
                        value={cMsg}
                        onChange={(e) => setCMsg(e.target.value)}
                        placeholder="How can our faculty or admissions office assist you?"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#082415]/60 border border-[#E6C87E]/30 text-sm text-[#FAF8F3] placeholder:text-[#FAF8F3]/45 focus:border-[#F0DC9E] focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="gold-foil-btn px-7 py-3 rounded-lg text-sm font-bold transition cursor-pointer"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </MotionGrid>
        </div>
      </section>
    </>
  );
};

/* ============================================================================
   QUIET INSTITUTIONAL FOOTER — COMPLETE 13-PAGE DIRECTORY FOR ALL VIEWS
   ============================================================================ */
export const SiteFooter: React.FC = () => {
  return (
    <footer className="relative isolate overflow-hidden footer-vertical-green-gold text-[#FAF8F3] border-t border-[#E6C87E]/40">
      <div aria-hidden="true" className="footer-vertical-ribs pointer-events-none absolute inset-0 -z-10 opacity-45" />
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <MotionGrid className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-xl bg-white p-1 border border-[#E6C87E]/55 shadow-md shrink-0">
                <SafeImage src={SIMS_CREST_LOGO} alt="SIMS Group of Institutions Crest" className="w-full h-full object-contain" />
              </span>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#FCF9F2]">SIMS College of Physiotherapy</p>
                <p className="text-xs text-[#F4E1AC]">First Physiotherapy College in Andhra Pradesh · Est. 1996</p>
              </div>
            </div>
            <p className="text-sm text-[#FAF8F3]/80 leading-relaxed max-w-md">{CONTACT_INFO.address}</p>
          </div>

          <div className="md:col-span-5 space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F4E1AC] mb-3">Contact & Desk</p>
            <p className="text-[#FAF8F3]/90 tabular-nums">Mobile: {CONTACT_INFO.phones[0]}</p>
            <p className="text-[#FAF8F3]/90 tabular-nums">Mobile: {CONTACT_INFO.phones[1]}</p>
            <p className="text-[#FAF8F3]/90 tabular-nums">Mobile: {CONTACT_INFO.phones[2]}</p>
            <p className="text-[#FAF8F3]/90">{CONTACT_INFO.emails[0]}</p>
            <p className="text-[#FAF8F3]/90">{CONTACT_INFO.emails[1]}</p>
          </div>
        </MotionGrid>

        <div className="mt-12 pt-6 border-t border-[#F4E1AC]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F4E1AC]/90">
          <p>© 2026 SIMS College of Physiotherapy · SIMS Group of Institutions. All Rights Reserved.</p>
          <p>Affiliated to Dr. NTR University of Health Sciences, Andhra Pradesh</p>
        </div>
      </div>
    </footer>
  );
};
