import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import { Globe, GraduationCap, Handshake, Microscope, Stethoscope, TrendingUp } from 'lucide-react';
import { Reveal, GoldRule, CINEMATIC_EASE, CINEMATIC_VIEWPORT } from './MotionPrimitives';
import { INSTITUTION_DETAILS } from '../data/simsData';

const points = INSTITUTION_DETAILS.why;
const icons = [GraduationCap, Stethoscope, Microscope, Handshake, TrendingUp, Globe];
const total = points.length;
const wrap = (n: number) => ((n % total) + total) % total;
const pad = (n: number) => String(n).padStart(2, '0');

function Benefit({ index, position, active, reduced }: {
  index: number; position: MotionValue<number>; active: boolean; reduced: boolean;
}) {
  const Icon = icons[index];
  // Wrap only when the card is invisible at the back of the stage.
  const offset = useTransform(position, p => wrap(index - p + total / 2) - total / 2);
  const distance = useTransform(offset, n => Math.abs(n));
  const x = useTransform(offset, n => n * 109 + '%');
  const rotateY = useTransform(offset, [-2,-1,0,1,2], [16,10,0,-10,-16]);
  const scale = useTransform(distance, [0,1,2], [1.05,.9,.8]);
  const z = useTransform(distance, [0,1,2], [0,-45,-95]);
  const opacity = useTransform(distance, [0,1,2,2.65], [1,.7,.36,0]);
  const spotlight = useTransform(distance, [0,.47,.53], [1,1,0]);
  return (
    <motion.article aria-hidden={!active} data-benefit={index}
      className="why-benefit" style={{ x, opacity, ...(reduced ? {} : { rotateY, scale, z }) }}>
      <motion.div aria-hidden className="absolute inset-0 rounded-[inherit] border border-gold bg-linear-to-br from-[#082415] to-forest shadow-[0_16px_34px_-12px_#D2AC5888,0_0_18px_#D2AC5833]"
        style={{opacity:spotlight}} />
      <motion.div initial={reduced?false:{opacity:0,y:20,x:index%2===0?-12:12}} whileInView={{opacity:1,y:0,x:0}} viewport={CINEMATIC_VIEWPORT} transition={{duration:reduced?0:.82,delay:reduced?0:(index%3)*.12,ease:CINEMATIC_EASE}} className={`relative flex h-full flex-col items-start justify-between gap-5 p-6 sm:p-8 ${active ? 'text-white' : 'text-forest'}`}>
        <div className="flex w-full items-center justify-between">
          <span className={`text-xs font-bold tracking-[.15em] tabular-nums ${active ? 'text-gold' : ''}`}>{pad(index+1)} / {pad(total)}</span>
          <span className="grid size-12 place-items-center rounded-full border border-gold/50 bg-gold/10 text-gold">
            <Icon aria-hidden size={23} strokeWidth={1.7} />
          </span>
        </div>
        <h3 className="w-full font-serif text-[clamp(1.08rem,1.6vw,1.4rem)] leading-snug font-semibold text-pretty">{points[index]}</h3>
        <motion.span aria-hidden className="h-[2px] w-20 origin-left bg-gold"
          initial={false} animate={{ scaleX: active ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : .45, ease: 'easeOut' }} />
        <span aria-hidden className="pointer-events-none absolute right-3 bottom-1 font-serif text-[7rem] leading-none font-bold opacity-[.06]">{pad(index+1)}</span>
      </motion.div>
    </motion.article>
  );
}

