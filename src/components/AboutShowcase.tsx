import { motion, useTransform } from 'framer-motion';
import { Award, Landmark, Maximize2, Shield } from 'lucide-react';
import { INSTITUTION_DETAILS } from '../data/simsData';
import { SafeImage, usePointerPlane, useReducedMotion } from './MotionPrimitives';

export const clinicalGallery = [
  { src: '/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png', caption: 'Hands-On Physiotherapy Clinical Training at SIMS' },
  { src: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg', caption: 'B.R. Prasad Block — SIMS College of Physiotherapy Campus, Guntur' },
];

const parts = INSTITUTION_DETAILS.about.split(/(physiotherapy education|clinical training|research|over three decades)/gi);
const viewport = { once: true, amount: 'some' } as const;
const ease = [.2, .78, .2, 1] as const;

export function AboutShowcase({ onOpen }: { onOpen: () => void }) {
  const reduced = useReducedMotion();
  const plane = usePointerPlane(3);
  const magnet = usePointerPlane(6);
  const rotateX = useTransform(plane.y, n => -n);
  const nearX = useTransform(plane.x, n => n * 2.5);
  const nearY = useTransform(plane.y, n => n * 2);
  const farX = useTransform(plane.x, n => -n * 1.5);
  const farY = useTransform(plane.y, n => -n);

  return (
    <section id="about" className="ivory-subtle-grain py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="about-showcase relative isolate grid items-center overflow-hidden rounded-3xl border border-[#E6C87E]/45 text-[#FAF8F3]">
          <Shield aria-hidden strokeWidth={0.35} className="pointer-events-none absolute -bottom-24 -left-16 -z-10 size-80 text-[#E6C87E] opacity-[.09]" />
          <div className="min-w-0">
            <motion.div aria-hidden className="mb-6 h-[3px] w-16 origin-left rounded-full bg-gradient-to-r from-[#F4E1AC] to-[#C9A452]"
              initial={reduced ? false : {scaleX:0}} whileInView={{scaleX:1}} viewport={viewport}
              transition={{duration:reduced ? 0 : .7, ease}} />
            <motion.h2 initial={reduced ? false : "hidden"} whileInView="shown" viewport={viewport} className="overflow-hidden font-serif font-semibold tracking-tight">
              <motion.span className="block pb-[.14em]"
                variants={{
                  hidden:{y:'100%', opacity:0, filter:'blur(4px)'},
                  shown:{y:'0%', opacity:1, filter:'blur(0px)'}
                }}
                transition={{duration:reduced ? 0 : .8, ease}}>
                About SIMS College of <span className="text-[#F0DC9E]">Physiotherapy</span>
              </motion.span>
            </motion.h2>
            <p className="mt-4 text-base leading-[1.8] text-[#FAF8F3]/85 sm:text-lg">
              {parts.map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)}
            </p>
          </div>

          <div {...plane.events} className="relative min-w-0">
            <motion.div className="clinical-frame relative" style={plane.enabled ? {
              transformPerspective:1200, rotateX, rotateY:plane.x
            } : {}}>
              <button type="button" onClick={onOpen} aria-label="View SIMS clinical training photograph"
                className="clinical-trigger relative block w-full rounded-[inherit]">
                <motion.span className="block aspect-[856/591] overflow-hidden rounded-[inherit]"
                  initial={reduced ? false : {clipPath:'inset(0 100% 0 0 round 20px)'}}
                  whileInView={{clipPath:'inset(0 0% 0 0 round 20px)'}} viewport={viewport}
                  transition={{duration:reduced ? 0 : .92, ease}}>
                  <motion.span className="block size-full" initial={reduced ? false : {scale:1.08}}
                    whileInView={{scale:1}} viewport={viewport} transition={{duration:reduced ? 0 : 1.7, ease}}>
                    <SafeImage src={clinicalGallery[0].src} alt="Hands-on physiotherapy clinical training at SIMS"
                      className="size-full object-cover" />
                  </motion.span>
                </motion.span>
                <span {...magnet.events} className="absolute bottom-1 right-1 grid size-14 place-items-center">
                  <motion.span className="clinical-expand grid size-11 place-items-center rounded-full"
                    style={magnet.enabled ? {x:magnet.x,y:magnet.y} : {}}>
                    <Maximize2 size={18} />
                  </motion.span>
                </span>
              </button>
            </motion.div>
            <motion.span aria-hidden className="clinical-badge -top-5"
              style={plane.enabled ? {x:nearX, y:nearY} : {}}>
              <Award size={19} />3+ Decades
            </motion.span>
            <motion.span aria-hidden className="clinical-badge -bottom-5"
              style={plane.enabled ? {x:farX,y:farY} : {}}>
              <Landmark size={18} />Dr. NTR UHS Affiliated
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
