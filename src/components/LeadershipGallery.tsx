import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { LEADERSHIP_TEAM, SIMS_CREST_LOGO } from '../data/simsData';
import { GoldRule, CINEMATIC_EASE, CINEMATIC_VIEWPORT, useMotionDistance, type LightboxImage } from './MotionPrimitives';

const graduation = {
  src: '/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg',
  caption: 'Convocation & Faculty Assembly · Graduation Day — 2026',
};
// The portraits are displayed in the order supplied for the two leadership cards.
// Keep their own crop settings: the principal's photo is a wider seated portrait.
const executives = [
  {
    initials: 'BS',
    council: 'Governing Council',
    portrait: '/assets/sims/leadership/secretary.webp',
    crop: '50% 5%',
    zoom: 1,
    origin: '50% 35%',
  },
  {
    initials: 'CK',
    council: 'Academic Council',
    portrait: '/assets/sims/leadership/principal.webp',
    crop: '50% 50%',
    zoom: 1.6,
    origin: '50% 35%',
  },
] as const;
const viewport = CINEMATIC_VIEWPORT;

function Laurel({
  initials,
  portrait,
  name,
  crop,
  zoom,
  origin,
  onOpen,
}: {
  initials: string;
  portrait: string;
  name: string;
  crop: string;
  zoom: number;
  origin: string;
  onOpen: () => void;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <button
      type="button"
      aria-label={`View full portrait of ${name}`}
      onClick={onOpen}
      disabled={failed}
      className="relative mx-auto grid aspect-square w-[224px] max-w-full shrink-0 cursor-zoom-in place-items-center rounded-full sm:w-[240px] xl:w-[232px] 2xl:w-[264px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-default"
    >
      <div className="relative grid size-[82%] place-items-center overflow-hidden rounded-full border-2 border-gold bg-linear-to-br from-white to-[#F1E7C9] font-serif text-4xl font-bold text-forest shadow-[0_0_0_4px_#F1E7C9,0_8px_24px_-10px_#61481766]">
        {!failed ? (
          <img
            src={portrait}
            alt={name}
            onError={() => setFailed(true)}
            decoding="async"
            loading="lazy"
            className="block size-full object-cover"
            style={{ objectPosition: crop, transform: `scale(${zoom})`, transformOrigin: origin }}
          />
        ) : <span aria-hidden="true">{initials}</span>}
      </div>
      <svg aria-hidden="true" viewBox="0 0 160 160" className="pointer-events-none absolute inset-0 size-full fill-gold">
        {[1,-1].map(side => (
          <g key={side} transform={side === 1 ? undefined : 'translate(160 0) scale(-1 1)'}>
            <path d="M73 149 A70 70 0 0 1 43 20" fill="none" stroke="#D2AC58" strokeWidth="1.4" />
            {Array.from({ length: 12 }, (_, i) => (
              <g key={i} transform={`rotate(${-72 + i * 11.6} 80 80)`}>
                <path d="M10 80 Q1 76 1 66 Q10 70 10 80 M10 80 Q11 70 19 66 Q19 76 10 80" />
              </g>
            ))}
          </g>
        ))}
      </svg>
      <span aria-hidden="true" className="pointer-events-none absolute right-[1%] bottom-[2%] grid size-[25%] place-items-center rounded-full border border-[#C5A85C] bg-[#FFFEFA] p-[2%] shadow-[0_3px_12px_#61481740] ring-2 ring-[#E8D6A0]">
        <span className="absolute -inset-[5px] rounded-full border border-dashed border-gold/55 sims-ambient-ring" />
        <img src={SIMS_CREST_LOGO} alt="" className="block size-full object-contain" />
      </span>
    </button>
  );
}

function Frame({ children, delay = 0, gallery = false }: { children: ReactNode; delay?: number; gallery?: boolean }) {
  const reduced = useReducedMotion();
  const distance = useMotionDistance();
  return (
    <motion.div viewport={viewport} initial={reduced ? false : 'hidden'} whileInView="shown"
      variants={{ hidden: { opacity: 0, x: gallery ? distance : -distance, y: 12 }, shown: { opacity: 1, x: 0, y: 0 } }}
      transition={{ duration: reduced ? 0 : .82, delay: reduced ? 0 : delay, ease: CINEMATIC_EASE }}
      whileHover={gallery || reduced ? undefined : { y: -4, transition: { duration: .2 } }}
      className={`relative isolate rounded-xl border bg-linear-to-br from-[#FFFEFA] to-white shadow-[0_8px_20px_-10px_#61481744] ${gallery ? 'border-gold/50 p-5 pb-9 sm:p-8 sm:pb-10' : 'group border-gold/40'}`}>
      {!gallery && <span aria-hidden className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
        style={{ background: 'radial-gradient(ellipse at top right, #D2AC58, transparent 65%)', padding: 2, mask: 'linear-gradient(white 0 0) content-box, linear-gradient(white 0 0)', maskComposite: 'exclude' }} />}
      <motion.div aria-hidden className="pointer-events-none absolute inset-[6px] rounded-lg border border-gold/50"
        variants={{ hidden: { clipPath: 'inset(0 100% 0 0)' }, shown: { clipPath: 'inset(0 0% 0 0)' } }}
        transition={{ duration: .85, delay }}>
        {[0,1,2,3].map(i => <svg key={i} viewBox="0 0 20 20" className="absolute size-5" style={{ top: i < 2 ? -1 : undefined, bottom: i >= 2 ? -1 : undefined, left: i % 2 ? undefined : -1, right: i % 2 ? -1 : undefined, transform: `scale(${i%2 ? -1 : 1},${i<2 ? 1 : -1})` }}>
          <path d="M0 19 A19 19 0 0 0 19 0" fill="none" stroke="#D2AC58" />
        </svg>)}
      </motion.div>
      {children}
    </motion.div>
  );
}

