import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useInView, useReducedMotion, useMotionValue } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play, Stethoscope, Hospital, Dumbbell, Flower2,
  PersonStanding, Monitor, Ribbon, Activity, GraduationCap, Landmark } from 'lucide-react';
import './careers.css';

const paths = [
  ['Private practice', 'Treat patients one-to-one in a private physiotherapy clinic.', Stethoscope, '#19b89e', '#006658'],
  ['Hospital consulting', 'Plan recovery with teams in multi-speciality hospitals.', Hospital, '#559ded', '#24499b'],
  ['Strength & conditioning', 'Design training programmes that build strength and endurance.', Dumbbell, '#ff9860', '#bf4626'],
  ['Women’s health', 'Support pelvic health and recovery after childbirth.', Flower2, '#ed729d', '#a22362'],
  ['Geriatric rehabilitation', 'Help older adults move confidently and stay independent.', PersonStanding, '#a384ed', '#5436a5'],
  ['Ergonomics', 'Adapt workstations and daily tasks to reduce physical strain.', Monitor, '#26bad3', '#046084'],
  ['Oncology rehabilitation', 'Help people regain mobility during and after cancer care.', Ribbon, '#dc6479', '#9a2240'],
  ['Speciality clinics', 'Focus on stroke recovery, spine care or robotic rehabilitation.', Activity, '#68bc77', '#167042'],
  ['Teaching', 'Guide future physiotherapists as a tutor or professor.', GraduationCap, '#7887ec', '#403997'],
  ['Academic Dean', 'Lead faculty teams and shape physiotherapy education.', Landmark, '#eab957', '#996319'],
] as const;

const last = paths.length - 1;
const interval = 2000;
const number = (i: number) => String(i + 1).padStart(2, '0');

export default function CareerPathways() {
  const viewport = useRef<HTMLDivElement>(null);
  const visible = useInView(viewport);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [explore, setExplore] = useState(false);
  const progress = useMotionValue(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const playing = !paused && !reduced && active < last;

  // Keep the line and the active item on one clock, retaining partial steps on pause.
  useEffect(() => {
    if (!visible || !playing || hover !== null) return;
    let frame: number;
    let previous = performance.now();
    function tick(now: number) {
      const step = Math.min(last, progress.get() * last + Math.max(0, now - previous) / interval);
      previous = now;
      progress.set(step / last);
      setActive(Math.floor(step));
      if (step < last) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, playing, hover, progress]);

  function center(i: number) {
    const box = viewport.current!;
    const item = box.querySelectorAll('li')[i];
    box.scrollTo({
      left: item.offsetLeft + (item.offsetWidth - box.clientWidth) / 2,
      top: item.offsetTop + (item.offsetHeight - box.clientHeight) / 2,
      behavior: reduced ? 'instant' : 'smooth',
    });
  }
  useEffect(() => { center(active); }, [active, reduced]);

  function browse() {
    setExplore(true);
    setPaused(true);
  }
  function select(i: number) {
    browse();
    progress.set(i / last);
    setActive(i);
    if (active === i) center(i);
  }

  return (
    <section className="careers py-14 md:py-20" aria-labelledby="career-heading">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold tracking-[.2em] text-[#C5A85C]">CAREER PATHWAYS</p>
            <h2 id="career-heading" className="mt-3 font-serif text-4xl font-semibold md:text-5xl">From campus to a thriving career</h2>
            <p className="mt-3 leading-relaxed text-[#3D4440]">Discover 10 rewarding physiotherapy specializations after your BPT or MPT.</p>
          </div>
          <div className="career-controls flex items-center gap-2">
            <span className="mr-2 text-sm font-bold tabular-nums">{number(active)} / 10</span>
            <button aria-label="Previous pathway" disabled={!active} onClick={() => select(active - 1)}><ArrowLeft /></button>
            {!reduced && <button className="bg-[#1A4331] text-white" aria-label={playing ? 'Pause timeline' : 'Play timeline'}
              onClick={() => {
                if (active === last) { select(0); setExplore(false); }
                setPaused(playing);
              }}>{playing ? <Pause /> : <Play />}</button>}
            <button aria-label="Next pathway" disabled={active === last} onClick={() => select(active + 1)}><ArrowRight /></button>
          </div>
        </div>
        <div ref={viewport} className="career-window" onWheel={e => { if (e.deltaX || e.currentTarget.scrollHeight > e.currentTarget.clientHeight) browse(); }}
          onTouchMove={browse} onPointerLeave={() => setHover(null)}
          onPointerDown={e => {
            if (e.pointerType === 'mouse') drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
          }}
          onPointerMove={e => {
            const d = drag.current;
            if (!d || !e.buttons || Math.abs(d.x - e.clientX) < 5) return;
            if (!d.moved) {
              setHover(null);
              d.moved = true;
              browse();
              e.currentTarget.setPointerCapture(e.pointerId);
            }
            e.currentTarget.scrollLeft = d.left + d.x - e.clientX;
          }}
          onPointerUp={() => drag.current = null} onPointerCancel={() => drag.current = null}>
          <div className="career-list">
            <div aria-hidden className="career-track"><motion.div style={{ '--fill': progress } as CSSProperties} /></div>
            <ol>{paths.map(([title, body, Icon, light, dark], i) => {
              const shown = reduced || explore || (visible && i <= active) || hover === i;
              return <li key={title} style={{ '--light': light, '--dark': dark } as CSSProperties}
                data-active={active === i} data-shown={!!shown} data-hover={hover === i}
                onPointerLeave={() => setHover(null)}>
                <div className="career-stem" />
                <button className="career-node" aria-label={number(i) + ' ' + title} aria-current={active === i ? 'step' : undefined}
                  onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(i); }}
                  onFocus={e => { if (e.target.matches(':focus-visible')) select(i); }}
                  onClick={() => select(i)}><Icon size={26} strokeWidth={1.8} /></button>
                <motion.div className="career-entry" initial={false}
                  animate={shown ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: i % 2 ? -16 : 16, filter: 'blur(6px)' }}
                  transition={{ duration: reduced ? 0 : .62, ease: [.22, 1, .36, 1] }}
                  onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(i); }}>
                  <article>
                    <div className="flex items-center gap-3">
                      <span className="text-3xl font-extrabold tracking-tight" style={{ color: dark }}>{number(i)}</span>
                      <h3 className="font-serif text-[22px] font-bold leading-tight">{title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#3D4440]">{body}</p>
                  </article>
                </motion.div>
              </li>;
            })}
            </ol></div>
        </div>
        <div className="flex justify-center">
          {paths.map(([title], i) => <button key={title} className="career-dot" aria-label={'Go to ' + number(i) + ' ' + title}
            aria-current={active === i ? 'step' : undefined} onClick={() => select(i)} />)}
        </div>
      </div>
    </section>
  );
}
