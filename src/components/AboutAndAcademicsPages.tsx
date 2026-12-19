import { GoldRule, MotionGrid, MotionList, EditorialTitle } from './MotionPrimitives';
import { FounderMessage } from './FounderMessage';
import { motion } from 'framer-motion';
import { Pill } from './MotionPrimitives';
import React, { useState } from 'react';
import { EligibilityChecker, EmergingSpecialties, ClinicalFacilities } from './InstitutionDetails';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ExternalLink,
  FileText,
  Maximize2,
} from 'lucide-react';
import {
  ABOUT_TABS,
  APPROVALS,
  CPD_WORKSHOPS,
  DISTINCTION_RECORDS,
  FACILITIES,
  FAQS,
  LEADERSHIP_TEAM,
  MOUS,
  NIRF_DISCLOSURES,
  PageId,
  PROGRAMS,
  QUALITY_POLICY,
  SIMS_CREST_LOGO,
  SISTER_INSTITUTIONS,
} from '../data/simsData';
import { LightboxImage, Reveal, SafeImage, TiltCard } from './MotionPrimitives';
import { PageSubHeader } from './PageSubHeader';

interface SharedPageProps {
  onNavigate: (page: PageId) => void;
  onOpenEnquiry: (programLabel?: string) => void;
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

/* ============================================================================
   1. ABOUT US PAGE (aboutus.php)
   ============================================================================ */
export const AboutPage: React.FC<SharedPageProps> = ({
  onNavigate,
  onOpenLightbox,
}) => {
  const [activeTab, setActiveTab] = useState(ABOUT_TABS[0].id);
  const currentTab = ABOUT_TABS.find((t) => t.id === activeTab) || ABOUT_TABS[0];

  return (
    <div>
      <PageSubHeader
        pageId="about"
        kicker="Established 1996 · First Physiotherapy College in Andhra Pradesh"
        title="About SIMS College of Physiotherapy"
        subtitle="Three decades of value-based education, clinical mentorship, and global physiotherapy vision in Guntur."
      />

      {/* Interactive Narrative + All Four Pillars */}
      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Interactive Focus View */}
          <Reveal delay={70} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    ABOUT_TABS.map((t) => ({
                      src: t.image,
                      caption: `${t.title} — ${t.heading}`,
                    })),
                    ABOUT_TABS.findIndex((t) => t.id === currentTab.id)
                  )
                }
                className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#0F3D24]/15 bg-[#0F3D24] text-left cursor-pointer"
              >
                <SafeImage
                  src={currentTab.image}
                  alt={currentTab.heading}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D24]/80 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF8F3]/90 text-[#0F3D24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs font-semibold text-[#F0DC9E]">{currentTab.index} · {currentTab.title}</p>
                  <p className="font-serif text-xl font-semibold text-[#FAF8F3] mt-0.5">{currentTab.heading}</p>
                </div>
              </button>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap gap-2 border-b border-[#0F3D24]/12 pb-3">
                {ABOUT_TABS.map((tab) => {
                  const active = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      aria-pressed={active} className={`switch-pill relative isolate rounded-full px-4 py-3 text-xs sm:text-sm font-semibold ${active ? "text-white" : "bg-[#EFE8D8] text-[#0F3D24]"}`}>
                      {active && <Pill id="tab" />}
                      {tab.index}. {tab.title}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                  <EditorialTitle text={currentTab.heading} />
                </h2>
                {currentTab.paragraphs.map((p) => (
                  <p key={p.slice(0, 28)} className="text-base text-[#36453C]/85 leading-relaxed max-w-prose">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Complete 4-Chapter Editorial Breakdown */}
          <Reveal delay={70} className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-[#0F3D24]/12">
            {ABOUT_TABS.map((tab) => (
              <div
                key={tab.id}
                className="rounded-2xl bg-white border border-[#0F3D24]/12 p-7 space-y-3"
              >
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D24]">
                  {tab.index} · {tab.title}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F3D24]">
                  <EditorialTitle text={tab.heading} />
                </h3>
                {tab.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="text-sm text-[#36453C]/80 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </Reveal>

          {/* Quality Policy & Objectives */}
          <Reveal delay={70} className="emerald-panel-mesh rounded-2xl text-[#FAF8F3] p-8 sm:p-10 border border-[#E6C87E]/30 shadow-[0_20px_50px_-14px_rgba(6,28,16,0.38)]">
            <MotionGrid className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F0DC9E]">
                  {QUALITY_POLICY.isoNote}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F3]">
                  <EditorialTitle text={QUALITY_POLICY.title} />
                </h2>
                <p className="text-sm text-[#FAF8F3]/80 leading-relaxed">
                  SIMS College of Physiotherapy integrates statutory compliance, evidence-based clinical teaching, and community service into every academic year.
                </p>
              </div>
              <ul className="lg:col-span-7 space-y-3">
                {QUALITY_POLICY.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-sm text-[#FAF8F3]/90 leading-relaxed">
                    <Check className="w-4 h-4 text-[#D2AC58] mt-1 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </MotionGrid>
          </Reveal>
        </div>
      </section>

      <FounderMessage />

      {/* Leadership, Approvals & Sister Institutions */}
      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal delay={70}>
            <GoldRule className="mb-3" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24] mb-8">
              Academic & <em className="editorial-accent">Institutional Leadership</em>
            </h2>
            <MotionGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LEADERSHIP_TEAM.map((l) => (
                <div key={l.name} className="p-6 rounded-2xl bg-white border border-[#0F3D24]/12">
                  <p className="text-xs font-semibold text-[#0F3D24]">{l.role}</p>
                  <h3 className="font-serif text-2xl font-semibold text-[#0F3D24] mt-1">{l.name}</h3>
                  <p className="text-sm text-[#36453C]/80 mt-2.5 leading-relaxed">{l.note}</p>
                </div>
              ))}
            </MotionGrid>
          </Reveal>

          <Reveal delay={70}>
            <GoldRule className="mb-3" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24] mb-6">
              Statutory Approvals <em className="editorial-accent">& Affiliations</em>
            </h2>
            <MotionGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {APPROVALS.map((ap) => (
                <div key={ap.shortName} className="p-4 rounded-xl bg-white border border-[#0F3D24]/12 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg bg-[#FAF8F3] p-1 border border-[#0F3D24]/10 shrink-0">
                    <SafeImage src={ap.logo} alt={ap.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#0F3D24]">{ap.shortName}</p>
                    <p className="text-[11px] text-[#36453C] truncate">{ap.name}</p>
                  </div>
                </div>
              ))}
            </MotionGrid>
          </Reveal>

          <Reveal delay={70}>
            <GoldRule className="mb-3" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24] mb-6">
              SIMS Group of Institutions <em className="editorial-accent">(Est. 1978)</em>
            </h2>
            <MotionGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SISTER_INSTITUTIONS.map((inst, idx) => (
                <a
                  key={inst.name}
                  href={inst.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 rounded-xl bg-white border border-[#0F3D24]/12 hover:border-[#D2AC58] transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0F3D24] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#0F3D24]/45 group-hover:text-[#0F3D24]" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#0F3D24] mt-2">{inst.name}</h3>
                  <p className="text-xs text-[#36453C] mt-1">{inst.focus}</p>
                </a>
              ))}
            </MotionGrid>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   2. PROGRAMS PAGE (programs.php — BPT & MPT)
   ============================================================================ */
export const ProgramsPage: React.FC<SharedPageProps> = ({
  onNavigate,
  onOpenEnquiry,
  onOpenLightbox,
}) => {
  const [selectedSpecialtyIdx, setSelectedSpecialtyIdx] = useState(0);
  React.useEffect(() => {
    const degree = window.location.hash.match(/^#\/programs\/(bpt|mpt)$/i)?.[1];
    if (!degree) return;
    const heading = document.getElementById('curriculum-' + degree.toLowerCase());
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, []);
  const bpt = PROGRAMS[0];
  const mpt = PROGRAMS[1];

  return (
    <div>
      <PageSubHeader
        pageId="programs"
        kicker="Dr. NTR University of Health Sciences Affiliated"
        title="Physiotherapy Degree Programs"
        subtitle="Undergraduate (BPT) with 2nd-year clinical training and Andhra Pradesh’s pioneer Postgraduate (MPT) program across four clinical specialties."
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* BPT Section */}
          <Reveal delay={70} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <GoldRule className="mb-3" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F3D24]">
                {bpt.code} · {bpt.duration}
              </p>
              <h2 id="curriculum-bpt" tabIndex={-1} className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                <EditorialTitle text={bpt.title} />
              </h2>
              <p className="text-base text-[#36453C]/85 leading-relaxed">{bpt.summary}</p>
              <p className="text-sm font-medium text-[#0F3D24]">{bpt.tagLine}</p>

              <ul className="space-y-2.5 pt-2">
                {bpt.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-[#36453C]/85">
                    <Check className="w-4 h-4 text-[#0F3D24] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('BPT — Bachelor of Physiotherapy (5 Years)')}
                  className="gold-foil-btn px-6 py-3 rounded-lg text-sm font-semibold cursor-pointer"
                >
                  Apply / Enquire for BPT
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('admissions')}
                  className="px-5 py-3 rounded-lg border border-[#0F3D24]/25 text-[#0F3D24] text-sm font-semibold hover:bg-[#0F3D24]/5 transition-colors cursor-pointer"
                >
                  Check BPT Eligibility
                </button>
              </div>
            </div>

            <MotionGrid className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { src: bpt.image, caption: 'BPT Clinical Assessment & Practical Training' },
                { src: bpt.secondaryImage, caption: 'Supervised Outpatient Rehabilitation at SIMS' },
              ].map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      [
                        { src: bpt.image, caption: 'BPT Clinical Assessment & Practical Training' },
                        { src: bpt.secondaryImage, caption: 'Supervised Outpatient Rehabilitation at SIMS' },
                      ],
                      i
                    )
                  }
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#0F3D24]/15 bg-[#0F3D24] cursor-pointer text-left"
                >
                  <SafeImage
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D24]/80 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-3 right-3 text-xs font-medium text-[#FAF8F3]">
                    {img.caption}
                  </p>
                </button>
              ))}
            </MotionGrid>
          </Reveal>

          {/* MPT Section */}
          <Reveal delay={70} className="admissions-forest-espresso rounded-2xl text-[#FAF8F3] p-8 sm:p-12 border border-[#E6C87E]/30 shadow-[0_20px_50px_-14px_rgba(6,28,16,0.42)]">
            <MotionGrid className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-5">
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F0DC9E]">
                  {mpt.code} · {mpt.duration}
                </p>
                <h2 id="curriculum-mpt" tabIndex={-1} className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F3]">
                  <EditorialTitle text={mpt.title} />
                </h2>
                <p className="text-base text-[#FAF8F3]/85 leading-relaxed">{mpt.summary}</p>
                <p className="text-sm font-medium text-[#F0DC9E]">{mpt.tagLine}</p>

                <ul className="space-y-2.5">
                  {mpt.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#FAF8F3]/90">
                      <Check className="w-4 h-4 text-[#D2AC58] mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {mpt.specialties && (
                  <div className="pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F0DC9E] mb-3">
                      Offered MPT Specializations (4 Tracks)
                    </p>
                    <MotionGrid className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {mpt.specialties.map((spec, idx) => {
                        const active = idx === selectedSpecialtyIdx;
                        return (
                          <button
                            key={spec.name}
                            type="button"
                            onClick={() => setSelectedSpecialtyIdx(idx)}
                            className={`text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#D2AC58] text-[#0F3D24] border-[#D2AC58] font-semibold'
                                : 'bg-[#082415]/50 border-[#E6C87E]/30 text-[#F0DC9E] hover:bg-[#134A2C]/70 hover:border-[#F0DC9E]/65'
                            }`}
                          >
                            <div className="text-xs font-semibold">{spec.name}</div>
                          </button>
                        );
                      })}
                    </MotionGrid>
                    <p className="mt-3 text-sm text-[#FAF8F3]/90 bg-[#082415]/60 border border-[#E6C87E]/30 rounded-xl p-4 leading-relaxed">
                      <span className="font-semibold text-[#F0DC9E]">
                        {mpt.specialties[selectedSpecialtyIdx].name}:{' '}
                      </span>
                      {mpt.specialties[selectedSpecialtyIdx].focus}
                    </p>
                  </div>
                )}

                <EmergingSpecialties />

                <div className="pt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry(`${mpt.specialties?.[selectedSpecialtyIdx].name} (2 Years)`)
                    }
                    className="px-6 py-3 rounded-lg bg-[#D2AC58] text-[#0F3D24] text-sm font-semibold hover:bg-[#F0DC9E] transition-colors cursor-pointer"
                  >
                    Enquire for {mpt.specialties?.[selectedSpecialtyIdx].name}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('results')}
                    className="px-5 py-3 rounded-lg border border-[#D2AC58]/40 text-[#F0DC9E] text-sm font-semibold hover:bg-[#D2AC58]/12 transition-colors cursor-pointer"
                  >
                    View University Distinctions
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                {[
                  { src: mpt.image, caption: 'Master of Physiotherapy — Postgraduate Research & Clinical Practice' },
                  { src: mpt.secondaryImage, caption: 'MPT Specializations & Manual Therapy Excellence' },
                ].map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() =>
                      onOpenLightbox(
                        [
                          { src: mpt.image, caption: 'Master of Physiotherapy — Postgraduate Research & Clinical Practice' },
                          { src: mpt.secondaryImage, caption: 'MPT Specializations & Manual Therapy Excellence' },
                        ],
                        i
                      )
                    }
                    className="group relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#D2AC58]/30 bg-[#0F3D24] text-left cursor-pointer"
                  >
                    <SafeImage
                      src={img.src}
                      alt={img.caption}
                      className={`w-full h-full ${i === 1 ? 'object-contain' : 'object-cover object-center'} transition-transform duration-500 group-hover:scale-[1.02]`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D24]/80 via-transparent to-transparent" />
                    <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-[#FAF8F3]">
                      {img.caption}
                    </p>
                  </button>
                ))}
              </div>
            </MotionGrid>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   3. INFRASTRUCTURE PAGE (infrastructure.php)
   ============================================================================ */