export function WhyChooseCarousel() {
  const reduced = !!useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const position = useMotionValue(0);
  const target = useRef(0);
  const origin = useRef(0);
  const dragging = useRef(false);
  const moved = useRef(false);
  const wheelTimer = useRef<number | undefined>(undefined);
  const [active, setActive] = useState(0);
  const pitch = () => (stage.current?.querySelector('article')?.offsetWidth || 320) * 1.09;

  const snap = useCallback((value: number) => {
    window.clearTimeout(wheelTimer.current);
    target.current = Math.round(value);
    position.stop();
    if (reduced) position.set(target.current);
    else animate(position, target.current, { type: 'spring', stiffness: 260, damping: 30 });
  }, [position, reduced]);

  useEffect(() => {
    const el = stage.current!;
    const unsubscribe = position.on('change', p => setActive(wrap(Math.round(p))));
    let last = -Infinity;
    let start = 0;
    let velocity = 0;
    const wheel = (e: WheelEvent) => {
      if (dragging.current || e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = performance.now();
      const dx = e.deltaX * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? pitch() : 1);
      if (now - last > 110) {
        start = Math.round(position.get());
        origin.current = position.get();
        velocity = 0;
        position.stop();
      }
      velocity = .6 * velocity + .4 * dx / Math.max(8, now - last);
      last = now;
      origin.current += dx / pitch();
      position.set(origin.current);
      window.clearTimeout(wheelTimer.current);
      wheelTimer.current = window.setTimeout(() => {
        // A short deliberate swipe should advance even on a wide desktop card.
        const travel = origin.current - start;
        const projected = origin.current + Math.max(-.6, Math.min(.6, velocity * 120 / pitch()));
        const shortSwipe = Math.abs(travel) * pitch() >= 56 && Math.round(projected) === start;
        snap(shortSwipe ? start + Math.sign(travel) : projected);
        last = -Infinity;
      }, 110);
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => {
      unsubscribe();
      el.removeEventListener('wheel', wheel);
      window.clearTimeout(wheelTimer.current);
      position.stop();
    };
  }, [position, reduced, snap]);

  function select(index: number) {
    snap(target.current + wrap(index - target.current + total / 2) - total / 2);
  }

  return (
    <section className="overflow-hidden bg-ivory py-16 text-forest sm:py-20"
      aria-roledescription="carousel" aria-label="Why Choose SIMS"
      onKeyDown={e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          snap(target.current + (e.key === 'ArrowRight' ? 1 : -1));
        }
      }}>
      <Reveal className="mx-auto max-w-[1280px] px-5 text-center"><GoldRule className="mx-auto mb-3" />
        <p className="text-xs font-semibold uppercase tracking-[.22em]">The SIMS Difference</p>
        <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Why Choose <em className="font-medium text-gold">SIMS</em></h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base">
          Discover the academic, clinical and professional opportunities at SIMS College of Physiotherapy.
        </p>
      </Reveal>
      <motion.div ref={stage} tabIndex={0} aria-label="Benefits. Use left and right arrow keys."
        className="why-stage" initial={reduced?false:{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={CINEMATIC_VIEWPORT} transition={{duration:reduced?0:.82,ease:CINEMATIC_EASE}}
        onPointerDownCapture={() => { moved.current = false; }}
        onPanStart={() => {
          moved.current = true;
          window.clearTimeout(wheelTimer.current);
          dragging.current = true;
          position.stop();
          origin.current = position.get();
        }}
        onPan={(_, info) => {
          position.set(origin.current - info.offset.x / pitch());
        }}
        onPanEnd={(event, info) => {
          dragging.current = false;
          const fling = Math.max(-.7, Math.min(.7, info.velocity.x * .18 / pitch()));
          snap(event.type === 'pointercancel' ? origin.current : origin.current - info.offset.x / pitch() - fling);
        }}
        onTap={e => {
          if (moved.current) return;
          const card = (e.target as HTMLElement).closest<HTMLElement>('[data-benefit]');
          if (card) select(Number(card.dataset.benefit));
        }}>
        {points.map((text,index) => <Benefit key={text} index={index} position={position} active={active === index} reduced={reduced} />)}
      </motion.div>
      <div className="flex items-center justify-center gap-2 sm:gap-5">
        <div className="flex items-center">
          {points.map((text,i) => (
            <button key={text} type="button" aria-label={`Benefit ${i+1} of ${total}`} aria-current={active === i ? 'true' : undefined}
              onClick={() => select(i)} className="relative grid h-11 w-8 place-items-center rounded-full">
              <span className="size-2 rounded-full bg-forest/25" />
              {active === i && <motion.span layoutId={reduced ? undefined : 'why-selected'} className="absolute h-2.5 w-7 rounded-full bg-gold"
                initial={reduced ? false : {scaleX:.35}} animate={{scaleX:1}} transition={{duration:reduced ? 0 : .28}} />}
            </button>
          ))}
        </div>
        <span className="sr-only" aria-live="polite">{points[active]}</span>
      </div>
    </section>
  );
}
