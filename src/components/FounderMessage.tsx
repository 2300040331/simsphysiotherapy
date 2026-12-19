import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, Cross, Orbit, ShieldCheck, Sprout } from 'lucide-react';
import { FOUNDER_DATA as founder } from '../data/simsData';
import './FounderMessage.css';
import { CINEMATIC_EASE, CINEMATIC_VIEWPORT, useMotionDistance } from './MotionPrimitives';

const items = [
  { icon: Sprout, title: '1978 · Founding Vision', body: 'Late Ln. B.R. Prasad’s undaunted dedication starting as an ITI Diesel Mechanic before founding Indian & Asian ITI.' },
  { icon: Cross, title: 'Healthcare Expansion', body: 'Launching SIMS Nursing Institute as the foundational entry into healthcare education.' },
  { icon: ShieldCheck, title: 'Multidisciplinary Legacy', body: 'Shaping competent professionals across Pharmacy, Physiotherapy, Nursing, Education & Life Sciences.' },
  { icon: Award, title: 'Community Leadership', body: 'Serving as an active Lions Club leader and Vice Governor-elect, believing education is the truest foundation for a developed nation.' },
];
const wrap = (n: number) => (n % items.length + items.length) % items.length;

function Card({ i, position, tilt, reduced }: { i:number; position:MotionValue<number>; tilt:MotionValue<number>; reduced:boolean }) {
  const {icon:Icon, title, body} = items[i];
  const offset = useTransform(position, p => wrap(i - p + 2) - 2);
  const distance = useTransform(offset, v => Math.abs(v));
  const x = useTransform(offset, v => v * 107 + '%');
  const rotateY = useTransform(offset, [-1,0,1], [18,0,-18]);
  const scale = useTransform(distance, [0,1], [1.04,.92]);
  const z = useTransform(distance, [0,1], [0,-40]);
  const opacity = useTransform(distance, [0,1,1.5,1.95], [1,.65,.4,0]);
  const glow = useTransform(distance, [0,1], [1,0]);
  return <motion.article className="journey-card" style={{x, opacity, ...(reduced ? {} : {rotateY, scale, z, rotateX:tilt})}}>
    <motion.div aria-hidden className="journey-glint" style={{opacity:glow}} />
    <Rivets />
    <motion.div initial={reduced ? false : {opacity:0,y:18,x:i%2===0?-12:12}}
      whileInView={{opacity:1,y:0,x:0}} viewport={CINEMATIC_VIEWPORT}
      transition={{duration:reduced?0:.82,delay:reduced?0:(i%3)*.12,ease:CINEMATIC_EASE}}>
    <Icon aria-hidden className="mb-3 size-11 rounded-lg border border-gold/60 bg-white/10 p-2 text-[#E6C87E] shadow-md" />
    <h3 className="font-serif text-xs font-bold tracking-wide text-[#E6C87E] uppercase">{title}</h3>
    <p className="mt-2 text-[13px] leading-snug text-ivory/90">{body}</p>
    </motion.div>
  </motion.article>;
}

function Rivets() {
  return <span aria-hidden className="founder-rivets"><i/><i/><i/><i/></span>;
}

function Journey({reduced}: {reduced:boolean}) {
  const stage = useRef<HTMLDivElement>(null);
  const position = useMotionValue(0);
  const tilt = useSpring(0);
  const start = useRef(0);
  const target = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const [current, setCurrent] = useState(0);
  const step = () => (stage.current?.querySelector('article')?.offsetWidth || 240) * 1.07;
  function snap(value:number) {
    window.clearTimeout(timer.current);
    target.current = Math.round(value);
    setCurrent(wrap(target.current));
    position.stop();
    if (reduced) position.set(target.current);
    else animate(position, target.current, {type:'spring', stiffness:255, damping:29});
  }
  useEffect(() => {
    const node = stage.current!;
    function wheel(e:WheelEvent) {
      if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      position.stop();
      position.set(position.get() + e.deltaX / step());
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => snap(position.get()), 130);
    }
    node.addEventListener('wheel', wheel, {passive:false});
    return () => { window.clearTimeout(timer.current); node.removeEventListener('wheel', wheel); position.stop(); };
  }, [reduced, position]);

  return <div role="region" aria-roledescription="carousel" aria-label="Founder’s milestones"
    onKeyDown={e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        snap(target.current + (e.key === 'ArrowRight' ? 1 : -1));
      }
    }}>
    <div className="overflow-hidden">
      <div ref={stage} className="journey-stage" tabIndex={0} aria-label="Swipe or use left and right arrows">
        {items.map((item,i) => <Card key={item.title} {...{i, position, tilt, reduced}} />)}
        <motion.div aria-hidden className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
          style={{z:30}} drag="x" dragConstraints={{left:0,right:0}} dragElastic={reduced ? 0 : .025} dragMomentum={false}
          onDragStart={() => {
            window.clearTimeout(timer.current);
            position.stop();
            start.current = position.get();
          }}
          onDrag={(_,info) => {
            position.set(start.current - info.offset.x / step());
            if (!reduced) tilt.set(Math.max(-4, Math.min(4, info.offset.x / 22)));
          }}
          onDragEnd={(_,info) => {
            tilt.set(0);
            const velocity = Math.max(-900, Math.min(900, info.velocity.x));
            snap(start.current - (info.offset.x + velocity * .18) / step());
          }} />
      </div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.08] px-3 py-2 text-xs">
        <span className="size-2 rounded-full bg-gold motion-safe:animate-pulse" />{reduced ? 'Founder’s Journey' : '3D Spatial Mode Active'}
      </span>
      <span className="sr-only" aria-live="polite">{current+1} of 4 · {items[current].title}</span>
      <div className="flex items-center gap-2 text-[#E6C87E]">
        <button type="button" className="journey-nav" aria-label="Previous milestone" onClick={() => snap(target.current-1)}><ChevronLeft size={18}/></button>
        <Orbit aria-hidden size={24} strokeWidth={1.2} />
        <button type="button" className="journey-nav" aria-label="Next milestone" onClick={() => snap(target.current+1)}><ChevronRight size={18}/></button>
      </div>
    </div>
  </div>;
}

