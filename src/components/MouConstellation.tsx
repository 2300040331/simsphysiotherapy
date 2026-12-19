import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, Cpu, Globe, HeartPulse, Lightbulb, ShieldCheck } from 'lucide-react';
import { CINEMATIC_EASE, CINEMATIC_VIEWPORT, useMotionDistance } from './MotionPrimitives';
import { MOUS } from '../data/simsData';

const icons = [ShieldCheck, Globe, HeartPulse, Lightbulb, Cpu, Activity];
const offsets = ['lg:mt-14', 'lg:mt-0', 'lg:mt-20', 'lg:mt-5', 'lg:mt-16', 'lg:mt-9'];
const durations = [6.2, 7.5, 5, 8, 5.8, 6.9];
const pulse = 'h36 l9 -9 10 22 13 -50 13 68 11 -31 h28';

function PulseNetwork({ active }: { active: number | null }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 bg-radial from-gold/15 via-gold/5 to-transparent">
      {[
        [[160, 145], [500, 90], [840, 165], [160, 365], [500, 410], [840, 380]],
        [[250, 85], [750, 85], [250, 250], [750, 250], [250, 415], [750, 415]],
        MOUS.map((_, i) => [500, (i + .5) * 500 / 6]),
      ].map((points, layout) => (
        <svg key={layout} viewBox="0 0 1000 500" preserveAspectRatio="none"
          className={`absolute size-full ${['hidden lg:block', 'hidden md:block lg:hidden', 'md:hidden'][layout]}`}>
          {points.map(([x, y], i) => {
            const lit = active === i;
            const left = x < 500 || (x === 500 && i % 2 === 0);
            const hub = layout === 2 ? (left ? 960 : 40) : 500;
            const middle = layout === 2 ? y + 32 : 250;
            return (
              <g key={i} stroke={lit ? '#D2AC58' : '#0F3D24'} fill="none"
                className="transition-opacity duration-300" opacity={lit ? .95 : .16}
                style={{ filter: lit ? 'drop-shadow(0 0 4px #D2AC58)' : undefined }}>
                <path vectorEffect="non-scaling-stroke" strokeWidth={lit ? 2 : 1}
                  transform={`translate(${hub} ${middle}) scale(${left ? -1 : 1} 1)`}
                  d={`M0 0 ${pulse} Q${Math.abs(x - hub)} 0 ${Math.abs(x - hub)} ${y - middle}`} />
                <circle cx={hub} cy={middle} r="9" />
              </g>
            );
          })}
        </svg>
      ))}
      {[[3,45],[31,36],[66,57],[96,48],[40,84],[59,12]].map(([left, top], i) => (
        <div key={i} className="mou-orbit absolute h-px w-12 rotate-[-35deg] bg-forest/15"
          style={{ left: Math.min(left, 84)+'%', top: top+'%', animationDelay: -i+'s' }}>
          <span className="absolute -top-1 size-2 rounded-full bg-gold/60 ring-4 ring-gold/10" />
          <span className="absolute right-0 -top-1.5 size-3 rounded-full border border-forest/20 bg-ivory" />
        </div>
      ))}
    </div>
  );
}

export function MouConstellation() {
  const [active, setActive] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const id = useId();
  const distance = useMotionDistance();
  return (
    <div className="relative isolate grid items-start gap-7 px-2 py-6 md:grid-cols-2 md:gap-10 lg:grid-cols-3 lg:gap-x-[5%] lg:gap-y-10 lg:pb-16 md:grid-rows-[230px_230px_auto] lg:grid-rows-[290px_auto]"
      onKeyDown={e => { if (e.key === 'Escape') setActive(null); }}>
      <PulseNetwork active={active} />
      {MOUS.map(({ partner, type, description }, i) => {
        const Icon = icons[i];
        const open = active === i;
        const dark = i % 2 === 1;
        const close = () => setActive(current => current === i ? null : current);
        return (
          <motion.div key={partner} initial={reduced?false:{opacity:0}} whileInView={{opacity:1}} viewport={CINEMATIC_VIEWPORT} transition={{duration:reduced?0:.82,delay:reduced?0:(i%3)*.12,ease:CINEMATIC_EASE}} className={`mou-orbit relative ${offsets[i]} ${open ? 'z-10' : ''}`}
            style={{ animationDuration: durations[i]+'s', animationDelay: -i * 1.3+'s', animationPlayState: open ? 'paused' : 'running' }}>
            <motion.button type="button" aria-expanded={open} aria-controls={id+i} aria-labelledby={id+'title'+i}
              onPointerEnter={e => { if (e.pointerType === 'mouse' && matchMedia('(min-width:768px)').matches) setActive(i); }}
              onPointerLeave={e => { if (e.pointerType === 'mouse') close(); }}
              onClick={e => {
                if (e.detail && (e.nativeEvent as PointerEvent).pointerType === 'mouse' && matchMedia('(min-width:768px)').matches) return;
                setActive(open ? null : i);
              }}
              onBlur={close}
              initial={reduced ? false : {x:(i%2===0?-1:1)*Math.min(distance,18),y:20}}
              whileInView={{x:0,y:0}} viewport={CINEMATIC_VIEWPORT}
              animate={{ scale: open && !reduced ? 1.05 : 1, opacity: active === null || open ? 1 : .55 }}
              transition={reduced ? { duration: 0 } : {
                x: { duration: .82, ease: CINEMATIC_EASE }, y: { duration: .82, ease: CINEMATIC_EASE },
                scale: { type: 'spring', stiffness: 240, damping: 24 }, opacity: { duration: .25 }
              }}
              whileTap={reduced ? undefined : {scale: .98}}
              data-sims-motion=""
              className={`block w-full cursor-pointer rounded-[2.25rem] border p-6 text-left backdrop-blur-md transition-[box-shadow,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest
                ${dark ? 'bg-forest/95 text-white' : 'bg-white/90 text-forest'}
                ${open ? 'border-gold shadow-[0_18px_44px_-14px_#D2AC5888,0_0_12px_#D2AC5855]' : 'border-gold/35 shadow-[0_14px_36px_-18px_#0F3D244D]'}`}>
              <span className="flex items-center gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-full border border-gold/50 bg-gold/10 ${dark ? 'text-gold' : 'text-forest'}`}>
                  <Icon aria-hidden size={23} strokeWidth={1.6} />
                </span>
                <span className={`text-[10px] font-bold uppercase tracking-[.14em] ${dark ? 'text-gold' : 'text-forest/75'}`}>{type}</span>
              </span>
              <span id={id+'title'+i} className="mt-4 block font-serif text-2xl font-bold leading-tight">{partner}</span>
              <span id={id+i} hidden={!open} aria-hidden={!open}>
                {open && <motion.span initial={reduced?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.3,ease:CINEMATIC_EASE}} className="mt-4 block border-t border-gold/40 pt-3 text-sm leading-relaxed">{description}</motion.span>}
              </span>
            </motion.button>
          </motion.div>
        );
      })}
    </div>
  );
}
