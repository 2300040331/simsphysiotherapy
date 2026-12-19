import { useEffect, useId, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowUpRight, Activity, Globe, Pause, Play, Presentation } from 'lucide-react';
import './OutcomeCounters.css';

const outcomes = [
  { icon: Activity, tag: '5-Year Track', value: 150, prefix: '~', label: 'Clinical Placements', subtitle: 'Premier Indian Hospitals', detail: 'Graduates secured placements at premier Indian hospitals over the past 5 years.', duration: 7, angle: 0 },
  { icon: Globe, tag: 'Global Reach', value: 100, prefix: '~', label: 'Masters Admissions Abroad', subtitle: 'Postgraduate Programs Worldwide', detail: 'Graduates gained admission to postgraduate programs abroad.', duration: 8.5, angle: 115 },
  { icon: Presentation, tag: 'On-Campus Hub', value: 150, prefix: '', label: 'Seat Conference Hall Capacity', subtitle: 'Continuing Medical Education', detail: 'Dedicated venue for continuing medical education and hands-on workshops.', duration: 9.5, angle: 240 },
];

function Chronometer({ item, index, highlighted, onEnter, onLeave, onSelect, selected }: {
  item: typeof outcomes[number]; index: number; highlighted: boolean; onEnter: () => void;
  onLeave: () => void; onSelect: () => void; selected: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: .3 });
  const reduced = useReducedMotion();
  const id = useId().replace(/:/g, '');
  const count = useMotionValue(0);
  const display = useTransform(count, value => item.prefix + Math.round(value));
  const Icon = item.icon;

  useEffect(() => {
    if (reduced) { count.set(item.value); return; }
    if (!inView) return;
    const animation = animate(count, item.value, { duration: 1.6, ease: 'easeOut' });
    return () => animation.stop();
  }, [count, inView, item.value, reduced]);

  return (
    <motion.div ref={ref} className="outcome-ring-item"
      initial={reduced ? false : { opacity: 0, scale: .92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: .2 }}
      transition={{ duration: reduced ? 0 : .55, delay: reduced ? 0 : index * .15, ease: [.22, 1, .36, 1] }}>
      <button type="button" className="outcome-ring-button" data-highlighted={highlighted || undefined}
        aria-pressed={selected} aria-label={`${item.label}, ${item.prefix === '~' ? 'approximately ' : ''}${item.value}. Highlight outcome details`}
        onPointerEnter={e => { if (e.pointerType === 'mouse') onEnter(); }}
        onPointerLeave={onLeave} onFocus={onEnter} onBlur={onLeave} onClick={onSelect}>
        <span className="outcome-ring-face">
          <svg className="outcome-clock" viewBox="0 0 300 300" aria-hidden="true">
            <defs>
              <linearGradient id={`${id}-trail`} x1="48" y1="209" x2="150" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#C8A951" stopOpacity="0" />
                <stop offset=".48" stopColor="#C8A951" stopOpacity=".75" />
                <stop offset=".86" stopColor="#E5C76B" />
                <stop offset="1" stopColor="#FFF3C4" />
              </linearGradient>
              <filter id={`${id}-bloom`} x="-150%" y="-150%" width="400%" height="400%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <circle cx="150" cy="150" r="145" fill="none" stroke="#C8A951" strokeOpacity=".2" />
            <g className="outcome-ticks">
              {Array.from({ length: 120 }, (_, i) => (
                <line key={i} x1="150" y1={i % 5 === 0 ? 9 : 13} x2="150" y2="18"
                  transform={`rotate(${i * 3} 150 150)`} stroke="#C8A951"
                  strokeOpacity={i % 5 === 0 ? '.65' : '.25'} strokeWidth={i % 5 === 0 ? '1.4' : '1'} />
              ))}
            </g>
            <circle cx="150" cy="150" r="118" fill="none" stroke="#C8A951" strokeOpacity=".25" strokeWidth="3" />
            <g className="outcome-inner-ticks">
              {Array.from({ length: 100 }, (_, i) => (
                <line key={i} x1="150" y1={i % 5 === 0 ? 39 : 43} x2="150" y2="47"
                  transform={`rotate(${i * 3.6} 150 150)`} stroke="#C8A951"
                  strokeOpacity={i % 5 === 0 ? '.44' : '.2'} />
              ))}
            </g>
            <g className="outcome-orbit" style={{ animationDuration: `${item.duration}s`, animationDelay: `-${item.duration * item.angle / 360}s`, '--rest-angle': `${item.angle}deg` } as React.CSSProperties}>
              <path d="M 47.81 209 A 118 118 0 0 1 150 32" fill="none"
                stroke={`url(#${id}-trail)`} strokeWidth="4" strokeLinecap="round" />
              <circle className="outcome-spark" cx="150" cy="32" r="3.5" fill="#FFF6D6" filter={`url(#${id}-bloom)`} />
              <path className="outcome-spark" d="M150 22 V42 M140 32 H160" stroke="#FFF3C4" strokeWidth="1" opacity=".7" />
            </g>
          </svg>
          <span className="outcome-ring-content">
            <span className="outcome-ring-tag"><Icon size={14} aria-hidden />{item.tag}</span>
            <motion.span className="outcome-ring-number" aria-hidden>{display}</motion.span>
            <span className="outcome-ring-title">{item.label}</span>
          </span>
        </span>
        <span className="outcome-ring-subtitle">{item.subtitle}</span>
      </button>
    </motion.div>
  );
}

export function OutcomeCounters({ onExplore }: { onExplore: () => void }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const active = hovered ?? selected;

  return (
    <section id="career-outcomes" aria-labelledby="outcomes-heading" className="outcome-section">
      <header className="outcome-header">
        <p>Career Development Centre Outcomes</p>
        <h3 id="outcomes-heading">Empowering Global <em>Physiotherapy Careers</em></h3>
      </header>
      <div className="outcome-showcase" data-paused={paused || !!reduced}>
        <div className="outcome-rings">
          {outcomes.map((item, index) => (
            <Chronometer key={item.label} {...{ item, index }} highlighted={active === index}
              selected={selected === index} onEnter={() => setHovered(index)} onLeave={() => setHovered(null)}
              onSelect={() => setSelected(previous => previous === index ? null : index)} />
          ))}
        </div>
        <div className="outcome-details">
          {outcomes.map((item, index) => (
            <p key={item.label} data-highlighted={active === index || undefined}>{item.detail}</p>
          ))}
        </div>
        <div className="outcome-actions">
          <button type="button" className="outcome-cta" onClick={onExplore}>
            Explore Full Research &amp; CPD Page <ArrowUpRight size={18} aria-hidden />
          </button>
          {!reduced && <button type="button" className="outcome-pause" aria-label={paused ? 'Resume ring animation' : 'Pause ring animation'}
            aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play size={17} /> : <Pause size={17} />}</button>}
        </div>
      </div>
    </section>
  );
}