export const InfrastructurePage: React.FC<SharedPageProps> = ({
  onNavigate,
  onOpenLightbox,
}) => {
  const [selectedId, setSelectedId] = useState<string>('all');
  const shown =
    selectedId === 'all'
      ? FACILITIES
      : FACILITIES.filter((f) => f.id === selectedId);

  return (
    <div>
      <PageSubHeader
        pageId="infrastructure"
        kicker="Clinical & Academic Infrastructure"
        title="OPD, State-First Labs & Central Library"
        subtitle="Well-equipped Out-Patient Department, Andhra Pradesh’s first Electrotherapy Lab, Exercise Therapy & Gait Lab, Anatomy Museum & Physiology Labs per Dr. NTRUHS norms, and Central Library."
      />

      <ClinicalFacilities />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal delay={70} className="flex flex-wrap gap-2 border-b border-[#0F3D24]/12 pb-5 mb-12">
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              aria-pressed={selectedId === 'all'}
                className={`switch-pill relative isolate rounded-full px-4 py-3 text-xs sm:text-sm font-semibold ${selectedId === 'all' ? 'text-white' : 'bg-[#EFE8D8] text-[#0F3D24]'}`}>
                {selectedId === 'all' && <Pill id="infrastructure" />}
              All Facilities (5)
            </button>
            {FACILITIES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelectedId(f.id)}
                aria-pressed={selectedId === f.id}
                className={`switch-pill relative isolate rounded-full px-4 py-3 text-xs sm:text-sm font-semibold ${selectedId === f.id ? 'text-white' : 'bg-[#EFE8D8] text-[#0F3D24]'}`}>
                {selectedId === f.id && <Pill id="infrastructure" />}
                {f.title}
              </button>
            ))}
          </Reveal>

          <Reveal delay={70} className="space-y-16">
            {shown.map((fac) => (
              <MotionGrid
                key={fac.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-14 border-b border-[#0F3D24]/10 last:border-b-0"
              >
                <div className="lg:col-span-5 space-y-4">
                  <GoldRule className="mb-3" />
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F3D24]">
                    {fac.kicker}
                  </p>
                  <h2 className="font-serif text-3xl font-semibold text-[#0F3D24]">
                    <EditorialTitle text={fac.title} />
                  </h2>
                  <p className="text-sm sm:text-base text-[#36453C]/85 leading-relaxed">
                    {fac.description}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {fac.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-[#36453C]">
                        <Check className="w-4 h-4 text-[#0F3D24] mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <MotionGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {fac.images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => onOpenLightbox(fac.images, idx)}
                      className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#0F3D24]/12 bg-white text-left cursor-pointer"
                    >
                      <SafeImage
                        src={img.src}
                        alt={img.caption}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D24]/85 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                      <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF8F3]/90 text-[#0F3D24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                      <p className="absolute bottom-3 left-3.5 right-3.5 text-xs font-medium text-[#FAF8F3]">
                        {img.caption}
                      </p>
                    </button>
                  ))}
                </MotionGrid>
              </MotionGrid>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   4. ADMISSIONS PAGE (admissions.php)
   ============================================================================ */
export const AdmissionsPage: React.FC<SharedPageProps> = ({
  onNavigate,
  onOpenEnquiry,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      <PageSubHeader
        pageId="admissions"
        kicker="Dr. NTR University of Health Sciences Norms"
        title="Admission Criteria & Eligibility"
        subtitle="SIMS College of Physiotherapy follows the official admission and eligibility criteria prescribed by Dr. NTR University of Health Sciences (Dr. NTRUHS)."
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal delay={70} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl bg-white border border-[#0F3D24]/12 p-7 sm:p-8">
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D24] mb-2">
                  Undergraduate · 10+2 with Bi.PC
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#0F3D24] mb-3">
                  BPT <em className="editorial-accent">Admission Eligibility</em>
                </h2>
                <p className="text-sm sm:text-base text-[#36453C]/85 leading-relaxed">
                  Eligibility for BPT is 10+2 with Bi.PC (Biology, Physics and Chemistry). The program includes 4 years of academic study and 1 year of clinical internship.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-[#0F3D24]/12 p-7 sm:p-8">
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D24] mb-2">
                  Postgraduate · BPT Degree Holders
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#0F3D24] mb-3">
                  MPT <em className="editorial-accent">Admission Eligibility</em>
                </h2>
                <p className="text-sm sm:text-base text-[#36453C]/85 leading-relaxed">
                  Eligibility for the 2-year MPT program is a BPT degree with a minimum of 55%.
                </p>
              </div>
            </div>

            <EligibilityChecker onEnquire={onOpenEnquiry} />
          </Reveal>

          {/* Admissions FAQ */}
          <Reveal delay={70} className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl font-semibold text-[#0F3D24] text-center mb-8">
              Admissions Frequently <em className="editorial-accent">Asked Questions</em>
            </h2>
            <div className="divide-y divide-[#0F3D24]/12 rounded-2xl bg-white border border-[#0F3D24]/12 overflow-hidden">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <motion.div layout="position" transition={{type:"spring",stiffness:340,damping:32}} key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#0F3D24]/[0.03] cursor-pointer"
                    >
                      <span className="font-serif text-xl font-semibold text-[#0F3D24]">
                        {faq.question}
                      </span>
                      <ChevronDown className={`w-5 h-5 text-[#0F3D24] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="answer px-6 pb-5 text-sm text-[#36453C]/85 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   5. RESULTS & NIRF PAGE (results.php + NIRF Disclosures)
   ============================================================================ */
export const ResultsPage: React.FC<SharedPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageSubHeader
        pageId="results"
        kicker="Academic Distinctions & Institutional Disclosures"
        title="University Results & NIRF Records"
        subtitle="Official Dr. NTRUHS University academic distinction records alongside NIRF sanctioned intake, IPR, consultancy, sustainability, and faculty disclosures."
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* University Distinctions Table (results.php) */}
          <Reveal delay={70} className="rounded-2xl bg-white border border-[#0F3D24]/12 overflow-hidden">
            <div className="emerald-panel-mesh px-6 py-5 text-[#FAF8F3] flex items-center justify-between gap-4 border-b border-[#E6C87E]/25">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#F0DC9E]" />
                <h2 className="font-serif text-2xl font-semibold">
                  University <em className="editorial-accent">Academic Distinctions</em>
                </h2>
              </div>
              <span className="text-xs text-[#F0DC9E] tabular-nums">
                {DISTINCTION_RECORDS.length} Official PDF Archives
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#0F3D24]/12 bg-[#FAF8F3] text-xs font-semibold text-[#36453C]">
                    <th className="py-3.5 px-6 w-20">Sl. No.</th>
                    <th className="py-3.5 px-6">Academic Year</th>
                    <th className="py-3.5 px-6">Document Title</th>
                    <th className="py-3.5 px-6 text-right">View / Download</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0F3D24]/10 text-sm">
                  {DISTINCTION_RECORDS.map((rec, i) => (
                    <tr key={rec.year} className="hover:bg-[#FAF8F3]">
                      <td className="py-4 px-6 text-xs text-[#36453C] tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </td>
                      <td className="py-4 px-6 font-semibold text-[#0F3D24] tabular-nums">
                        {rec.year}
                      </td>
                      <td className="py-4 px-6 text-[#36453C]">{rec.title}</td>
                      <td className="py-4 px-6 text-right">
                        <a
                          href={rec.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-xs font-semibold hover:bg-[#165231] border border-[#E6C87E]/25 transition-colors whitespace-nowrap"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          Download PDF
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* NIRF Institutional Disclosures */}
          <Reveal delay={70} className="emerald-panel-mesh rounded-2xl text-[#FAF8F3] p-8 sm:p-10 border border-[#E6C87E]/30 shadow-[0_20px_50px_-14px_rgba(6,28,16,0.38)]">
            <MotionGrid className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0DC9E]">
                  National Institutional Ranking Framework (NIRF)
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F3]">
                  Sanctioned Intake, Research, Sustainability & <em className="editorial-accent">Faculty Disclosures</em>
                </h2>
                <MotionList className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {NIRF_DISCLOSURES.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#FAF8F3]/85">
                      <Check className="w-4 h-4 text-[#D2AC58] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </MotionList>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <a
                  href={NIRF_DISCLOSURES.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 px-6 py-4 rounded-xl bg-[#D2AC58] text-[#0F3D24] text-sm font-semibold hover:bg-[#F0DC9E] transition-colors"
                >
                  <span>Open Official NIRF Disclosure (Drive)</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={NIRF_DISCLOSURES.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 px-6 py-4 rounded-xl bg-[#082415]/80 border border-[#E6C87E]/40 text-[#F0DC9E] text-sm font-semibold hover:bg-[#134A2C] hover:border-[#F0DC9E]/70 transition-colors"
                >
                  <span>View Institutional NIRF Report PDF</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </MotionGrid>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   6. MOUs & PARTNERSHIPS PAGE (mous.php)
   ============================================================================ */
export const MousPage: React.FC<SharedPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageSubHeader
        pageId="mous"
        kicker="ISO 9001:2008 Quality Standards & Strategic Alliances"
        title="MoU’s & Collaborations"
        subtitle="We believe in constructive partnerships and collaborations to provide the best possible exposure and diverse learning experience for our students."
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal delay={70} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOUS.map((mou, idx) => (
              <Reveal key={mou.partner} delay={idx * 60}>
                <TiltCard className="mou-lift h-full rounded-2xl bg-white border border-[#0F3D24]/12 p-7 flex flex-col justify-between">
                  <div>
                    <GoldRule className="mb-3" />
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0F3D24] mb-2">
                      {mou.type}
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-[#0F3D24] mb-3">
                      {mou.partner}
                    </h2>
                    <p className="text-sm text-[#36453C]/80 leading-relaxed">
                      {mou.description}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </Reveal>

          <Reveal delay={70} className="rounded-2xl bg-[#FAF8F3] border border-[#0F3D24]/12 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-xl bg-white p-1 border border-[#D2AC58]/50 shrink-0">
                <SafeImage src={SIMS_CREST_LOGO} alt="SIMS Crest" className="w-full h-full object-contain" />
              </span>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0F3D24]">
                  Explore MoU Signing Ceremonies & CPD Workshops
                </h3>
                <p className="text-sm text-[#36453C] mt-1">
                  View event photographs from IIT Bombay, Lifespark Technologies, ANU Sports MoU, and NOI Australia CPD workshops.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="px-5 py-2.5 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-xs font-semibold cursor-pointer"
              >
                Research & CPD
              </button>
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="px-5 py-2.5 rounded-lg border border-[#0F3D24]/25 text-[#0F3D24] text-xs font-semibold cursor-pointer"
              >
                View Event Photos
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
