import { useState, useSyncExternalStore } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { PROGRAMS } from '../data/simsData';

const details = {
  bpt: {
    level: 'Undergraduate', years: '5 Years', eligibility: '10+2 with Bi.PC',
    photo: '/assets/sims/physio/95aa9a63acf7ca36c73e92c44aa67b6f.jpg',
    points: [
      'Early clinical training introduced right from 2nd academic year',
      '4 Years of Academic Study followed by 1 Year of Clinical Internship',
      'Multi-speciality hospital, sports academy & community postings',
    ],
  },
  mpt: {
    level: 'Postgraduate', years: '2 Years', eligibility: 'BPT Graduate',
    photo: '/assets/sims/physio/8fab98807f994b494ad943853468f7bd.jpg',
    points: [
      'Specializations in Orthopaedics, Neurology, Cardiopulmonary & Sports',
      'Supervised hospital residency & independent research thesis',
      'Global CPD & academic leadership pathway',
    ],
  },
};

const desktop = typeof window === 'undefined' ? null : window.matchMedia('(min-width: 64rem)');
function subscribe(update: () => void) {
  desktop?.addEventListener('change', update);
  return () => desktop?.removeEventListener('change', update);
}

export function ProgramPanels() {
  const wide = useSyncExternalStore(subscribe, () => !!desktop?.matches, () => false);
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState<string | null>('bpt');
  const [expanded, setExpanded] = useState<string[]>([]);
  const duration = reduced ? 0 : .5;
  return (
    <>
      <header className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
        <p className="text-xs font-semibold tracking-[.15em] text-gold">ACADEMIC CURRICULUM · DR. NTRUHS AFFILIATED</p>
        <h2 className="mt-4 text-3xl font-semibold text-white md:text-5xl">Our Physiotherapy Programs</h2>
        <p className="mt-4 text-white/80 md:text-lg">Transforming aspiring students into skilled, compassionate clinical professionals.</p>
      </header>
      <div className="flex flex-col gap-6 lg:flex-row">
        {PROGRAMS.map(({ id, title }) => {
          const { level, years, eligibility, photo, points } = details[id];
          const open = wide ? selected === id : expanded.includes(id);
          const dim = wide && selected !== null && !open;
          function toggle() {
            if (wide) setSelected(open ? null : id);
            else setExpanded(list => list.includes(id) ? list.filter(x => x !== id) : [...list, id]);
          }
          return (
            <article key={id} aria-labelledby={id+'-heading'}
              onPointerEnter={e => { if (wide && e.pointerType === 'mouse') setSelected(id); }}
              onKeyDown={e => { if (e.key === 'Escape' && open) toggle(); }}
              style={{ transition: reduced ? 'none' : 'flex-grow .5s cubic-bezier(.22,1,.36,1), opacity .35s, border-color .35s, box-shadow .35s' }}
              className={`relative isolate flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-[#143325] p-6 sm:p-8 lg:basis-0 lg:min-h-[500px] ${open ? 'border-gold shadow-[0_0_50px_rgba(197,168,92,.2)] lg:grow-[1.5]' : 'border-white/15 lg:grow'} ${dim ? 'opacity-80' : ''}`}>
              <motion.img src={photo} alt="" loading="lazy" initial={false}
                animate={{scale: open ? 1.05 : 1, opacity: dim ? .62 : 1}}
                transition={{ duration, ease: [.22,1,.36,1] }}
                className="absolute inset-y-0 right-0 -z-20 h-full w-[68%] object-cover object-top" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#143325_32%,rgba(20,51,37,.75)_55%,transparent_100%)]" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-[#143325]/80 via-[#143325]/30 to-transparent sm:from-[#143325]/40 sm:via-transparent" />
              <motion.div aria-hidden initial={false} animate={{opacity: open ? 1 : 0}} transition={{duration}}
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_90%,#C5A85C29,transparent_52%)]" />
              <button type="button" aria-expanded={open} aria-controls={id+'-details'}
                aria-label={title+' highlights'} onClick={toggle}
                className="absolute inset-0 z-10 rounded-2xl focus-visible:-outline-offset-4">
                <ChevronDown aria-hidden className={`absolute right-4 top-4 rounded-full bg-forest/80 p-1 text-white lg:hidden ${open ? 'rotate-180' : ''}`} />
              </button>
              <div className="max-w-[21rem] text-white [text-shadow:0_1px_5px_#143325]">
                <h3 id={id+'-heading'} className="max-w-[95%] text-2xl leading-tight font-semibold md:text-3xl">
                  {title.split(' Physiotherapy')[0]} <br />Physiotherapy ({id.toUpperCase()})
                </h3>
                <div className="mt-5 flex flex-wrap items-start gap-x-4 gap-y-2">
                  <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-[#143325] [text-shadow:none]">{level}</span>
                  <div className="text-sm font-semibold">{years}
                    {id === 'bpt' && <span className="block text-xs font-normal text-ivory">4 Yrs Academic + 1 Yr Internship</span>}
                  </div>
                </div>
                <p className="mt-5 text-sm font-medium">Eligibility: {eligibility}</p>
                {id === 'mpt' && <p className="mt-2 text-base">Advanced clinical specialization &amp; evidence-based research.</p>}
                <motion.div initial={false} id={id+'-details'} aria-hidden={!open}
                  animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
                  transition={{ duration, ease: [.22,1,.36,1] }} className="overflow-hidden">
                  <ul className="space-y-3 pt-5 text-sm leading-5">
                    {points.map(point => <li key={point} className="flex gap-2">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />{point}
                    </li>)}
                  </ul>
                </motion.div>
              </div>
              <div className="mt-auto pt-7">
                <a href={`#/programs/${id}`} style={{ transition: reduced ? 'none' : 'background-color .35s, color .35s, padding .35s' }} className={`group relative z-20 inline-flex items-center gap-2 rounded-full py-3 text-sm font-semibold focus-visible:outline-gold ${open ? 'bg-gold px-5 text-[#143325]' : 'text-[#E6D5A8] underline underline-offset-8'}`}>
                  Explore {id.toUpperCase()} Curriculum
                  <ArrowUpRight aria-hidden size={17} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
