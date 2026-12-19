import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Stethoscope, Hospital, Dumbbell, Flower2,
  PersonStanding, Monitor, Ribbon, Activity, GraduationCap, Landmark } from 'lucide-react';
import './careers.css';

const paths = [
  ['Private practice', 'Treat patients one-to-one in a private physiotherapy clinic.', Stethoscope, '#D2AC58', '#0F3D24'],
  ['Hospital consulting', 'Plan recovery with teams in multi-speciality hospitals.', Hospital, '#D2AC58', '#0F3D24'],
  ['Strength & conditioning', 'Design training programmes that build strength and endurance.', Dumbbell, '#D2AC58', '#0F3D24'],
  ['Women’s health', 'Support pelvic health and recovery after childbirth.', Flower2, '#D2AC58', '#0F3D24'],
  ['Geriatric rehabilitation', 'Help older adults move confidently and stay independent.', PersonStanding, '#D2AC58', '#0F3D24'],
  ['Ergonomics', 'Adapt workstations and daily tasks to reduce physical strain.', Monitor, '#D2AC58', '#0F3D24'],
  ['Oncology rehabilitation', 'Help people regain mobility during and after cancer care.', Ribbon, '#D2AC58', '#0F3D24'],
  ['Speciality clinics', 'Focus on stroke recovery, spine care or robotic rehabilitation.', Activity, '#D2AC58', '#0F3D24'],
  ['Teaching', 'Guide future physiotherapists as a tutor or professor.', GraduationCap, '#D2AC58', '#0F3D24'],
  ['Academic Dean', 'Lead faculty teams and shape physiotherapy education.', Landmark, '#D2AC58', '#0F3D24'],
] as const;

// Adjacent copies let the viewport cross either end without scrolling backwards.
const sequence = [...paths, ...paths, ...paths];
const number = (i: number) => String(i + 1).padStart(2, '0');

export default function CareerPathways() {
  const viewport = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const jump = useRef<(index: number) => void>(() => {});
  const select = (index: number) => jump.current(index);

  useLayoutEffect(() => {
    const box = viewport.current!;
    const cards = box.querySelectorAll('li');
    const first = cards[paths.length];
    const next = cards[paths.length * 2];
    let axis: 'scrollLeft' | 'scrollTop' = 'scrollLeft';
    let start = 0, lap = 0, position = 0, written = 0, current = 0;
    let frame: number;
    let previous = performance.now();
    const drag = { x: 0, id: -1 };

    function draw() {
      if (!lap) return;
      // Keep subpixel progress separate from the browser's rounded scroll offset.
      position = ((position % lap) + lap) % lap;
      box[axis] = start + position;
      written = box[axis];
      const index = Math.round(position * paths.length / lap) % paths.length;
      if (current !== index) {
        current = index;
        setActive(index);
      }
    }
    function measure() {
      const fraction = lap ? position / lap : 0;
      const vertical = next.offsetTop !== first.offsetTop;
      axis = vertical ? 'scrollTop' : 'scrollLeft';
      lap = vertical ? next.offsetTop - first.offsetTop : next.offsetLeft - first.offsetLeft;
      start = vertical ? first.offsetTop + (first.offsetHeight - box.clientHeight) / 2
        : first.offsetLeft + (first.offsetWidth - box.clientWidth) / 2;
      position = fraction * lap;
      draw();
    }
    function tick(now: number) {
      const elapsed = Math.min(64, now - previous);
      previous = now;
      // Incorporate native trackpad/touch scrolling without stopping autoplay.
      position += box[axis] - written + elapsed * (reduced ? .035 : .052);
      draw();
      frame = requestAnimationFrame(tick);
    }
    jump.current = index => {
      position = index * lap / paths.length;
      draw();
    };
    function press(e: PointerEvent) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag.x = e.clientX;
      drag.id = e.pointerId;
    }
    function move(e: PointerEvent) {
      if (e.pointerId !== drag.id || !e.buttons || axis !== 'scrollLeft') return;
      if (!box.hasPointerCapture(e.pointerId)) {
        if (Math.abs(drag.x - e.clientX) < 5) return;
        box.setPointerCapture(e.pointerId);
      }
      position += drag.x - e.clientX;
      drag.x = e.clientX;
      draw();
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(first);
    box.addEventListener('pointerdown', press);
    box.addEventListener('pointermove', move);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      box.removeEventListener('pointerdown', press);
      box.removeEventListener('pointermove', move);
    };
  }, [reduced]);

  return (
    <section className="careers py-14 md:py-20" aria-labelledby="career-heading">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold tracking-[.2em] text-[#0F3D24]">CAREER PATHWAYS</p>
            <h2 id="career-heading" className="mt-3 font-serif text-4xl font-semibold md:text-5xl">From campus to a thriving career</h2>
            <p className="mt-3 leading-relaxed text-[#36453C]">Discover 10 rewarding physiotherapy specializations after your BPT or MPT.</p>
          </div>
          <span className="text-sm font-bold tabular-nums">{number(active)} / 10</span>
        </div>
        <div ref={viewport} className="career-window" onPointerLeave={() => setHover(null)}>
          <div className="career-list">
            <div aria-hidden className="career-track"><div style={{ '--fill': 1 } as CSSProperties} /></div>
            <ol>{sequence.map(([title, body, Icon, light, dark], index) => {
              const i = index % paths.length;
              const duplicate = index < paths.length || index >= paths.length * 2;
              return <li key={index} aria-hidden={duplicate || undefined} style={{ '--light': light, '--dark': dark } as CSSProperties}
                data-active={active === i} data-shown="true" data-hover={hover === i}
                onPointerLeave={() => setHover(null)}>
                <div className="career-stem" />
                <button tabIndex={duplicate ? -1 : 0} className="career-node" aria-label={number(i) + ' ' + title} aria-current={active === i ? 'step' : undefined}
                  onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(i); }}
                  onFocus={e => { if (e.target.matches(':focus-visible')) select(i); }}
                  onClick={() => select(i)}><Icon size={26} strokeWidth={1.8} /></button>
                <div className="career-entry"
                  onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(i); }}>
                  <article>
                    <div className="flex items-center gap-3">
                      <span className="text-3xl font-extrabold tracking-tight" style={{ color: dark }}>{number(i)}</span>
                      <h3 className="font-serif text-[22px] font-bold leading-tight">{title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#36453C]">{body}</p>
                  </article>
                </div>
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
