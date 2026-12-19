import { motion, useReducedMotion, useSpring } from 'framer-motion';
import { FOUNDER_DATA as founder } from '../data/simsData';
import './FounderMessage.css';
import { CINEMATIC_EASE, CINEMATIC_VIEWPORT, useMotionDistance } from './MotionPrimitives';
import { CurvedImageCarousel, type CurvedGalleryItem } from './CurvedImageCarousel';

const items: CurvedGalleryItem[] = [
  { year: '1978', title: 'Founding Vision', description: 'Late Ln. B.R. Prasad began as an ITI Diesel Mechanic before founding Indian and Asian ITI.' },
  { title: 'Healthcare Expansion', description: 'He launched SIMS Nursing Institute, marking the group’s entry into healthcare education.' },
  { year: '1996', title: 'Physiotherapy Education', description: 'SIMS College of Physiotherapy opened as the first physiotherapy college in Andhra Pradesh.' },
  { title: 'Multidisciplinary Legacy', description: 'The group grew across Pharmacy, Physiotherapy, Nursing, Education and Life Sciences.' },
  { title: 'Community Leadership', description: 'As a Lions Club leader and Vice Governor-elect, he believed education was the foundation of a developed nation.' },
];

function Rivets() {
  return <span aria-hidden className="founder-rivets"><i/><i/><i/><i/></span>;
}

export function FounderMessage() {
  const reduced = !!useReducedMotion();
  const distance = useMotionDistance();
  const rotateX = useSpring(0, {stiffness:145, damping:26});
  const rotateY = useSpring(0, {stiffness:145, damping:26});
  const clamp = (v:number) => Math.max(-4, Math.min(4,v));
  return (
    <section aria-labelledby="founder-heading" className="overflow-hidden bg-ivory px-4 sm:px-6 lg:px-8">
      <div className="founder-panel relative isolate mx-auto max-w-[1280px] overflow-hidden text-ivory rounded-2xl sm:rounded-3xl">
      <svg aria-hidden className="pointer-events-none absolute inset-0 -z-10 size-full opacity-[.03]">
        <filter id="founder-grain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" /></filter>
        <rect width="100%" height="100%" filter="url(#founder-grain)" />
      </svg>
      <div aria-hidden className="founder-dust">{Array.from({length:64}, (_,i) => (
        <i key={i} style={{left:(i*37%100)+'%', top:(50+17*Math.sin((i*37%100)*.075)+i*13%11)+'%', animationDelay:-i*.67+'s'}}/>
      ))}</div>
      <div className="mx-auto grid max-w-[1280px] items-center gap-6 px-5 py-7 sm:px-8 lg:grid-cols-[29%_minmax(0,1fr)] lg:gap-[4%] lg:py-10">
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
              Founder’s Journey
            </motion.span>
          </h2>
          <blockquote className="founder-quote mt-6 mb-2 font-serif text-2xl leading-[1.22] font-semibold text-[#F4E1AC] md:text-[clamp(1.85rem,2.7vw,2.55rem)]">
            {founder.quote}
          </blockquote>
          <CurvedImageCarousel label="Founder’s Journey" items={items} textOnly />
        </motion.div>
      </div>
      </div>
    </section>
  );
}

