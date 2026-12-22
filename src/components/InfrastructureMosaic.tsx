import { useId, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useScroll, useTransform } from 'framer-motion';
import { Check, Maximize2 } from 'lucide-react';
import { FACILITIES } from '../data/simsData';
import { LightboxImage, SafeImage, useReducedMotion } from './MotionPrimitives';
import './InfrastructureMosaic.css';
import { useNativeContent } from '../lib/useNativeContent';

const ease = [0.22, 1, 0.36, 1] as const;
// Image order follows the archive. These indices associate each photo with its related highlight.
const photoHighlights: Record<string, number[]> = {
  opd: [0, 1],
  electrotherapy: [0, 3, 1, 2],
  exercise: [0, 1, 2, 1],
  anatomy: [0, 1, 3],
  library: [2, 0, 2, 3, 1],
};

export function InfrastructureMosaic({ onOpenLightbox }: {
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}) {
  const native = useNativeContent('infrastructure');
  const facilities = Array.isArray(native.facilities) ? native.facilities as typeof FACILITIES : FACILITIES;
  const [active, setActive] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const section = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const leftY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const rightY = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const facility = facilities[Math.min(active, facilities.length - 1)] ?? FACILITIES[0];
  const titleBreak = facility.title.lastIndexOf(' ');
  const links = photoHighlights[facility.id] || [];
  const split = Math.min(2, Math.ceil(facility.images.length / 2));

  function photo(index: number, side: 'left' | 'right') {
    const image = facility.images[index];
    return (
      <motion.button key={image.src} type="button" className="lab-mosaic-photo"
        aria-label={`Expand photo: ${image.caption}`}
        data-highlighted={hoveredIndex === links[index] || undefined}
        onPointerEnter={() => setHoveredIndex(links[index])} onPointerLeave={() => setHoveredIndex(null)}
        onFocus={() => setHoveredIndex(links[index])} onBlur={() => setHoveredIndex(null)}
        onClick={() => onOpenLightbox(facility.images, index)}
        variants={{
          hidden: { opacity: reduced ? 1 : 0, x: reduced ? 0 : side === 'left' ? 36 : -36 },
          shown: { opacity: 1, x: 0, transition: { duration: reduced ? 0 : .55, delay: reduced ? 0 : .1 + (index % 2) * .06, ease } },
        }}>
        <motion.span className="lab-mosaic-image-wrap"
          animate={{ scale: !reduced && hoveredIndex === links[index] ? 1.03 : 1 }}
          transition={{ duration: .3, ease }}>
          <SafeImage src={image.src} alt={image.caption} loading="lazy" decoding="async" />
        </motion.span>
        <span className="lab-mosaic-caption">{image.caption}</span>
        <Maximize2 className="lab-mosaic-expand" size={16} aria-hidden />
      </motion.button>
    );
  }

  return (
    <div ref={section} className="lab-mosaic">
      <LayoutGroup id={id}>
        <div className="lab-mosaic-tabs" role="tablist" aria-label="Infrastructure and labs">
                {facilities.map((item, index) => (
            <button key={item.id} ref={el => { tabRefs.current[index] = el; }}
              type="button" role="tab" id={`${id}-tab-${index}`}
              aria-selected={active === index} aria-controls={`${id}-panel`}
              tabIndex={active === index ? 0 : -1}
              className="lab-mosaic-tab"
              onClick={() => { setActive(index); setHoveredIndex(null); }}
              onKeyDown={e => {
                let next = index;
                if (e.key === 'ArrowRight') next = (index + 1) % facilities.length;
                else if (e.key === 'ArrowLeft') next = (index - 1 + facilities.length) % facilities.length;
                else if (e.key === 'Home') next = 0;
                else if (e.key === 'End') next = facilities.length - 1;
                else return;
                e.preventDefault();
                setActive(next);
                setHoveredIndex(null);
                tabRefs.current[next]?.focus();
                tabRefs.current[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
              }}>
              {active === index && <motion.span className="lab-mosaic-active" layoutId="activeLabPill"
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 340, damping: 30 }} />}
              <span>{item.title}</span>
            </button>
          ))}
        </div>
        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`}>
          <AnimatePresence mode="wait">
            <motion.div key={facility.id} className="lab-mosaic-stage"
              initial="hidden" exit="exit"
              whileInView="shown" viewport={{ once: false, amount: .12 }}
              variants={{ hidden: {}, shown: {}, exit: { opacity: 0, transition: { duration: .15 } } }}>
              <motion.div className="lab-mosaic-copy"
                variants={{ hidden: { opacity: 0, y: reduced ? 0 : 16 }, shown: { opacity: 1, y: 0 } }}
                transition={{ duration: reduced ? 0 : .45, ease }}>
                <span className="lab-mosaic-rule" aria-hidden />
                <p className="lab-mosaic-eyebrow">{facility.kicker}</p>
                <h2>{facility.title.slice(0, titleBreak + 1)}<em>{facility.title.slice(titleBreak + 1)}</em></h2>
                <p className="lab-mosaic-description">{facility.description}</p>
                <ul>
                  {facility.highlights.map((highlight, index) => (
                    <li key={highlight} data-highlighted={hoveredIndex === index || undefined}>
                      {links.includes(index) ? (
                        <button type="button" onPointerEnter={() => setHoveredIndex(index)}
                          onPointerLeave={() => setHoveredIndex(null)} onFocus={() => setHoveredIndex(index)}
                          onBlur={() => setHoveredIndex(null)} onClick={() => onOpenLightbox(facility.images, links.indexOf(index))}>
                          <Check size={18} aria-hidden /> <span>{highlight}</span>
                        </button>
                      ) : <span className="lab-mosaic-static-bullet"><Check size={18} aria-hidden />{highlight}</span>}
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div className="lab-mosaic-photos lab-mosaic-left" style={{ y: reduced ? 0 : leftY }}
                variants={{ hidden: {}, shown: {} }}>
                {facility.images.slice(0, split).map((_, index) => photo(index, 'left'))}
              </motion.div>
              <motion.div className="lab-mosaic-photos lab-mosaic-right" style={{ y: reduced ? 0 : rightY }}
                variants={{ hidden: {}, shown: {} }}>
                {facility.images.slice(split).map((_, index) => photo(index + split, 'right'))}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </LayoutGroup>
    </div>
  );
}
