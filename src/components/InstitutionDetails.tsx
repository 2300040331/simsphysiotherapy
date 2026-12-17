import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { INSTITUTION_DETAILS, PageId } from '../data/simsData';

export function EligibilityChecker({ onEnquire }: { onEnquire: (program: string) => void }) {
  const [program, setProgram] = useState<'bpt' | 'mpt'>('bpt');
  const [bipc, setBipc] = useState(false);
  const [marks, setMarks] = useState(55);
  const meetsCriteria = program === 'bpt' ? bipc : marks >= 55;
  return (
    <div className="min-w-0 lg:col-span-5 rounded-2xl border border-[#C9A452]/45 bg-[#0F3D24] p-6 text-[#FAF8F3] shadow-lg sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#E8D49E]">Admissions</p>
      <h3 className="mt-2 font-serif text-3xl font-semibold">Check basic eligibility</h3>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {(['bpt', 'mpt'] as const).map((item) => (
          <button key={item} type="button" aria-pressed={program === item} onClick={() => setProgram(item)}
            className={`rounded-lg border border-[#C9A452]/40 px-4 py-3 text-sm font-semibold ${program === item ? 'bg-[#C9A452] text-[#14251C]' : 'text-[#E8D49E]'}`}>
            {item.toUpperCase()}
          </button>
        ))}
      </div>
      {program === 'bpt' ? (
        <label className="mt-5 flex items-start gap-3 text-sm">
          <input type="checkbox" checked={bipc} onChange={(e) => setBipc(e.target.checked)} className="mt-1 accent-[#C9A452]" />
          I have completed 10+2 with Bi.PC
        </label>
      ) : (
        <label className="mt-5 block text-sm">
          BPT aggregate percentage · {marks}%
          <input type="range" min="0" max="100" value={marks} onChange={(e) => setMarks(Number(e.target.value))}
            className="mt-3 w-full accent-[#C9A452]" />
        </label>
      )}
      <p className="mt-4 rounded-lg bg-[#082415] p-4 text-sm text-[#E8D49E]" aria-live="polite">
        {meetsCriteria ? 'Meets the stated basic academic requirement.' : program === 'bpt' ? '10+2 with Bi.PC is required.' : 'A minimum of 55% in BPT is required.'}
        {' '}Confirm admission details with the college.
      </p>
      <button type="button" onClick={() => onEnquire(program === 'bpt' ? 'BPT — Bachelor of Physiotherapy (5 Years)' : 'MPT — Master of Physiotherapy (2 Years)')}
        className="mt-5 w-full rounded-lg bg-[#C9A452] px-4 py-3 text-sm font-semibold text-[#14251C] hover:bg-[#E8D49E]">
        Enquire about {program.toUpperCase()}
      </button>
    </div>
  );
}

export function EmergingSpecialties() {
  return (
    <div className="mt-5 rounded-xl border border-[#C9A452]/35 p-4">
      <h4 className="font-serif text-xl font-semibold">Emerging MPT specialties</h4>
      <p className="mt-2 text-sm leading-relaxed">{INSTITUTION_DETAILS.emergingSpecialties.join(' · ')}</p>
      <p className="mt-2 text-xs opacity-75">Contact the college for availability.</p>
    </div>
  );
}

export function InstitutionDetails({ onNavigate, focus }: { onNavigate: (page: PageId) => void; focus?: 'clinical' | 'careers' }) {
  const groups = [
    { title: 'Clinical Exposure', items: INSTITUTION_DETAILS.clinical, page: 'infrastructure' as const },
    { title: 'Infrastructure', items: INSTITUTION_DETAILS.infrastructure, page: 'infrastructure' as const },
    { title: 'Career Pathways', items: INSTITUTION_DETAILS.careers, page: 'placements' as const },
  ];
  return (
    <section className="bg-[#FAF8F3] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#80621F]">Student experience</p>
        <h2 className="mt-2 font-serif text-4xl font-semibold text-[#0F3D24]">{focus === 'careers' ? 'Career Pathways' : focus === 'clinical' ? 'Clinical training and facilities' : 'From campus to career'}</h2>
        <p className="mt-3 max-w-2xl text-[#43564B]">{focus === 'careers' ? 'After completing BPT or MPT, graduates can pursue opportunities in clinical practice and academia.' : 'Explore clinical training, campus facilities and career opportunities after BPT or MPT.'}</p>
        <div className={`mt-9 grid gap-5 ${focus === 'careers' ? '' : focus === 'clinical' ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}>
          {groups.filter((group) => !focus || (focus === 'careers' ? group.page === 'placements' : group.page === 'infrastructure')).map((group) => (
            <article key={group.title} className="flex flex-col rounded-2xl border border-[#0F3D24]/15 bg-white p-6 transition hover:border-[#C9A452] hover:shadow-lg">
              <h3 className="font-serif text-2xl font-semibold text-[#0F3D24]">{group.title}</h3>
              <ul className="my-5 space-y-3">
                {group.items.map((item) => <li key={item} className="flex gap-2 text-sm leading-relaxed text-[#43564B]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#80621F]" />{item}</li>)}
              </ul>
              {!focus && <button type="button" onClick={() => onNavigate(group.page)} className="mt-auto inline-flex items-center gap-2 self-start font-semibold text-[#0F3D24] hover:underline">
                Explore {group.title} <ArrowUpRight size={16} />
              </button>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
