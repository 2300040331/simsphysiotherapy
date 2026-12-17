import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, ExternalLink, Maximize2 } from 'lucide-react';
import {
  CPD_WORKSHOPS,
  DISTINCTION_RECORDS,
  FACILITIES,
  GLOBAL_DESTINATIONS,
  MOUS,
  NIRF_DISCLOSURES,
  PLACEMENT_PARTNERS,
  PageId,
  PROGRAMS,
  QUICK_EXPLORE_CARDS,
} from '../data/simsData';
import { LightboxImage, Reveal, SafeImage, TiltCard } from './MotionPrimitives';

interface ProgramsAndLabsProps {
  onNavigate: (page: PageId) => void;
  onOpenEnquiry: (programLabel?: string) => void;
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

export const ProgramsAndLabs: React.FC<ProgramsAndLabsProps> = ({
  onNavigate,
  onOpenEnquiry,
  onOpenLightbox,
}) => {
  const [selectedProgramId, setSelectedProgramId] = useState<'bpt' | 'mpt'>('bpt');
  const [selectedSpecialtyIdx, setSelectedSpecialtyIdx] = useState(0);
  const [showDistinctions, setShowDistinctions] = useState(false);
  const [activeFacilityId, setActiveFacilityId] = useState(FACILITIES[0].id);

  const activeProgram = PROGRAMS.find((p) => p.id === selectedProgramId) || PROGRAMS[0];
  const activeFacility = FACILITIES.find((f) => f.id === activeFacilityId) || FACILITIES[0];

  return (
    <>
      {/* SECTION 4: ACADEMIC PROGRAMS (BPT & MPT) */}
      <section
        id="programs"
        className="py-20 sm:py-28 bg-gradient-to-b from-[#0F3D24] via-[#0D3520] to-[#261A12] text-[#FAF8F3] relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C9A452 0%, transparent 70%)' }}
        />

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#C9A452]/25 pb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D49E] mb-3">
                  Academic Curriculum · Dr. YSRUHS Affiliated
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FAF8F3] leading-tight">
                  Our Physiotherapy Programs
                </h2>
              </div>

              {/* Interactive Program Switcher */}
              <div
                role="tablist"
                aria-label="Select physiotherapy degree program"
                className="inline-flex p-1 rounded-xl bg-[#082415] border border-[#C9A452]/25 self-start"
              >
                {PROGRAMS.map((prog) => {
                  const active = prog.id === selectedProgramId;
                  return (
                    <button
                      key={prog.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setSelectedProgramId(prog.id)}
                      className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#C9A452] text-[#0F3D24] shadow-sm'
                          : 'text-[#E8D49E] hover:text-[#FAF8F3]'
                      }`}
                    >
                      {prog.id === 'bpt' ? 'BPT (Undergraduate)' : 'MPT (Postgraduate)'}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Active Program Showcase */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-wide text-[#E8D49E]">
                  <span>{activeProgram.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProgram.duration}</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F3] leading-snug">
                  {activeProgram.title}
                </h3>

                <p className="text-base text-[#FAF8F3]/85 leading-relaxed">
                  {activeProgram.summary}
                </p>

                <p className="text-sm font-medium text-[#E8D49E]">
                  {activeProgram.tagLine}
                </p>

                <ul className="space-y-3 pt-2">
                  {activeProgram.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#FAF8F3]/90">
                      <Check className="w-4 h-4 text-[#C9A452] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {activeProgram.specialties && (
                  <div className="pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E8D49E] mb-3">
                      Select Postgraduate Specialization
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeProgram.specialties.map((spec, idx) => {
                        const isSelected = idx === selectedSpecialtyIdx;
                        return (
                          <button
                            key={spec.name}
                            type="button"
                            onClick={() => setSelectedSpecialtyIdx(idx)}
                            className={`text-left px-4 py-3 rounded-xl border transition-all duration-150 cursor-pointer ${
                              isSelected
                                ? 'bg-[#C9A452]/18 border-[#C9A452] text-[#FAF8F3]'
                                : 'bg-[#082415]/60 border-[#C9A452]/20 text-[#E8D49E]/85 hover:border-[#C9A452]/50'
                            }`}
                          >
                            <div className="text-xs font-semibold">{spec.name}</div>
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-3 text-xs sm:text-sm text-[#FAF8F3]/80 leading-relaxed bg-[#082415]/70 border border-[#C9A452]/20 rounded-xl p-4">
                      <span className="font-semibold text-[#E8D49E]">
                        {activeProgram.specialties[selectedSpecialtyIdx].name}:{' '}
                      </span>
                      {activeProgram.specialties[selectedSpecialtyIdx].focus}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry(
                      activeProgram.id === 'mpt'
                        ? `${activeProgram.specialties?.[selectedSpecialtyIdx].name} (2 Years)`
                        : 'BPT — Bachelor of Physiotherapy (4½ Years)'
                    )
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C9A452] text-[#0F3D24] text-sm font-semibold hover:bg-[#E8D49E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Enquire for {activeProgram.id.toUpperCase()}
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('programs')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#C9A452]/40 text-[#E8D49E] text-sm font-medium hover:bg-[#C9A452]/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Full Program Details
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setShowDistinctions((v) => !v)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#C9A452]/40 text-[#E8D49E] text-sm font-medium hover:bg-[#C9A452]/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  University Results & Distinctions
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      showDistinctions ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-6">
              <div className="h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#C9A452]/30 bg-[#082415] relative group">
                <SafeImage
                  src={activeProgram.image}
                  alt={activeProgram.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071D11]/95 via-[#071D11]/55 to-transparent p-6">
                  <p className="text-xs font-medium tracking-wider uppercase text-[#E8D49E]">
                    {activeProgram.code}
                  </p>
                  <p className="font-serif text-2xl font-semibold text-[#FAF8F3] mt-1">
                    {activeProgram.title}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Expandable Academic Distinctions & NIRF Panel */}
          {showDistinctions && (
            <div className="mt-8 rounded-2xl bg-[#082415]/90 border border-[#C9A452]/30 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h4 className="font-serif text-2xl font-semibold text-[#FAF8F3]">
                    University Distinctions & NIRF Disclosures
                  </h4>
                  <p className="text-xs sm:text-sm text-[#E8D49E]/85 mt-1">
                    Official academic distinction records and sanctioned intake / IPR disclosures.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={NIRF_DISCLOSURES.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C9A452]/15 border border-[#C9A452]/40 text-xs font-semibold text-[#E8D49E] hover:bg-[#C9A452] hover:text-[#0F3D24] transition-colors whitespace-nowrap"
                  >
                    View NIRF Disclosure
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('results')}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C9A452] text-xs font-semibold text-[#0F3D24] hover:bg-[#E8D49E] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    All Results & NIRF Page
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {DISTINCTION_RECORDS.map((rec) => (
                  <a
                    key={rec.year}
                    href={rec.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 rounded-xl bg-[#0D3520] border border-[#C9A452]/20 hover:border-[#C9A452] transition-colors flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#E8D49E] tabular-nums">{rec.year}</p>
                      <p className="text-sm font-medium text-[#FAF8F3] mt-0.5">{rec.title}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#C9A452] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: CLINICAL FACILITIES & INTERACTIVE GALLERY */}
      <section id="facilities" className="py-20 sm:py-28 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F3D24]/70 mb-3">
                  Clinical & Academic Infrastructure
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F3D24] leading-tight">
                  State-First Rehabilitation Labs & Learning Spaces
                </h2>
                <p className="mt-4 text-base text-[#14251C]/80 leading-relaxed">
                  From Andhra Pradesh’s first Electrotherapy Lab with portable Pheezee EMG and D-Trac segmental traction to our body-weight support gait trainer, OPD clinic, Anatomy Museum, and Central Library.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('infrastructure')}
                className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-xs font-semibold hover:bg-[#0D3520] transition-colors cursor-pointer whitespace-nowrap"
              >
                Full Infrastructure Page
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          {/* Curious to know more? Quick Explore Cards synced from Home */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {QUICK_EXPLORE_CARDS.map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => onNavigate(card.page)}
                className="group p-4 rounded-xl bg-white border border-[#0F3D24]/12 hover:border-[#C9A452] text-left transition-all cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  {card.iconSrc ? (
                    <span className="w-8 h-8 rounded-lg bg-[#FAF8F3] p-1 border border-[#0F3D24]/10 flex items-center justify-center">
                      <SafeImage src={card.iconSrc} alt={card.title} className="w-full h-full object-contain" />
                    </span>
                  ) : (
                    <span className="w-8 h-8 rounded-lg bg-[#0F3D24] text-[#E8D49E] text-[10px] font-bold flex items-center justify-center">
                      NIRF
                    </span>
                  )}
                  <ArrowUpRight className="w-4 h-4 text-[#0F3D24]/40 group-hover:text-[#0F3D24] transition-colors" />
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-[#0F3D24] leading-tight">{card.title}</p>
                  <p className="text-[11px] text-[#43564B] mt-0.5">{card.subtitle}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Facility Filter Tabs */}
          <div className="mt-10 flex flex-wrap gap-2 border-b border-[#0F3D24]/12 pb-4">
            {FACILITIES.map((fac) => {
              const active = fac.id === activeFacilityId;
              return (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => setActiveFacilityId(fac.id)}
                  className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0F3D24] text-[#FAF8F3] shadow-xs'
                      : 'bg-[#F1EDE3] text-[#14251C]/80 hover:bg-[#E7E0D0] hover:text-[#0F3D24]'
                  }`}
                >
                  {fac.title}
                </button>
              );
            })}
          </div>

          {/* Active Facility Content + Gallery */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal key={activeFacility.id} className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A452]">
                {activeFacility.kicker}
              </p>
              <h3 className="font-serif text-3xl font-semibold text-[#0F3D24]">
                {activeFacility.title}
              </h3>
              <p className="text-sm sm:text-base text-[#14251C]/80 leading-relaxed">
                {activeFacility.description}
              </p>
              <ul className="space-y-2.5 pt-2 border-t border-[#0F3D24]/10">
                {activeFacility.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-[#14251C]">
                    <Check className="w-4 h-4 text-[#0F3D24] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeFacility.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => onOpenLightbox(activeFacility.images, idx)}
                  className={`group relative rounded-2xl overflow-hidden border border-[#0F3D24]/12 bg-white text-left cursor-pointer ${
                    idx === 0 && activeFacility.images.length % 2 === 1 ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D3520]/85 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF8F3]/90 text-[#0F3D24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <p className="absolute bottom-3.5 left-4 right-4 text-xs sm:text-sm font-medium text-[#FAF8F3] leading-snug">
                    {img.caption}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: MOUS, RESEARCH, CPD WORKSHOPS & GLOBAL PLACEMENTS */}
      <section className="py-20 sm:py-28 bg-[#F3EFE6] border-y border-[#0F3D24]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* MoUs & Industry Collaborations */}
          <div>
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F3D24]/70 mb-2">
                    Partnerships & ISO 9001:2008 Quality Standards
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                    Global & National MoUs
                  </h2>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <p className="text-sm text-[#43564B] max-w-md">
                    Constructive clinical and innovation partnerships giving students international exposure, entrepreneurship support, and specialty externships.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('mous')}
                    className="self-start inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#0F3D24]/25 text-xs font-semibold text-[#0F3D24] hover:bg-[#0F3D24] hover:text-[#FAF8F3] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    All MoUs
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {MOUS.slice(0, 6).map((mou, idx) => (
                <Reveal key={mou.partner} delay={idx * 70}>
                  <TiltCard
                    className={`h-full rounded-2xl border p-6 flex flex-col justify-between transition-colors ${
                      idx % 2 === 0
                        ? 'bg-gradient-to-br from-[#261A12] to-[#1A110B] border-[#C9A452]/40 text-[#FAF8F3]'
                        : 'bg-[#FAF8F3] border-[#0F3D24]/12 text-[#14251C]'
                    }`}
                  >
                    <div>
                      <p className={`text-xs font-medium mb-2 ${idx % 2 === 0 ? 'text-[#E8D49E]' : 'text-[#9A7A2F]'}`}>
                        {mou.type}
                      </p>
                      <h3 className={`font-serif text-2xl font-semibold mb-3 ${idx % 2 === 0 ? 'text-[#FAF8F3]' : 'text-[#0F3D24]'}`}>
                        {mou.partner}
                      </h3>
                      <p className={`text-sm leading-relaxed ${idx % 2 === 0 ? 'text-[#FAF8F3]/80' : 'text-[#14251C]/80'}`}>
                        {mou.description}
                      </p>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Research & CPD Workshops Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F3D24]/70">
                Continuous Professional Development
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24] leading-tight">
                Research, Workshops & 150-Seat Conference Hall
              </h3>
              <p className="text-sm sm:text-base text-[#14251C]/80 leading-relaxed">
                Faculty and students actively publish diversified research across Diabetes Mellitus, Hypertension, Cancer, Women’s Health, Obesity, Manual Therapy, Sports Injuries, Hand Rehabilitation, Stroke, and Pulmonary Rehabilitation.
              </p>
              <div className="p-5 rounded-2xl bg-[#0F3D24] text-[#FAF8F3] space-y-3">
                <p className="text-xs uppercase tracking-[0.16em] text-[#E8D49E] font-semibold">
                  Career Development Centre Outcomes
                </p>
                <p className="text-sm leading-relaxed text-[#FAF8F3]/90">
                  Over the past 5 years, <span className="font-semibold text-[#E8D49E] tabular-nums">~150 graduates</span> secured clinical placements across premier Indian hospitals and <span className="font-semibold text-[#E8D49E] tabular-nums">~100 graduates</span> gained admission to Masters programs abroad.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('research')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8D49E] hover:underline cursor-pointer"
                >
                  Explore Full Research & CPD Page
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-7">
              <div className="rounded-2xl bg-[#FAF8F3] border border-[#0F3D24]/12 overflow-hidden">
                <div className="px-6 py-4 bg-[#0F3D24] text-[#FAF8F3] flex items-center justify-between">
                  <span className="font-serif text-xl font-semibold">
                    Recent CME & Hands-On Workshops
                  </span>
                  <span className="text-xs text-[#E8D49E] tabular-nums">
                    {CPD_WORKSHOPS.length} Recorded Sessions
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#0F3D24]/12 text-xs font-semibold text-[#43564B] bg-[#F6F3EC]">
                        <th className="py-3 px-4 w-12">#</th>
                        <th className="py-3 px-4">Workshop / CME</th>
                        <th className="py-3 px-4">Resource Person</th>
                        <th className="py-3 px-4 whitespace-nowrap">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0F3D24]/8 text-sm">
                      {CPD_WORKSHOPS.map((w) => (
                        <tr key={w.sl} className="hover:bg-[#0F3D24]/[0.03] transition-colors">
                          <td className="py-3 px-4 text-xs text-[#43564B] tabular-nums">
                            {String(w.sl).padStart(2, '0')}
                          </td>
                          <td className="py-3 px-4 font-medium text-[#14251C]">{w.name}</td>
                          <td className="py-3 px-4 text-[#43564B]">{w.resourcePerson}</td>
                          <td className="py-3 px-4 text-xs text-[#0F3D24] font-medium whitespace-nowrap tabular-nums">
                            {w.date}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Global Placements Strip */}
          <div className="rounded-2xl bg-[#0D3520] text-[#FAF8F3] p-6 sm:p-10 border border-[#C9A452]/25">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D49E] mb-2">
                  Placements & Global Alumni Footprint
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF8F3]">
                  Recruited by Premier Hospitals in India & Worldwide
                </h3>
                <p className="mt-3 text-sm text-[#FAF8F3]/80 leading-relaxed">
                  Our graduates practice physiotherapy and clinical rehabilitation across India’s leading corporate hospital groups and 10+ international healthcare destinations.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('placements')}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C9A452] text-[#0F3D24] text-xs font-semibold hover:bg-[#E8D49E] transition-colors cursor-pointer"
                >
                  Placements & Career Assistance
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[#E8D49E] mb-2">
                    Leading Indian Healthcare Recruiters
                  </p>
                  <p className="text-sm text-[#FAF8F3]/90 leading-relaxed">
                    {PLACEMENT_PARTNERS.join(' · ')}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#C9A452]/20">
                  <p className="text-xs font-semibold text-[#E8D49E] mb-2">
                    Global Alumni & Masters Destinations
                  </p>
                  <p className="text-sm text-[#FAF8F3]/90 leading-relaxed">
                    {GLOBAL_DESTINATIONS.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
