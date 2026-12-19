import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Asterisk, Bone, Brain, BriefcaseMedical, ClipboardList, Dumbbell, HandHeart, Hospital, Pause, Play, ShieldPlus, Users } from 'lucide-react';
import { GLOBAL_DESTINATIONS, PLACEMENT_PARTNERS } from '../data/simsData';
import { CINEMATIC_EASE } from './MotionPrimitives';
import './AlumniFootprint.css';

const symbols = [BriefcaseMedical, Asterisk, Bone, ShieldPlus, Users, HandHeart, Dumbbell, Brain, ClipboardList];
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
  const x = 500 + lon * 2.5, y = 272 - lat * 3;
  const cx = (696 + x) / 2, cy = (220 + y) / 2 - lift;
  const points = Array.from({ length: 33 }, (_, i) => {
    const t = i / 32, u = 1 - t;
    return { x: u*u*696 + 2*u*t*cx + t*t*x, y: u*u*220 + 2*u*t*cy + t*t*y };
  });
  return { name, flag, x, y, points, path: `M696 220 Q${cx} ${cy} ${x} ${y}` };
});

function RecruiterRibbon({ visible }: { visible: boolean }) {
  const [paused, setPaused] = useState(false);
  const group = (duplicate: boolean) => (
    <div className="footprint-recruiter-group" aria-hidden={duplicate || undefined}>
      {PLACEMENT_PARTNERS.map((name, i) => {
        const Icon = symbols[i] || Hospital;
        return <span key={name} className="footprint-recruiter"><Icon size={21} aria-hidden />{name}</span>;
      })}
    </div>
  );
  return (
    <div className="footprint-recruiters" data-paused={paused || !visible}>
      <div className="footprint-ribbon-heading">
        <h4><Hospital size={16} aria-hidden /> Leading Indian Healthcare Recruiters</h4>
        <button type="button" aria-label={paused ? 'Resume recruiter ticker' : 'Pause recruiter ticker'}
          aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play size={14}/> : <Pause size={14}/>}</button>
      </div>
      <div className="footprint-ribbon-window" aria-label="Recruiter names">
        <div className="footprint-ribbon-track">{group(false)}{group(true)}</div>
      </div>
    </div>
  );
}

function HubMap({ reduced, visible }: { reduced: boolean; visible: boolean }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const active = hovered ?? selected;
  return (
    <div className="footprint-map" onKeyDown={e => { if (e.key === 'Escape') { setSelected(null); setHovered(null); } }}>
      <svg viewBox="0 0 1000 480" role="img" aria-label="Alumni routes from India to ten international destinations">
        <image href="/alumni-world.svg" width="1000" height="480" />
        {routes.map((route, i) => (
          <g key={route.name} className="footprint-route" opacity={active === null || active === i ? 1 : .22}>
            <path d={route.path} fill="none" stroke={active === i ? '#FFF3C4' : '#C8A951'} strokeWidth={active === i ? 3.5 : 1.6} />
            {!reduced && visible && <motion.circle r={active === i ? 5 : 3.5} fill="#FFF3C4" className="footprint-pulse"
              initial={{ x: 696, y: 220, opacity: 0 }}
              animate={{ x: route.points.map(p => p.x), y: route.points.map(p => p.y), opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3.5 + i * .32, delay: -i * .45, repeat: Infinity, ease: 'linear' }} />}
            <circle cx={route.x} cy={route.y} r={active === i ? 7 : 4.5} fill="#E5C76B" className="footprint-node" />
            <circle cx={route.x} cy={route.y} r="8" className="footprint-beacon"
              style={{ animationDelay: `-${i * .27}s` }} />
          </g>
        ))}
        <circle cx="696" cy="220" r="14" fill="#C8A951" fillOpacity=".35" />
        <circle cx="696" cy="220" r="7" fill="#FFF3C4" className="footprint-node" />
      </svg>
      <div className="footprint-chips" aria-label="International destinations">
        {routes.map((route, i) => (
          <button key={route.name} type="button" aria-pressed={selected === i}
            data-active={active === i || undefined}
            onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(i); }}
            onPointerLeave={() => setHovered(null)} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)}
            onClick={() => setSelected(previous => previous === i ? null : i)}>
            <span aria-hidden>{route.flag}</span>{route.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function AlumniFootprint({ onExplore }: { onExplore: () => void }) {
  const section = useRef<HTMLElement>(null);
  const reduced = !!useReducedMotion();
  const visible = useInView(section, { amount: .1 });
  return (
    <section ref={section} aria-label="Placements and global alumni footprint" className="footprint-section">
      <div className="footprint-inner">
        <motion.div className="footprint-intro" initial={reduced ? false : { opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .15 }}
          transition={{ duration: reduced ? 0 : .75, ease: CINEMATIC_EASE }}>
          <span className="footprint-rule" aria-hidden />
          <p className="footprint-eyebrow">PLACEMENTS &amp; GLOBAL ALUMNI FOOTPRINT</p>
          <h3>Recruited by Premier Hospitals in <em>India &amp; Worldwide</em></h3>
          <p className="footprint-description">Our graduates practice physiotherapy and clinical rehabilitation across India's leading corporate hospital groups and 10+ international healthcare destinations.</p>
          <button type="button" onClick={onExplore} className="footprint-cta">
            Placements &amp; Career Assistance <ArrowUpRight aria-hidden size={17} />
          </button>
        </motion.div>
        <div className="footprint-content">
          <RecruiterRibbon visible={visible} />
          <motion.div className="footprint-divider" aria-hidden initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: .7, ease: CINEMATIC_EASE }} />
          <motion.div initial={reduced ? false : { opacity: 0, scale: .96 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: .15 }} transition={{ duration: .8, ease: CINEMATIC_EASE }}>
            <div className="footprint-map-heading">
              <h4>Global Alumni &amp; Masters Destinations</h4>
              <span>10+ International Hubs</span>
            </div>
            <HubMap reduced={reduced} visible={visible} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
