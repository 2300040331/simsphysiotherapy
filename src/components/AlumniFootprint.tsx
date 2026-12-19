import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Asterisk, Bone, Brain, BriefcaseMedical, ClipboardList, Dumbbell, HandHeart, Hospital, ShieldPlus, Users } from 'lucide-react';
import { GLOBAL_DESTINATIONS, PLACEMENT_PARTNERS } from '../data/simsData';
import { Marquee } from './Marquee';
import './AlumniFootprint.css';
import { GoldRule, useMotionDistance, CINEMATIC_EASE, CINEMATIC_VIEWPORT } from './MotionPrimitives';

const symbols = [BriefcaseMedical, Asterisk, Bone, ShieldPlus, Users, HandHeart, Dumbbell, Brain, ClipboardList];
// Longitude, latitude and arc height on the equirectangular map.
const hubs: Record<string, [string, number, number, number]> = {
  'U.S.A': ['🇺🇸', -97, 38, 162],
  Canada: ['🇨🇦', -110, 55, 173],
  'United Kingdom': ['🇬🇧', -2, 54, 99],
  Australia: ['🇦🇺', 134, -25, 58],
  Europe: ['🇪🇺', 12, 48, 80],
  Dubai: ['🇦🇪', 55.27, 25.2, 60],
  'Abu Dhabi': ['🇦🇪', 54.38, 24.45, 40],
  Oman: ['🇴🇲', 57, 20, 20],
  Singapore: ['🇸🇬', 103.8, 1.3, 11],
  Malaysia: ['🇲🇾', 102, 5, 39],
};

const routes = GLOBAL_DESTINATIONS.map(name => {
  const [flag, lon, lat, lift] = hubs[name];
  const x = 500 + lon * 2.5;
  const y = 272 - lat * 3;
  // Hyderabad is at (696, 220) in the same projection.
  return { name, flag, x, y, lift, path: `M696 220 Q${(696+x)/2} ${(220+y)/2-lift} ${x} ${y}` };
});

function RoutePulse({ route }: { route: typeof routes[number] }) {
  const points = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return { x: 696 + (route.x - 696) * t, y: 220 + (route.y - 220) * t - 2 * route.lift * t * (1 - t) };
  });
  return <motion.circle cx={0} cy={0} r={5} fill="white"
    initial={{ x: 696, y: 220, opacity: 0 }}
    animate={{ x: points.map(p => p.x), y: points.map(p => p.y), opacity: [0, 1, 1, 0] }}
    transition={{ duration: 1.9, repeat: Infinity, ease: 'linear' }} />;
}

function HubMap({ ready, reduced }: { ready: boolean; reduced: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="hub-map relative mt-3" onKeyDown={e => { if (e.key === 'Escape') setActive(null); }}>
      <svg viewBox="0 0 1000 480" className="block w-full" role="img" aria-label="Alumni routes from Hyderabad, India to ten international destinations">
        <image href="/alumni-world.svg" width="1000" height="480" />
        {routes.map(({ path, x, y, name }, i) => (
          <g key={name}>
            <motion.path d={path} fill="none" stroke="#E6C87E" strokeWidth="1.6"
              initial={false} animate={{ opacity: ready ? (active === null ? .7 : .28) : 0 }}
              transition={reduced ? { duration: 0 } : { duration: .82, delay: active === null ? i * .055 : 0, ease: CINEMATIC_EASE }} />
            <circle cx={x} cy={y} r="5" fill="#E6C87E" className="hub-light" />
            <circle cx={x} cy={y} r="7" className="hub-ring" style={{ animationDelay: -i * .29+'s' }} />
          </g>
        ))}
        {active !== null && (
          <g key={active} className="hub-light">
            <path d={routes[active].path} stroke="#D2AC58" strokeWidth="3" fill="none" />
            <path d={routes[active].path} stroke="white" strokeWidth="2" strokeDasharray="6 12" fill="none" className="hub-flow" />
            {!reduced && <RoutePulse route={routes[active]} />}
            <circle cx={routes[active].x} cy={routes[active].y} r="8" fill="#E6C87E" />
          </g>
        )}
        <circle cx="696" cy="220" r="19" className="hub-ring" />
        <circle cx="696" cy="220" r="15" fill="#D2AC58" fillOpacity=".5" />
        <circle cx="696" cy="220" r="8" fill="#FFE9B1" className="hub-light" />
      </svg>
      <div className="hub-tags">
        {routes.map(({ flag, name }, i) => (
          <button type="button" key={name} aria-pressed={active === i}
            style={{ top: (i < 5 ? 36 : 7) + (i % 5)*12+'%', [i < 5 ? 'left' : 'right']: '0' }}
            onPointerEnter={e => { if (e.pointerType === 'mouse') setActive(i); }}
            onPointerLeave={e => { if (e.pointerType === 'mouse') setActive(null); }}
            onClick={e => {
              if ((e.nativeEvent as PointerEvent).pointerType !== 'mouse') setActive(active === i ? null : i);
            }}
            onBlur={() => setActive(current => current === i ? null : current)}
            className="flex cursor-pointer items-center gap-1.5 rounded-md border border-white/20 bg-white/[.08] px-2 text-white/95 backdrop-blur-md transition-colors hover:border-gold focus-visible:outline-gold aria-pressed:border-gold aria-pressed:bg-forest">
            <span aria-hidden>{flag}</span>{name}
          </button>
        ))}
      </div>
      {active !== null && <div role="status" className="pointer-events-none absolute top-0 left-1/2 z-10 -translate-x-1/2 max-w-full w-max text-center rounded-md border border-gold/40 bg-[#082415] px-2 py-1 text-[11px] text-[#E6C87E]">
        {routes[active].name} · Alumni Placement & Masters Hub
      </div>}
    </div>
  );
}

