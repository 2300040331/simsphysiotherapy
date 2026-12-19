import { GoldRule, MotionGrid, EditorialTitle, ParallaxFrame } from './MotionPrimitives';
import { AlumniFootprint } from './AlumniFootprint';
import { OutcomeCounters } from './OutcomeCounters';
import { MouConstellation } from './MouConstellation';
import { Pill } from './MotionPrimitives';
import React, { useState } from 'react';
import { ProgramPanels } from './ProgramPanels';
import { ArrowUpRight, Award, BookOpen, Building2, BriefcaseBusiness, Check, ChevronDown, ExternalLink, FileText, Maximize2 } from 'lucide-react';
import {
  DISTINCTION_RECORDS,
  FACILITIES,
  NIRF_DISCLOSURES,
  PageId,
  QUICK_EXPLORE_CARDS,
} from '../data/simsData';
import { LightboxImage, Reveal, SafeImage } from './MotionPrimitives';

interface ProgramsAndLabsProps {
  onNavigate: (page: PageId) => void;
  onOpenEnquiry: (programLabel?: string) => void;
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

export const ProgramsAndLabs: React.FC<ProgramsAndLabsProps> = ({
  onNavigate,
  onOpenLightbox,
}) => {
  const [showDistinctions, setShowDistinctions] = useState(false);
  const [activeFacilityId, setActiveFacilityId] = useState(FACILITIES[0].id);

  const activeFacility = FACILITIES.find((f) => f.id === activeFacilityId) || FACILITIES[0];

  return (
    <>
      <section id="programs" className="relative isolate overflow-hidden emerald-panel-mesh border-y border-[#E6C87E]/30 py-16 text-[#FAF8F3] sm:rounded-3xl sm:py-22">
        <div aria-hidden="true" className="hero-vertical-sheen pointer-events-none absolute inset-0 -z-10 opacity-55" />
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <ProgramPanels />
          <button type="button" aria-expanded={showDistinctions}
            onClick={() => setShowDistinctions(v => !v)}
            className="mx-auto mt-6 flex items-center gap-2 text-sm font-medium text-[#F0DC9E] hover:text-[#FCF9F2] transition-colors">
            University Results & Distinctions
            <ChevronDown size={16} className={showDistinctions ? 'rotate-180' : ''} />
          </button>

          {/* Expandable Academic Distinctions & NIRF Panel */}
          {showDistinctions && (
            <div className="mt-8 rounded-2xl leather-detail-card border border-[#E6C87E]/35 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FCF9F2]">
                    University Distinctions & NIRF Disclosures
                  </h4>
                  <p className="text-xs sm:text-sm text-[#F0DC9E]/90 mt-1">
                    Official academic distinction records and sanctioned intake / IPR disclosures.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={NIRF_DISCLOSURES.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#082415]/60 border border-[#E6C87E]/45 text-xs font-semibold text-[#F0DC9E] hover:bg-[#E6C87E] hover:text-[#082415] transition-colors whitespace-nowrap"
                  >
                    View NIRF Disclosure
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('results')}
                    className="gold-foil-btn inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    All Results & NIRF Page
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <MotionGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {DISTINCTION_RECORDS.map((rec) => (
                  <a
                    key={rec.year}
                    href={rec.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 rounded-xl bg-[#082415]/70 border border-[#E6C87E]/25 hover:border-[#F0DC9E] transition-colors flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#F0DC9E] tabular-nums">{rec.year}</p>
                      <p className="text-sm font-medium text-[#FAF8F3] mt-0.5">{rec.title}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#E6C87E] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </MotionGrid>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: CLINICAL FACILITIES & INTERACTIVE GALLERY */}
      <section id="facilities" className="py-20 sm:py-28 ivory-subtle-grain">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <GoldRule className="mb-3" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967227] mb-3">
                  Clinical & Academic Infrastructure
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F3D24] leading-tight">
                  State-First Rehabilitation Labs & <em className="editorial-accent">Learning Spaces</em>
                </h2>
                <p className="mt-4 text-base text-[#36453C] leading-relaxed">
                  From Andhra Pradesh’s first Electrotherapy Lab with portable Pheezee EMG and D-Trac segmental traction to our body-weight support gait trainer, OPD clinic, Anatomy Museum, and Central Library.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('infrastructure')}
                className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F3D24] text-[#F4E1AC] border border-[#D2AC58]/40 text-xs font-semibold hover:bg-[#165231] transition-colors cursor-pointer whitespace-nowrap"
              >
                Full Infrastructure Page
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          {/* Curious to know more? Quick Explore Cards synced from Home */}
          <MotionGrid className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {QUICK_EXPLORE_CARDS.map((card, idx) => (
              <button
                key={card.title}
                type="button"
                onClick={() => onNavigate(card.page)}
                className="group color-card quick-card p-4 rounded-xl text-left cursor-pointer flex flex-col justify-between gap-3"
                data-tone={idx % 4}
              >
                <div className="flex items-center justify-between">
                  <span className="color-card-icon" aria-hidden="true">
                    {idx === 0 ? <Building2 size={20} /> : idx === 1 ? <Award size={20} /> : idx === 2 ? <BookOpen size={20} /> : idx === 3 ? <BriefcaseBusiness size={20} /> : <FileText size={20} />}
                  </span>
                  <ArrowUpRight className="color-card-arrow h-5 w-5" />
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold leading-tight">{card.title}</p>
                  <p className="text-[11px] mt-0.5">{card.subtitle}</p>
                </div>
              </button>
            ))}
          </MotionGrid>

          {/* Facility Filter Tabs */}
          <Reveal className="mt-10 flex flex-wrap gap-2 border-b border-[#D8C7A0]/70 pb-4">
            {FACILITIES.map((fac) => {
              const active = fac.id === activeFacilityId;
              return (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => setActiveFacilityId(fac.id)}
                  aria-pressed={active} className={`switch-pill relative isolate rounded-full px-4 py-3 text-xs sm:text-sm font-semibold ${active ? "text-[#F4E1AC]" : "bg-[#FCF9F2] border border-[#E9DEC7] text-[#14251C] hover:border-[#D2AC58]"}`}>
                      {active && <Pill id="fac" />}
                  {fac.title}
                </button>
              );
            })}
          </Reveal>

          {/* Active Facility Content + Gallery */}
          <MotionGrid className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal key={activeFacility.id} className="lg:col-span-5 space-y-5">
              <GoldRule className="mb-3" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#967227]">
                {activeFacility.kicker}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                <EditorialTitle text={activeFacility.title} />
              </h3>
              <p className="text-sm sm:text-base text-[#36453C] leading-relaxed">
                {activeFacility.description}
              </p>
              <ul className="space-y-2.5 pt-2 border-t border-[#E9DEC7]">
                {activeFacility.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-[#14251C]">
                    <Check className="w-4 h-4 text-[#0F3D24] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <MotionGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeFacility.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => onOpenLightbox(activeFacility.images, idx)}
                  className={`group relative rounded-2xl overflow-hidden border border-[#E9DEC7] bg-[#FCF9F2] text-left cursor-pointer shadow-[0_14px_32px_-20px_rgba(8,36,21,0.3)] ${
                    idx === 0 && activeFacility.images.length % 2 === 1 ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <ParallaxFrame><SafeImage
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  /></ParallaxFrame>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082415]/88 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FCF9F2]/92 text-[#0F3D24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <p className="absolute bottom-3.5 left-4 right-4 text-xs sm:text-sm font-medium text-[#FAF8F3] leading-snug">
                    {img.caption}
                  </p>
                </button>
              ))}
            </MotionGrid>
          </MotionGrid>
        </div>
      </section>

      {/* SECTION 6: MOUS, RESEARCH, CPD WORKSHOPS & GLOBAL PLACEMENTS */}
      <section className="py-20 sm:py-28 bg-[#FAF8F3] border-y border-[#E9DEC7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* MoUs & Industry Collaborations */}
          <div>
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <GoldRule className="mb-3" />
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967227] mb-2">
                    Partnerships & ISO 9001:2008 Quality Standards
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                    Global & <em className="editorial-accent">National MoUs</em>
                  </h2>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <p className="text-sm text-[#36453C] max-w-md">
                    Constructive clinical and innovation partnerships giving students international exposure, entrepreneurship support, and specialty externships.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('mous')}
                    className="self-start inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D8C7A0] bg-[#FCF9F2] text-xs font-semibold text-[#0F3D24] hover:bg-[#0F3D24] hover:text-[#F4E1AC] hover:border-[#0F3D24] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    All MoUs
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>

            <MouConstellation />
          </div>

          <OutcomeCounters onExplore={() => onNavigate('research')} />

          <AlumniFootprint onExplore={() => onNavigate('placements')} />
        </div>
      </section>
    </>
  );
};
