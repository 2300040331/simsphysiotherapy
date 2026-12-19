import { useEffect, useRef } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Activity, ArrowUpRight, Globe, Mic, Plane, Presentation, TrendingUp } from 'lucide-react';

import { usePointerPlane } from './MotionPrimitives';

const outcomes = [
  { icon: Activity, tag: "5-Year Track", watermark: TrendingUp, value: 150, prefix: '~', label: 'Clinical Placements', detail: 'Graduates secured placements at premier Indian hospitals over the past 5 years.' },
  { icon: Globe, tag: "Global Reach", watermark: Plane, value: 100, prefix: '~', label: 'Masters Admissions Abroad', detail: 'Graduates gained admission to postgraduate programs abroad.' },
  { icon: Presentation, tag: "On-Campus Hub", watermark: Mic, value: 150, prefix: '', label: 'Seat Conference Hall Capacity', detail: 'Dedicated venue for continuing medical education and hands-on workshops.' },
];

function Counter({ value, running, reduced }: { value: number; running: boolean; reduced: boolean }) {
  const count = useMotionValue(reduced ? value : 0);
  const digits = useTransform(count, n => Math.round(n));

  useEffect(() => {
    if (reduced) {
      count.set(value);
      return;
    }
    if (!running) return;
    const animation = animate(count, value, { duration: 1.4, ease: [0.22, 1, 0.36, 1] });
    return () => animation.stop();
  }, [count, value, running, reduced]);

  return <motion.span>{reduced ? value : digits}</motion.span>;
}

function OutcomeCard({ item, running, reduced }: {
  item: typeof outcomes[number]; running: boolean; reduced: boolean;
}) {
  const { icon: Icon, watermark: Watermark, tag, value, prefix, label, detail } = item;
  const { enabled, events, x, y } = usePointerPlane(1);
  const rotateX = useTransform(y, [-1, 1], [3, -3]);
  const rotateY = useTransform(x, [-1, 1], [-3, 3]);
  const lightX = useTransform(x, [-1, 1], ['-50%', '50%']);
  const lightY = useTransform(y, [-1, 1], ['-50%', '50%']);
  const interactive = enabled && !reduced;

  return (
    <div {...events} className="group min-w-0">
      <motion.article
        style={interactive ? { transformPerspective: 1000, rotateX, rotateY } : {}}
        whileHover={interactive ? { y: -6 } : undefined}
        transition={{ type: 'spring', stiffness: 240, damping: 23 }}
        className="relative isolate h-full rounded-2xl border border-white/15 bg-white/[.06] p-5 text-left shadow-lg backdrop-blur-md lg:p-7">
        <div aria-hidden className="pointer-events-none absolute -inset-px rounded-2xl border border-gold/70 opacity-0 shadow-[0_12px_36px_rgba(197,168,92,0.16)] transition-opacity duration-300 group-hover:opacity-100" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-2xl">
          {interactive && (
            <motion.div style={{ x: lightX, y: lightY }}
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,168,92,.22),rgba(26,67,49,.14)_55%,transparent_72%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          )}
          <Watermark strokeWidth={1.2} className="absolute -right-5 -bottom-6 size-40 -rotate-12 opacity-[0.04]" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="grid size-11 place-items-center rounded-xl border border-gold/30 bg-gold/12 text-gold">
            <Icon size={23} strokeWidth={1.7} aria-hidden />
          </span>
          <span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-xs font-semibold text-[#F0E2B6]">{tag}</span>
        </div>
        <span className="sr-only">{prefix && 'Approximately '}{value} </span>
        <div aria-hidden className="mt-7 w-fit bg-linear-to-b from-[#F0E2B6] to-gold bg-clip-text font-sans text-5xl font-bold text-transparent tabular-nums md:text-6xl">
          {prefix}<Counter value={value} running={running} reduced={reduced} />
        </div>
        <div aria-hidden className="my-4 h-px w-12 bg-gold/50" />
        <h4 className="font-serif text-xl leading-tight font-semibold text-balance lg:text-2xl">{label}</h4>
        <p className="mt-2 text-sm leading-relaxed text-pretty text-ivory/80 lg:text-base">{detail}</p>
      </motion.article>
    </div>
  );
}

export function OutcomeCounters({ onExplore }: { onExplore: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const visible = useInView(panel, { once: true, amount: 'some' });
  const reduced = !!useReducedMotion();

  return (
    <section id="career-outcomes" aria-labelledby="outcomes-heading" className="scroll-mt-28 bg-ivory pt-16 text-center">
      <p className="text-[clamp(9px,2.8vw,12px)] font-semibold tracking-[.2em] whitespace-nowrap text-gold uppercase sm:text-xs">
        CAREER DEVELOPMENT CENTRE OUTCOMES
      </p>
      <h3 id="outcomes-heading" className="mt-3 mb-8 scroll-mt-40 font-serif text-3xl leading-tight font-semibold text-forest md:mb-11 md:text-4xl lg:text-[42px]">
        Empowering Global Physiotherapy Careers
      </h3>
      <div ref={panel} className="relative isolate rounded-3xl border border-gold/25 bg-linear-to-br from-[#143325] to-forest p-6 text-white md:p-10">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-radial from-gold/15 to-transparent to-70%" />
        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {outcomes.map(item => <OutcomeCard key={item.label} item={item} running={visible} reduced={reduced} />)}
        </div>
        <button type="button" onClick={onExplore}
          className="group mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3 font-semibold text-[#143325] hover:bg-[#D9C17E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
          Explore Full Research &amp; CPD Page
          <ArrowUpRight aria-hidden size={18} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
        </button>
      </div>
    </section>
  );
}