export function AlumniFootprint({ onExplore }: { onExplore: () => void }) {
  const section = useRef<HTMLElement>(null);
  const reduced = !!useReducedMotion();
  const distance = useMotionDistance();
  const viewed = useInView(section, CINEMATIC_VIEWPORT);
  const ready = reduced || viewed;
  return (
    <section ref={section} aria-label="Placements and global alumni footprint"
      className="alumni-panel grid items-center gap-8 rounded-3xl border border-gold/25 p-5 text-white/95 shadow-xl sm:p-9 lg:grid-cols-[34%_minmax(0,1fr)] lg:gap-0 lg:p-10">
      <motion.div initial={reduced?false:{opacity:0,x:-distance}} whileInView={{opacity:1,x:0}} viewport={CINEMATIC_VIEWPORT}
        transition={{ duration: reduced ? 0 : .82, ease:CINEMATIC_EASE }} className="lg:pr-7">
        <GoldRule className="mb-3" /><p className="text-xs font-semibold tracking-[.15em] text-gold">PLACEMENTS & GLOBAL ALUMNI FOOTPRINT</p>
        <h3 className="mt-4 font-serif text-3xl font-semibold leading-tight md:text-4xl lg:text-[clamp(2rem,3vw,3rem)]">Recruited by Premier Hospitals in India &amp; <em>Worldwide</em></h3>
        <p className="mt-5 text-sm leading-relaxed text-white/85">Our graduates practice physiotherapy and clinical rehabilitation across India's leading corporate hospital groups and 10+ international healthcare destinations.</p>
        <button type="button" onClick={onExplore} className="gold-foil-btn group mt-7 flex w-fit cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">
          Placements &amp; Career Assistance <ArrowUpRight aria-hidden size={17} className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
        </button>
      </motion.div>
      <motion.div initial={reduced?false:{opacity:0,x:distance}} whileInView={{opacity:1,x:0}} viewport={CINEMATIC_VIEWPORT} transition={{ duration: reduced ? 0 : .82, delay:reduced?0:.12,ease:CINEMATIC_EASE }}
        className="min-w-0 border-t border-gold/20 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
        <h4 className="flex items-center gap-2 text-xs font-semibold tracking-wider text-white/90 uppercase"><Hospital size={17} className="text-gold" />Leading Indian Healthcare Recruiters</h4>
        <Marquee className="hospital-track" label="Leading Indian Healthcare Recruiters">
          {PLACEMENT_PARTNERS.map((name, i) => {
            const Icon = symbols[i];
            return <div key={name} className="group flex w-[86px] shrink-0 flex-col items-center justify-center gap-2 rounded-xl border border-gold/25 bg-white/[.06] p-2 text-center text-[10px] leading-tight backdrop-blur-sm transition-all hover:border-gold hover:bg-white/[.12] hover:shadow-[0_0_12px_#D2AC5844] motion-safe:hover:scale-[1.02]">
              <Icon aria-hidden size={24} className="text-[#E6C87E] group-hover:text-gold" />{name}
            </div>;
          })}
        </Marquee>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/20 pt-5">
          <h4 className="text-sm font-semibold">Global Alumni &amp; Masters Destinations</h4>
          <span className="rounded-full border border-gold/30 bg-gold/10 px-2 py-1 text-[10px] text-[#E6C87E]">10+ International Hubs</span>
        </div>
        <HubMap ready={ready} reduced={reduced} />
      </motion.div>
    </section>
  );
}
