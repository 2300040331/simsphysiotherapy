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
    <div className="min-w-0 lg:col-span-5 rounded-2xl border border-[#C5A85C]/45 bg-[#1A4331] p-6 text-[#FAF9F5] shadow-lg sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#E8D49E]">Admissions</p>
      <h3 className="mt-2 font-serif text-3xl font-semibold">Check basic eligibility</h3>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {(['bpt', 'mpt'] as const).map((item) => (
          <button key={item} type="button" aria-pressed={program === item} onClick={() => setProgram(item)}
            className={`rounded-lg border border-[#C5A85C]/40 px-4 py-3 text-sm font-semibold ${program === item ? 'bg-[#C5A85C] text-[#1A4331]' : 'text-[#E8D49E]'}`}>
            {item.toUpperCase()}
          </button>
        ))}
      </div>
      {program === 'bpt' ? (
        <label className="mt-5 flex items-start gap-3 text-sm">
          <input type="checkbox" checked={bipc} onChange={(e) => setBipc(e.target.checked)} className="mt-1 accent-[#C5A85C]" />
          I have completed 10+2 with Bi.PC
        </label>
      ) : (
        <label className="mt-5 block text-sm">
          BPT aggregate percentage · {marks}%
          <input type="range" min="0" max="100" value={marks} onChange={(e) => setMarks(Number(e.target.value))}
            className="mt-3 w-full accent-[#C5A85C]" />
        </label>
      )}
      <p className="mt-4 rounded-lg bg-[#1A4331] p-4 text-sm text-[#E8D49E]" aria-live="polite">
        {meetsCriteria ? 'Meets the stated basic academic requirement.' : program === 'bpt' ? '10+2 with Bi.PC is required.' : 'A minimum of 55% in BPT is required.'}
        {' '}Confirm admission details with the college.
      </p>
      <button type="button" onClick={() => onEnquire(program === 'bpt' ? 'BPT — Bachelor of Physiotherapy (5 Years)' : 'MPT — Master of Physiotherapy (2 Years)')}
        className="mt-5 w-full rounded-lg bg-[#C5A85C] px-4 py-3 text-sm font-semibold text-[#3D4440] hover:bg-[#E8D49E]">
        Enquire about {program.toUpperCase()}
      </button>
    </div>
  );
}

export function EmergingSpecialties() {
  return (
    <div className="mt-5 rounded-xl border border-[#C5A85C]/35 p-4">
      <h4 className="font-serif text-xl font-semibold">Emerging MPT specialties</h4>
      <p className="mt-2 text-sm leading-relaxed">{INSTITUTION_DETAILS.emergingSpecialties.join(' · ')}</p>
      <p className="mt-2 text-xs opacity-75">Contact the college for availability.</p>
    </div>
  );
}

export function ClinicalFacilities() {
  const groups = [
    { title: 'Clinical Exposure', items: INSTITUTION_DETAILS.clinical },
    { title: 'Infrastructure', items: INSTITUTION_DETAILS.infrastructure },
  ];
  return (
    <section className="bg-[#FAF9F5] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#1A4331]">Student experience</p>
        <h2 className="mt-2 font-serif text-4xl font-semibold text-[#1A4331]">Clinical training and facilities</h2>
        <div className="mt-9 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          {groups.map((group,i) => (
            <Reveal key={group.title} delay={i*100}><TiltCard className="h-full rounded-3xl"><article className="clinical-panel h-full flex flex-col rounded-2xl border border-[#1A4331]/15 bg-white p-6 transition hover:border-[#C5A85C] hover:shadow-lg">
              <h3 className="font-serif text-2xl font-semibold text-[#1A4331]">{group.title}</h3>
              <ul className="my-5 space-y-3">
                {group.items.map((item) => <li key={item} className="flex gap-2 text-sm leading-relaxed text-[#3D4440]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1A4331]" />{item}</li>)}
              </ul>
            </article></TiltCard></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