export function FounderMessage() {
  const reduced = !!useReducedMotion();
  const distance = useMotionDistance();
  const rotateX = useSpring(0, {stiffness:145, damping:26});
  const rotateY = useSpring(0, {stiffness:145, damping:26});
  const clamp = (v:number) => Math.max(-4, Math.min(4,v));
  return (
    <section aria-labelledby="founder-heading" className="founder-panel relative isolate mx-auto max-w-[1440px] overflow-hidden text-ivory sm:rounded-3xl">
      <svg aria-hidden className="pointer-events-none absolute inset-0 -z-10 size-full opacity-[.03]">
        <filter id="founder-grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" /></filter>
        <rect width="100%" height="100%" filter="url(#founder-grain)" />
      </svg>
      <div aria-hidden className="founder-dust">{Array.from({length:64}, (_,i) => (
        <i key={i} style={{left:(i*37%100)+'%', top:(50+17*Math.sin((i*37%100)*.075)+i*13%11)+'%', animationDelay:-i*.67+'s'}}/>
      ))}</div>
      <div className="mx-auto grid max-w-[1340px] items-center gap-12 px-5 py-12 sm:px-10 lg:grid-cols-[29%_minmax(0,1fr)] lg:gap-[6%] lg:py-16">
        <motion.figure initial={reduced?false:{opacity:0,x:-distance}} whileInView={{opacity:1,x:0}} viewport={CINEMATIC_VIEWPORT} transition={{duration:reduced?0:.82,ease:CINEMATIC_EASE}} className="relative mx-auto w-[68%] max-w-[295px] lg:w-[78%]"
          style={reduced ? {} : {transformPerspective:950, rotateX, rotateY, transformStyle:'preserve-3d'}}
          onPointerMove={e => {
            if (reduced || e.pointerType !== 'mouse') return;
            const rect = e.currentTarget.getBoundingClientRect();
            rotateX.set(clamp(4 - 8*(e.clientY-rect.top)/rect.height));
            rotateY.set(clamp(8*(e.clientX-rect.left)/rect.width-4));
          }}
          onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}>
          <div className="relative">
            <div className="founder-bezel">
              <div className="relative overflow-hidden border border-[#E6C87E]/65 bg-[#0F3D24] p-[6%]">
                <img src={founder.portrait} alt={founder.name} className="aspect-[3/4] w-full object-cover object-top ring-2 ring-[#E6C87E]/65" />
                <span className="founder-reflection" />
                <Rivets />
              </div>
            </div>
            <svg aria-hidden viewBox="0 0 340 240" className="pointer-events-none absolute bottom-0 -left-[20%] w-[140%] drop-shadow-md">
              <defs><linearGradient id="leaf-metal" x2=".8" y2="1"><stop stopColor="#F6E4B0"/><stop offset=".52" stopColor="#D2AC58"/><stop offset="1" stopColor="#8E6728"/></linearGradient></defs>
              {[1,-1].map(side => <g key={side} transform={side === 1 ? undefined : 'translate(340 0) scale(-1 1)'} fill="url(#leaf-metal)" stroke="#F0DC9E" strokeWidth=".7">
                <path d="M119 207 A150 150 0 0 1 36 29" stroke="url(#leaf-metal)" strokeWidth="3" fill="none"/>
                {Array.from({length:11}, (_,i) => (
                  <g key={i} transform={`rotate(${-59+i*7.6} 180 70)`}>
                    <path d="M30 70 Q12 65 12 44 Q29 51 30 70 M30 70 Q31 52 47 44 Q47 62 30 70"/>
                  </g>
                ))}
              </g>)}
            </svg>
          </div>
          <figcaption className="founder-plaque relative -mt-2 px-2 py-3 text-center">
            <strong className="block font-serif text-xl xl:text-2xl">{founder.name}</strong>
            <span className="block text-[11px]">{founder.role}</span>
          </figcaption>
        </motion.figure>
        <motion.div initial={reduced?false:{opacity:0,x:distance}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:"some"}} transition={{duration:reduced?0:.82,delay:reduced?0:.12,ease:CINEMATIC_EASE}} className="min-w-0">
          <h2 id="founder-heading"
            className="mb-5 flex items-center gap-3 font-serif text-xs! leading-4! font-semibold tracking-[0.2em] text-[#E6C87E] sm:whitespace-nowrap [&+blockquote]:mt-0">
            <motion.span aria-hidden className="h-px w-10 shrink-0 origin-left bg-linear-to-r from-transparent to-[#E6C87E]"
              initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }}
              viewport={CINEMATIC_VIEWPORT} transition={{ duration: .45, ease: 'easeOut' }} />
            <motion.span initial={reduced ? false : { opacity: 0 }} whileInView={{ opacity: 1 }}
              viewport={CINEMATIC_VIEWPORT} transition={{ duration: .4 }}>
              FOUNDER'S MESSAGE &amp; GUIDING PHILOSOPHY
            </motion.span>
          </h2>
          <blockquote className="founder-quote mt-6 mb-2 font-serif text-2xl leading-[1.22] font-semibold text-[#F4E1AC] md:text-[clamp(1.85rem,2.7vw,2.55rem)]">
            {founder.quote}
          </blockquote>
          <Journey reduced={reduced} />
        </motion.div>
      </div>
    </section>
  );
}