export function LeadershipGallery({ onOpenLightbox }: { onOpenLightbox: (images: LightboxImage[], index: number) => void }) {
  const reduced = useReducedMotion();
  const faculty = LEADERSHIP_TEAM[2];
  return (
    <section aria-labelledby="governance-heading">
      <motion.header viewport={viewport} initial={reduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .78, ease: CINEMATIC_EASE }} className="mb-10 text-center">
        <GoldRule className="mx-auto mb-4" />
        <p className="editorial-eyebrow text-sm font-semibold text-gold">LEADERSHIP &amp; GOVERNANCE</p>
        <h2 id="governance-heading" className="mt-3 text-3xl font-bold text-forest md:text-4xl">Guided by Seasoned Clinical &amp; <em className="editorial-accent">Educational Leaders</em></h2>
      </motion.header>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
        <div className="grid auto-rows-fr gap-6">
          {executives.map(({ initials, portrait, council, crop, zoom, origin }, i) => {
            const leader = LEADERSHIP_TEAM[i];
            return (
              <Frame key={initials} delay={i * .15}>
                <img src={SIMS_CREST_LOGO} alt="" className="absolute top-5 right-4 -z-10 size-24 object-contain opacity-[.06]" />
                <div className="flex h-full flex-col items-center gap-5 px-5 pt-7 pb-12 text-center sm:flex-row sm:text-left xl:gap-4 xl:px-5 2xl:gap-6 2xl:px-6">
                  <Laurel
                    initials={initials}
                    portrait={portrait}
                    name={leader.name}
                    crop={crop}
                    zoom={zoom}
                    origin={origin}
                    onOpen={() => onOpenLightbox([{ src: portrait, caption: leader.name }], 0)}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="inline-block rounded-full border border-gold/30 bg-[#FAF6EA] px-3 py-1 text-xs font-medium text-forest">{leader.role}</p>
                    <h3 className="mt-3 text-2xl font-bold text-forest">{leader.name}</h3>
                    <p className="mt-2 text-base leading-relaxed text-forest/85">{leader.note}</p>
                  </div>
                </div>
                <span className="absolute right-3 bottom-3 rounded-full bg-[#F4ECD6] px-3 py-1 text-xs text-forest">{council}</span>
              </Frame>
            );
          })}
        </div>
        <Frame gallery delay={.24}>
          <figure className="relative aspect-[4/3] xl:h-full xl:aspect-auto">
            <div className="absolute inset-0 overflow-hidden rounded-xl">
              <motion.img src={graduation.src} alt={graduation.caption} className="size-full object-cover object-top"
                viewport={viewport} initial={reduced ? false : { scale: 1.04 }} whileInView={{ scale: 1 }} transition={{ duration: 1 }} />
            </div>
            <button type="button" aria-label="Enlarge Graduation Day 2026 photograph" onClick={() => onOpenLightbox([graduation], 0)}
              className="absolute right-3 bottom-8 grid size-10 cursor-pointer place-items-center rounded-lg bg-white/85 text-forest shadow-md backdrop-blur-md hover:bg-white">
              <Maximize2 size={17} />
            </button>
            <figcaption className="absolute bottom-0 left-1/2 w-max max-w-[96%] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#B89A4F] px-5 py-1.5 text-center text-xs font-medium text-white shadow-md sm:text-sm">{graduation.caption}</figcaption>
          </figure>
        </Frame>
      </div>
      <div className="mt-12 border-t border-gold/30 text-center">
        <p className="inline-block max-w-[90%] -translate-y-1/2 rounded-full border border-gold/40 bg-[#FAF6EA] px-5 py-2 text-sm font-medium text-forest ring-8 ring-ivory">{faculty.name} · {faculty.role}</p>
      </div>
    </section>
  );
}
