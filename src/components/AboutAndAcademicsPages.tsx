import React, { useState } from 'react';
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
  FOUNDER_DATA,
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
        onNavigate={onNavigate}
      />

      {/* Interactive Narrative + All Four Pillars */}
      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Interactive Focus View */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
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
                className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#0F3D24]/15 bg-[#0D3520] text-left cursor-pointer"
              >
                <SafeImage
                  src={currentTab.image}
                  alt={currentTab.heading}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D3520]/80 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF8F3]/90 text-[#0F3D24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs font-semibold text-[#E8D49E]">{currentTab.index} · {currentTab.title}</p>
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
                      className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0F3D24] text-[#FAF8F3]'
                          : 'bg-[#F1EDE3] text-[#14251C]/80 hover:bg-[#E5DFCF]'
                      }`}
                    >
                      {tab.index}. {tab.title}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                  {currentTab.heading}
                </h2>
                {currentTab.paragraphs.map((p) => (
                  <p key={p.slice(0, 28)} className="text-base text-[#14251C]/85 leading-relaxed max-w-prose">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Complete 4-Chapter Editorial Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-[#0F3D24]/12">
            {ABOUT_TABS.map((tab) => (
              <div
                key={tab.id}
                className="rounded-2xl bg-white border border-[#0F3D24]/12 p-7 space-y-3"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7A2F]">
                  {tab.index} · {tab.title}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F3D24]">
                  {tab.heading}
                </h3>
                {tab.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="text-sm text-[#14251C]/80 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Quality Policy & Objectives */}
          <div className="rounded-2xl bg-[#0F3D24] text-[#FAF8F3] p-8 sm:p-10 border border-[#C9A452]/30">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D49E]">
                  {QUALITY_POLICY.isoNote}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F3]">
                  {QUALITY_POLICY.title}
                </h2>
                <p className="text-sm text-[#FAF8F3]/80 leading-relaxed">
                  SIMS College of Physiotherapy integrates statutory compliance, evidence-based clinical teaching, and community service into every academic year.
                </p>
              </div>
              <ul className="lg:col-span-7 space-y-3">
                {QUALITY_POLICY.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-sm text-[#FAF8F3]/90 leading-relaxed">
                    <Check className="w-4 h-4 text-[#C9A452] mt-1 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Message */}
      <section className="py-16 sm:py-24 bg-[#261A12] text-[#FAF8F3] border-y border-[#C9A452]/25">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="w-56 aspect-[3/4] rounded-2xl overflow-hidden border border-[#C9A452]/40 bg-[#120B07]">
              <SafeImage
                src={FOUNDER_DATA.portrait}
                alt={FOUNDER_DATA.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#E8D49E] mt-4">
              {FOUNDER_DATA.name}
            </h3>
            <p className="text-xs text-[#FAF8F3]/75 mt-1">{FOUNDER_DATA.role}</p>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D49E]">
              Founder’s Message & Guiding Legacy
            </p>
            <blockquote className="py-4 border-y border-[#C9A452]/25">
              <p className="font-serif text-2xl sm:text-3xl italic text-[#FAF8F3] leading-snug">
                “{FOUNDER_DATA.quote}”
              </p>
            </blockquote>
            {FOUNDER_DATA.story.map((p) => (
              <p key={p.slice(0, 24)} className="text-base text-[#FAF8F3]/85 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership, Approvals & Sister Institutions */}
      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24] mb-8">
              Academic & Institutional Leadership
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LEADERSHIP_TEAM.map((l) => (
                <div key={l.name} className="p-6 rounded-2xl bg-white border border-[#0F3D24]/12">
                  <p className="text-xs font-semibold text-[#9A7A2F]">{l.role}</p>
                  <h3 className="font-serif text-2xl font-semibold text-[#0F3D24] mt-1">{l.name}</h3>
                  <p className="text-sm text-[#14251C]/80 mt-2.5 leading-relaxed">{l.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24] mb-6">
              Statutory Approvals & Affiliations
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {APPROVALS.map((ap) => (
                <div key={ap.shortName} className="p-4 rounded-xl bg-white border border-[#0F3D24]/12 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg bg-[#FAF8F3] p-1 border border-[#0F3D24]/10 shrink-0">
                    <SafeImage src={ap.logo} alt={ap.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#0F3D24]">{ap.shortName}</p>
                    <p className="text-[11px] text-[#43564B] truncate">{ap.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24] mb-6">
              SIMS Group of Institutions (Est. 1978)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SISTER_INSTITUTIONS.map((inst, idx) => (
                <a
                  key={inst.name}
                  href={inst.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 rounded-xl bg-white border border-[#0F3D24]/12 hover:border-[#C9A452] transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#9A7A2F] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#0F3D24]/45 group-hover:text-[#0F3D24]" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#0F3D24] mt-2">{inst.name}</h3>
                  <p className="text-xs text-[#43564B] mt-1">{inst.focus}</p>
                </a>
              ))}
            </div>
          </div>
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
  const bpt = PROGRAMS[0];
  const mpt = PROGRAMS[1];

  return (
    <div>
      <PageSubHeader
        pageId="programs"
        kicker="Dr. YSR University of Health Sciences Affiliated"
        title="Physiotherapy Degree Programs"
        subtitle="Undergraduate (BPT) with 2nd-year clinical training and Andhra Pradesh’s pioneer Postgraduate (MPT) program across four clinical specialties."
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* BPT Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7A2F]">
                {bpt.code} · {bpt.duration}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                {bpt.title}
              </h2>
              <p className="text-base text-[#14251C]/85 leading-relaxed">{bpt.summary}</p>
              <p className="text-sm font-medium text-[#0F3D24]">{bpt.tagLine}</p>

              <ul className="space-y-2.5 pt-2">
                {bpt.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-[#14251C]/85">
                    <Check className="w-4 h-4 text-[#0F3D24] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('BPT — Bachelor of Physiotherapy (4½ Years)')}
                  className="px-6 py-3 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-sm font-semibold hover:bg-[#0D3520] transition-colors cursor-pointer"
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

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#0F3D24]/15 bg-[#0D3520] cursor-pointer text-left"
                >
                  <SafeImage
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D3520]/80 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-3 right-3 text-xs font-medium text-[#FAF8F3]">
                    {img.caption}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* MPT Section */}
          <div className="rounded-2xl bg-[#0F3D24] text-[#FAF8F3] p-8 sm:p-12 border border-[#C9A452]/30">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D49E]">
                  {mpt.code} · {mpt.duration}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F3]">
                  {mpt.title}
                </h2>
                <p className="text-base text-[#FAF8F3]/85 leading-relaxed">{mpt.summary}</p>
                <p className="text-sm font-medium text-[#E8D49E]">{mpt.tagLine}</p>

                <ul className="space-y-2.5">
                  {mpt.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#FAF8F3]/90">
                      <Check className="w-4 h-4 text-[#C9A452] mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {mpt.specialties && (
                  <div className="pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E8D49E] mb-3">
                      Offered MPT Specializations (4 Tracks)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {mpt.specialties.map((spec, idx) => {
                        const active = idx === selectedSpecialtyIdx;
                        return (
                          <button
                            key={spec.name}
                            type="button"
                            onClick={() => setSelectedSpecialtyIdx(idx)}
                            className={`text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#C9A452] text-[#0F3D24] border-[#C9A452] font-semibold'
                                : 'bg-[#082415] border-[#C9A452]/25 text-[#E8D49E] hover:border-[#C9A452]/60'
                            }`}
                          >
                            <div className="text-xs font-semibold">{spec.name}</div>
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-3 text-sm text-[#FAF8F3]/85 bg-[#082415] border border-[#C9A452]/25 rounded-xl p-4 leading-relaxed">
                      <span className="font-semibold text-[#E8D49E]">
                        {mpt.specialties[selectedSpecialtyIdx].name}:{' '}
                      </span>
                      {mpt.specialties[selectedSpecialtyIdx].focus}
                    </p>
                  </div>
                )}

                <div className="pt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry(`${mpt.specialties?.[selectedSpecialtyIdx].name} (2 Years)`)
                    }
                    className="px-6 py-3 rounded-lg bg-[#C9A452] text-[#0F3D24] text-sm font-semibold hover:bg-[#E8D49E] transition-colors cursor-pointer"
                  >
                    Enquire for {mpt.specialties?.[selectedSpecialtyIdx].name}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('results')}
                    className="px-5 py-3 rounded-lg border border-[#C9A452]/40 text-[#E8D49E] text-sm font-semibold hover:bg-[#C9A452]/12 transition-colors cursor-pointer"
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
                    className="group relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#C9A452]/30 bg-[#082415] text-left cursor-pointer"
                  >
                    <SafeImage
                      src={img.src}
                      alt={img.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081F12]/80 via-transparent to-transparent" />
                    <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-[#FAF8F3]">
                      {img.caption}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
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
        subtitle="Well-equipped Out-Patient Department, Andhra Pradesh’s first Electrotherapy Lab, Exercise Therapy & Gait Lab, Anatomy Museum & Physiology Labs per Dr. YSRUHS norms, and Central Library."
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 border-b border-[#0F3D24]/12 pb-5 mb-12">
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                selectedId === 'all'
                  ? 'bg-[#0F3D24] text-[#FAF8F3]'
                  : 'bg-[#F1EDE3] text-[#14251C]/80 hover:bg-[#E5DFCF]'
              }`}
            >
              All Facilities (5)
            </button>
            {FACILITIES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelectedId(f.id)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  selectedId === f.id
                    ? 'bg-[#0F3D24] text-[#FAF8F3]'
                    : 'bg-[#F1EDE3] text-[#14251C]/80 hover:bg-[#E5DFCF]'
                }`}
              >
                {f.title}
              </button>
            ))}
          </div>

          <div className="space-y-16">
            {shown.map((fac) => (
              <div
                key={fac.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-14 border-b border-[#0F3D24]/10 last:border-b-0"
              >
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7A2F]">
                    {fac.kicker}
                  </p>
                  <h2 className="font-serif text-3xl font-semibold text-[#0F3D24]">
                    {fac.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#14251C]/85 leading-relaxed">
                    {fac.description}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {fac.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-[#14251C]">
                        <Check className="w-4 h-4 text-[#0F3D24] mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D3520]/85 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                      <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF8F3]/90 text-[#0F3D24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                      <p className="absolute bottom-3 left-3.5 right-3.5 text-xs font-medium text-[#FAF8F3]">
                        {img.caption}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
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
  const [eligProgram, setEligProgram] = useState<'bpt' | 'mpt'>('bpt');
  const [eligCategory, setEligCategory] = useState<'general' | 'reserved'>('general');
  const [eligMarks, setEligMarks] = useState(65);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const requiredPercent =
    eligProgram === 'bpt'
      ? eligCategory === 'general'
        ? 50
        : 40
      : eligCategory === 'general'
      ? 55
      : 50;
  const isEligible = eligMarks >= requiredPercent;

  return (
    <div>
      <PageSubHeader
        pageId="admissions"
        kicker="Dr. YSR University of Health Sciences Norms"
        title="Admission Criteria & Eligibility"
        subtitle="SIMS College of Physiotherapy follows the official admission and eligibility criteria prescribed by Dr. YSR University of Health Sciences (Dr. YSRUHS)."
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl bg-white border border-[#0F3D24]/12 p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7A2F] mb-2">
                  Undergraduate · 10+2 / Vocational PT
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#0F3D24] mb-3">
                  BPT Admission Eligibility
                </h2>
                <p className="text-sm sm:text-base text-[#14251C]/85 leading-relaxed">
                  Candidates of all categories for admission into the Bachelor of Physiotherapy course should have passed the qualifying examination after 10+2 years of study with English, Physics, Chemistry, and Biology (Botany & Zoology), or Vocational Physiotherapy at the 10+2 level. Applicants must pass individually in Physics, Chemistry, Biology, and English and obtain at least <strong className="text-[#0F3D24]">50% aggregate marks</strong> in Physics, Chemistry, and Biology (<strong className="text-[#0F3D24]">40% minimum marks</strong> for SC/ST/OBC categories).
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-[#0F3D24]/12 p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7A2F] mb-2">
                  Postgraduate · BPT Degree Holders
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#0F3D24] mb-3">
                  MPT Admission Eligibility
                </h2>
                <p className="text-sm sm:text-base text-[#14251C]/85 leading-relaxed">
                  Candidates must have passed a recognized BPT degree from any recognized university with a minimum of <strong className="text-[#0F3D24]">55% aggregate marks</strong> (with <strong className="text-[#0F3D24]">5% relaxation</strong> for SC/ST candidates). Candidates should not have completed <strong className="text-[#0F3D24]">45 years of age</strong> as on 31st December of the year of admission (maximum age limit of <strong className="text-[#0F3D24]">48 years</strong> for SC and ST categories).
                </p>
              </div>
            </div>

            {/* Interactive Quick Eligibility Checker */}
            <div className="lg:col-span-5 rounded-2xl bg-[#0F3D24] text-[#FAF8F3] p-7 sm:p-8 border border-[#C9A452]/35 shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D49E]">
                Interactive Quick Check
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#FAF8F3] mt-1">
                Verify Your Eligibility
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <span className="block text-xs font-semibold text-[#E8D49E] mb-2">Target Program</span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['bpt', 'mpt'] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setEligProgram(p)}
                        className={`py-2.5 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                          eligProgram === p
                            ? 'bg-[#C9A452] text-[#0F3D24]'
                            : 'bg-[#082415] text-[#FAF8F3] hover:bg-[#0D3520]'
                        }`}
                      >
                        {p === 'bpt' ? 'BPT (10+2 PCB)' : 'MPT (BPT Grad)'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#E8D49E] mb-2">Category</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setEligCategory('general')}
                      className={`py-2.5 px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                        eligCategory === 'general'
                          ? 'bg-[#C9A452] text-[#0F3D24]'
                          : 'bg-[#082415] text-[#FAF8F3]'
                      }`}
                    >
                      General / OC
                    </button>
                    <button
                      type="button"
                      onClick={() => setEligCategory('reserved')}
                      className={`py-2.5 px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                        eligCategory === 'reserved'
                          ? 'bg-[#C9A452] text-[#0F3D24]'
                          : 'bg-[#082415] text-[#FAF8F3]'
                      }`}
                    >
                      {eligProgram === 'bpt' ? 'SC / ST / OBC' : 'SC / ST'}
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <label htmlFor="adm-page-slider">
                      {eligProgram === 'bpt' ? '10+2 PCB Aggregate %' : 'BPT Aggregate %'}
                    </label>
                    <span className="text-[#E8D49E] tabular-nums">{eligMarks}%</span>
                  </div>
                  <input
                    id="adm-page-slider"
                    type="range"
                    min={30}
                    max={100}
                    value={eligMarks}
                    onChange={(e) => setEligMarks(Number(e.target.value))}
                    className="w-full accent-[#C9A452] cursor-pointer"
                  />
                </div>

                <div
                  className={`p-4 rounded-xl border text-sm ${
                    isEligible
                      ? 'bg-[#082415] border-[#C9A452]/50 text-[#E8D49E]'
                      : 'bg-amber-950/60 border-amber-400/40 text-amber-200'
                  }`}
                >
                  <p className="font-semibold">
                    {isEligible
                      ? `Eligible for ${eligProgram.toUpperCase()} Admission`
                      : `Minimum ${requiredPercent}% Required`}
                  </p>
                  <p className="text-xs mt-1 opacity-85 tabular-nums">
                    Dr. YSRUHS threshold: {requiredPercent}% aggregate.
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
                  className="w-full py-3 px-5 rounded-lg bg-[#C9A452] text-[#0F3D24] text-sm font-semibold hover:bg-[#E8D49E] transition-colors cursor-pointer"
                >
                  Submit Admissions Enquiry
                </button>
              </div>
            </div>
          </div>

          {/* Admissions FAQ */}
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl font-semibold text-[#0F3D24] text-center mb-8">
              Admissions Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[#0F3D24]/12 rounded-2xl bg-white border border-[#0F3D24]/12 overflow-hidden">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#0F3D24]/[0.03] cursor-pointer"
                    >
                      <span className="font-serif text-xl font-semibold text-[#0F3D24]">
                        {faq.question}
                      </span>
                      <ChevronDown className={`w-5 h-5 text-[#0F3D24] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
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
        subtitle="Official Dr. YSRUHS University academic distinction records alongside NIRF sanctioned intake, IPR, consultancy, sustainability, and faculty disclosures."
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* University Distinctions Table (results.php) */}
          <div className="rounded-2xl bg-white border border-[#0F3D24]/12 overflow-hidden">
            <div className="px-6 py-5 bg-[#0F3D24] text-[#FAF8F3] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#E8D49E]" />
                <h2 className="font-serif text-2xl font-semibold">
                  University Academic Distinctions
                </h2>
              </div>
              <span className="text-xs text-[#E8D49E] tabular-nums">
                {DISTINCTION_RECORDS.length} Official PDF Archives
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#0F3D24]/12 bg-[#F6F3EC] text-xs font-semibold text-[#43564B]">
                    <th className="py-3.5 px-6 w-20">Sl. No.</th>
                    <th className="py-3.5 px-6">Academic Year</th>
                    <th className="py-3.5 px-6">Document Title</th>
                    <th className="py-3.5 px-6 text-right">View / Download</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0F3D24]/10 text-sm">
                  {DISTINCTION_RECORDS.map((rec, i) => (
                    <tr key={rec.year} className="hover:bg-[#FAF8F3]">
                      <td className="py-4 px-6 text-xs text-[#43564B] tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </td>
                      <td className="py-4 px-6 font-semibold text-[#0F3D24] tabular-nums">
                        {rec.year}
                      </td>
                      <td className="py-4 px-6 text-[#14251C]">{rec.title}</td>
                      <td className="py-4 px-6 text-right">
                        <a
                          href={rec.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-xs font-semibold hover:bg-[#0D3520] transition-colors whitespace-nowrap"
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
          </div>

          {/* NIRF Institutional Disclosures */}
          <div className="rounded-2xl bg-[#0D3520] text-[#FAF8F3] p-8 sm:p-10 border border-[#C9A452]/30">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D49E]">
                  National Institutional Ranking Framework (NIRF)
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F3]">
                  Sanctioned Intake, Research, Sustainability & Faculty Disclosures
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {NIRF_DISCLOSURES.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#FAF8F3]/85">
                      <Check className="w-4 h-4 text-[#C9A452] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <a
                  href={NIRF_DISCLOSURES.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 px-6 py-4 rounded-xl bg-[#C9A452] text-[#0F3D24] text-sm font-semibold hover:bg-[#E8D49E] transition-colors"
                >
                  <span>Open Official NIRF Disclosure (Drive)</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={NIRF_DISCLOSURES.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 px-6 py-4 rounded-xl bg-[#082415] border border-[#C9A452]/35 text-[#E8D49E] text-sm font-semibold hover:bg-[#0F3D24] transition-colors"
                >
                  <span>View Institutional NIRF Report PDF</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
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
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOUS.map((mou, idx) => (
              <Reveal key={mou.partner} delay={idx * 60}>
                <TiltCard className="h-full rounded-2xl bg-white border border-[#0F3D24]/12 p-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7A2F] mb-2">
                      {mou.type}
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-[#0F3D24] mb-3">
                      {mou.partner}
                    </h2>
                    <p className="text-sm text-[#14251C]/80 leading-relaxed">
                      {mou.description}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <div className="rounded-2xl bg-[#F3EFE6] border border-[#0F3D24]/12 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-xl bg-white p-1 border border-[#C9A452]/50 shrink-0">
                <SafeImage src={SIMS_CREST_LOGO} alt="SIMS Crest" className="w-full h-full object-contain" />
              </span>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0F3D24]">
                  Explore MoU Signing Ceremonies & CPD Workshops
                </h3>
                <p className="text-sm text-[#43564B] mt-1">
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
          </div>
        </div>
      </section>
    </div>
  );
};
