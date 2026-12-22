import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Stethoscope, Hospital, Dumbbell, Flower2,
  PersonStanding, Monitor, Ribbon, Activity, GraduationCap, Landmark, Pause, Play } from 'lucide-react';
import './careers.css';
import { Reveal, GoldRule, CINEMATIC_EASE } from './MotionPrimitives';
import { useSectionContent } from '../lib/useNativeContent';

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

const number = (i: number) => String(i + 1).padStart(2, '0');

export default function CareerPathways() {
  const content = useSectionContent('home', 'career_timeline');
  const careerPaths = Array.isArray(content.paths) ? content.paths as Array<{ title?: string; body?: string }> : [];
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cycle = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // CSS owns the movement. Read its progress only to highlight the card
  // closest to the centre, without driving layout or scroll offsets.
  useEffect(() => {
    const box = viewport.current;
    const rail = track.current;
    const lap = cycle.current;
    if (!box || !rail || !lap) return;
    let width = lap.offsetWidth;
    let windowWidth = box.clientWidth;
    let onScreen = true;
    function measure() {
      width = lap!.offsetWidth;
      windowWidth = box!.clientWidth;
    }
    function update() {
      if (!onScreen || !width) return;
      const animation = rail!.getAnimations?.()[0];
      const progress = animation?.effect?.getComputedTiming().progress ?? 0;
      const step = width / paths.length;
      const center = progress * width + windowWidth / 2;
      const next = Math.floor(center / step) % paths.length;
      setActive(previous => previous === next ? previous : next);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(lap);
    const visibility = new IntersectionObserver(entries => {
      onScreen = entries.some(entry => entry.isIntersecting);
      if (onScreen) update();
    });
    visibility.observe(box);
    update();
    const interval = window.setInterval(update, 150);
    return () => {
      observer.disconnect();
      visibility.disconnect();
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section className="careers py-14 md:py-20" aria-labelledby="career-heading">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <GoldRule className="mb-3" /><p className="text-xs font-bold tracking-[.2em] text-[#0F3D24]">CAREER PATHWAYS</p>
            <h2 id="career-heading" className="mt-3 font-serif text-4xl font-semibold md:text-5xl">From campus to a <em>thriving career</em></h2>
            <p className="mt-3 leading-relaxed text-[#36453C]">Discover 10 rewarding physiotherapy specializations after your BPT or MPT.</p>
          </div>
          <span aria-hidden="true" className="text-sm font-bold tabular-nums">{number(active)} / 10</span>
        </Reveal>
        <motion.div initial={reduced ? false : {opacity:0,y:20}} whileInView={{opacity:1,y:0}}
          viewport={{once:true,amount:'some'}} transition={{duration:reduced?0:.82,ease:CINEMATIC_EASE}}>
          <div ref={viewport} className="career-window" data-paused={paused}>
            <div ref={track} className="career-list">
              <div aria-hidden="true" className="career-track" />
              {[0, 1].map(copy => (
                <ol key={copy} ref={copy === 0 ? cycle : undefined} className="career-cycle" aria-hidden={copy === 1 || undefined}>
                  {paths.map(([title, body, Icon, light, dark], i) => (
                    <li key={title} style={{'--light':light,'--dark':dark} as CSSProperties}
                      data-active={active === i}>
                      <div className="career-stem" aria-hidden="true" />
                      <span className="career-node" aria-hidden="true"><Icon size={26} strokeWidth={1.8} /></span>
                      <div className="career-entry">
                        <article>
                          <div className="flex items-center gap-3">
                            <span className="font-serif text-3xl font-bold tracking-tight" style={{color:dark}}>{number(i)}</span>
                            <h3 className="font-serif text-[22px] font-bold leading-tight">{careerPaths[i]?.title || title}</h3>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#36453C]">{careerPaths[i]?.body || body}</p>
                        </article>
                      </div>
                    </li>
                  ))}
                </ol>
              ))}
            </div>
            <button type="button" className="auto-motion-toggle" aria-pressed={paused}
              aria-label={paused ? 'Resume career timeline' : 'Pause career timeline'}
              onClick={() => setPaused(value => !value)}>
              {paused ? <Play size={15} /> : <Pause size={15} />}
              {paused ? 'Resume' : 'Pause'}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
