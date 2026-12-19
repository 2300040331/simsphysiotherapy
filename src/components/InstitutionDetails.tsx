import { GoldRule, MotionGrid } from './MotionPrimitives';
import React, { useState } from 'react';
import { Reveal, TiltCard } from './MotionPrimitives';
import { Check } from 'lucide-react';
import { INSTITUTION_DETAILS } from '../data/simsData';

export function EligibilityChecker({ onEnquire }: { onEnquire: (program: string) => void }) {
  const [program, setProgram] = useState<'bpt' | 'mpt'>('bpt');
  const [bipc, setBipc] = useState(false);
  const [marks, setMarks] = useState(55);
  const meetsCriteria = program === 'bpt' ? bipc : marks >= 55;
  return (
    <Reveal direction="right" delay={120} className="min-w-0 lg:col-span-5 rounded-2xl contact-enquiry-glass border border-[#E6C87E]/45 p-6 text-[#FAF8F3] sm:p-8">
      <GoldRule className="mb-3" />
      <p className="text-xs font-semibold uppercase tracking-widest text-[#F0DC9E]">Admissions</p>
      <h3 className="mt-2 font-serif text-3xl font-semibold text-[#FCF9F2]">Check <em className="editorial-accent">basic eligibility</em></h3>
      <MotionGrid className="mt-5 grid grid-cols-2 gap-2">
        {(['bpt', 'mpt'] as const).map((item) => (
          <button key={item} type="button" aria-pressed={program === item} onClick={() => setProgram(item)}
            className={`rounded-lg border border-[#E6C87E]/40 px-4 py-3 text-sm font-semibold transition-colors ${program === item ? 'gold-foil-btn font-bold' : 'bg-[#082415]/40 text-[#F0DC9E] hover:bg-[#082415]/70'}`}>
            {item.toUpperCase()}
          </button>
        ))}
      </MotionGrid>
      {program === 'bpt' ? (
        <label className="mt-5 flex items-start gap-3 text-sm text-[#FAF8F3]">
          <input type="checkbox" checked={bipc} onChange={(e) => setBipc(e.target.checked)} className="mt-1 accent-[#D2AC58]" />
          I have completed 10+2 with Bi.PC
        </label>
      ) : (
        <label className="mt-5 block text-sm text-[#FAF8F3]">
          BPT aggregate percentage · {marks}%
          <input type="range" min="0" max="100" value={marks} onChange={(e) => setMarks(Number(e.target.value))}
            className="mt-3 w-full accent-[#D2AC58]" />
        </label>
      )}
      <p className="mt-4 rounded-lg bg-[#082415]/60 border border-[#E6C87E]/25 p-4 text-sm text-[#F4E1AC]" aria-live="polite">
        {meetsCriteria ? 'Meets the stated basic academic requirement.' : program === 'bpt' ? '10+2 with Bi.PC is required.' : 'A minimum of 55% in BPT is required.'}
        {' '}Confirm admission details with the college.
      </p>
      <button type="button" onClick={() => onEnquire(program === 'bpt' ? 'BPT — Bachelor of Physiotherapy (5 Years)' : 'MPT — Master of Physiotherapy (2 Years)')}
        className="gold-foil-btn mt-5 w-full rounded-lg px-4 py-3 text-sm font-bold transition">
        Enquire about {program.toUpperCase()}
      </button>
    </Reveal>
  );
}

export function EmergingSpecialties() {
  return (
    <div className="mt-5 rounded-xl border border-[#E6C87E]/35 bg-[#082415]/35 p-4">
      <h4 className="font-serif text-xl font-semibold text-[#F4E1AC]">Emerging MPT specialties</h4>
      <p className="mt-2 text-sm leading-relaxed text-[#FAF8F3]/90">{INSTITUTION_DETAILS.emergingSpecialties.join(' · ')}</p>
      <p className="mt-2 text-xs text-[#F0DC9E]/80">Contact the college for availability.</p>
    </div>
  );
}

export function ClinicalFacilities() {
  const groups = [
    { title: 'Clinical Exposure', items: INSTITUTION_DETAILS.clinical },
    { title: 'Infrastructure', items: INSTITUTION_DETAILS.infrastructure },
  ];
  return (
    <section className="ivory-subtle-grain py-10 sm:py-14">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal><GoldRule className="mb-3" />
        <p className="text-xs font-semibold uppercase tracking-widest text-[#967227]">Student experience</p>
        <h2 className="mt-2 font-serif text-4xl font-semibold text-[#0F3D24]">Clinical training <em className="editorial-accent">and facilities</em></h2></Reveal>
        <MotionGrid className="mt-9 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          {groups.map((group,i) => (
            <Reveal key={group.title} delay={i*100}><TiltCard className="h-full rounded-3xl"><article className="clinical-panel h-full flex flex-col rounded-2xl border border-[#E9DEC7] bg-[#FCF9F2] p-6 transition hover:border-[#D2AC58] hover:shadow-lg">
              <h3 className="font-serif text-2xl font-semibold text-[#0F3D24]">{group.title}</h3>
              <ul className="my-5 space-y-3">
                {group.items.map((item) => <li key={item} className="flex gap-2 text-sm leading-relaxed text-[#36453C]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3D24]" />{item}</li>)}
              </ul>
            </article></TiltCard></Reveal>
          ))}
        </MotionGrid>
      </div>
    </section>
  );
}
