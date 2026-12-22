import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, Award, Landmark, Maximize2 } from 'lucide-react';
import { INSTITUTION_DETAILS } from '../data/simsData';
import { SafeImage } from './MotionPrimitives';
import './AboutShowcase.css';
import { useSectionContent } from '../lib/useNativeContent';

// Preserve the gallery's identity and the existing clinical lightbox in App.tsx.
export const clinicalGallery = [
  {
    src: '/assets/sims/physio/3a3c125899d4b4ee76e8e545cd6c8c9d.png',
    caption: 'Hands-On Physiotherapy Clinical Training at SIMS',
  },
  {
    src: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg',
    caption: 'B.R. Prasad Block — SIMS College of Physiotherapy Campus, Guntur',
  },
];

// Highlight the original words without changing any of the institutional copy.
const ease = [0.22, 1, 0.36, 1] as const;
const depthSpring = { stiffness: 100, damping: 24, mass: 0.85 };
const lensSpring = { stiffness: 145, damping: 23, mass: 0.7 };
const badges = [
  { icon: Award, label: 'BPT & MPT Programs' },
  { icon: Landmark, label: 'Hands-On Hospital Training' },
] as const;

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
    const sync = () => setFine(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  return fine;
}

const clampUnit = (value: number) => Math.max(-1, Math.min(1, value));

export function AboutShowcase({ onOpen }: { onOpen: () => void }) {
  const cms = useSectionContent('home', 'about_showcase');
  const body = typeof cms.body === 'string' ? cms.body : INSTITUTION_DETAILS.about;
  const copyParts = body.split(/(physiotherapy education, clinical training & research|over three decades)/gi);
  const displayTitle = typeof cms.displayTitle === 'string' ? cms.displayTitle : 'About SIMS College|of Physiotherapy';
  const titleParts = displayTitle.split('|');
  const photo = typeof cms.image === 'string' ? cms.image : clinicalGallery[0].src;
  const photoAlt = typeof cms.imageAlt === 'string' ? cms.imageAlt : 'SIMS instructor demonstrating manual physiotherapy while students observe';
  const badgeLabels = Array.isArray(cms.badges) ? cms.badges.filter((item): item is string => typeof item === 'string') : badges.map(item => item.label);
  const section = useRef<HTMLElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const focal = useRef<HTMLDivElement>(null);
  const entered = useInView(section, { once: true, amount: 0.15 });
  const onScreen = useInView(section, { amount: 'some' });
  const reduced = !!useReducedMotion();
  const fine = useFinePointer();
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const show = entered || reduced || keyboardFocus;
  const instant = reduced || keyboardFocus;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const magneticX = useMotionValue(0);
  const magneticY = useMotionValue(0);
  const smoothX = useSpring(pointerX, depthSpring);
  const smoothY = useSpring(pointerY, depthSpring);
  const photoX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const photoY = useTransform(smoothY, [-1, 1], [-4, 4]);
  const textX = useTransform(smoothX, [-1, 1], [-9, 9]);
  const textY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const lensX = useSpring(magneticX, lensSpring);
  const lensY = useSpring(magneticY, lensSpring);

  const { scrollYProgress } = useScroll({
    target: visual,
    offset: ['start end', 'end start'],
  });
  const scrollDepth = useTransform(scrollYProgress, [0, 1], [8, -8]);

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
    magneticX.set(0);
    magneticY.set(0);
  };

  const movePointer = (event: PointerEvent<HTMLElement>) => {
    if (!fine || reduced || !onScreen || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    pointerX.set(clampUnit((event.clientX - bounds.left) / bounds.width * 2 - 1));
    pointerY.set(clampUnit((event.clientY - bounds.top) / bounds.height * 2 - 1));

    // A bounded magnetic pull towards the pointer, relative to the actual
    // hands-on-therapy focal point rather than the viewport or a fixed pixel.
    const anchor = focal.current?.getBoundingClientRect();
    if (anchor) {
      const dx = event.clientX - (anchor.left + anchor.width / 2);
      const dy = event.clientY - (anchor.top + anchor.height / 2);
      magneticX.set(Math.tanh(dx / 180) * 18);
      magneticY.set(Math.tanh(dy / 150) * 14);
    }
  };

  useEffect(() => {
    if (reduced || !fine || !onScreen) {
      pointerX.set(0);
      pointerY.set(0);
      magneticX.set(0);
      magneticY.set(0);
    }
  }, [fine, reduced, onScreen, pointerX, pointerY, magneticX, magneticY]);

  const timing = (delay: number, duration: number) => ({
    delay: instant ? 0 : delay,
    duration: instant ? 0 : duration,
    ease,
  });
  const reveal = (delay: number, duration = 0.48) => ({
    initial: reduced ? (false as const) : { opacity: 0, y: 24 },
    animate: show ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: timing(delay, duration),
  });

  const explore = () => {
    const next = section.current?.nextElementSibling;
    if (next instanceof HTMLElement) {
      next.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="about"
      ref={section}
      className="sims-cinematic-about"
      aria-labelledby="sims-about-title"
      data-in-view={onScreen ? 'true' : 'false'}
      onPointerMove={movePointer}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
      onFocusCapture={() => setKeyboardFocus(true)}
    >
      {/* Stage 1 — the full-bleed emerald canvas. */}
      <motion.div
        className="sims-cinematic-about__atmosphere"
        aria-hidden="true"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={timing(0, 0.4)}
      />

      {/* Stage 2 — legible foreground, arriving before the photograph. */}
      <motion.div
        className="sims-cinematic-about__copy"
        style={!reduced && fine ? { x: textX, y: textY } : undefined}
      >
        <motion.div
          className="sims-cinematic-about__accent"
          aria-hidden="true"
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: show ? 1 : 0 }}
          transition={timing(0, 0.4)}
        />
        <h2 id="sims-about-title" className="sims-cinematic-about__title">
          <span className="sims-cinematic-about__line-mask">
            <motion.span {...reveal(0.2)} className="sims-cinematic-about__line">
              {titleParts[0]}
            </motion.span>
          </span>{' '}
          <span className="sims-cinematic-about__line-mask">
            <motion.span {...reveal(0.32)} className="sims-cinematic-about__line">
              <span className="sims-cinematic-about__gold">{titleParts[1] || ''}</span>
            </motion.span>
          </span>
        </h2>
        <motion.p {...reveal(0.54, 0.43)} className="sims-cinematic-about__paragraph">
          {copyParts.map((part, i) =>
            i % 2 ? <strong key={i}>{part}</strong> : part,
          )}
        </motion.p>

        {/* Stage 4 — staggered gold-accented credentials. */}
        <div className="sims-cinematic-about__badges">
          {badgeLabels.map((label, i) => {
            const Icon = badges[i % badges.length]!.icon;
            return (
            <motion.span
              key={label}
              className="sims-cinematic-about__badge"
              initial={reduced ? false : { y: 18, opacity: 0 }}
              animate={show ? { y: 0, opacity: 1 } : { y: 18, opacity: 0 }}
              transition={instant ? { duration: 0 } : {
                y: { type: 'spring', stiffness: 170, damping: 20, delay: 1.3 + 0.11 * i },
                opacity: { duration: 0.32, delay: 1.3 + 0.11 * i },
              }}
            >
              <Icon aria-hidden="true" size={18} strokeWidth={1.65} />
              <span>{label}</span>
            </motion.span>
            );
          })}
        </div>
      </motion.div>

      {/* Stage 3 — seamless clinical photo with independent parallax and zoom. */}
      <div ref={visual} className="sims-cinematic-about__visual">
        <motion.div
          className="sims-cinematic-about__reveal"
          initial={reduced ? false : { opacity: 0, clipPath: 'inset(0 25% 0 0)' }}
          animate={show ? { opacity: 1, clipPath: 'inset(0 0% 0 0)' } : { opacity: 0, clipPath: 'inset(0 25% 0 0)' }}
          transition={timing(0.8, 0.7)}
        >
          <motion.div
            className="sims-cinematic-about__depth"
            style={!reduced ? { x: fine ? photoX : 0, y: fine ? photoY : scrollDepth } : undefined}
          >
            <motion.div
              className="sims-cinematic-about__photo-plane"
              initial={reduced ? false : { scale: 1.06 }}
              animate={{ scale: show ? 1 : 1.06 }}
              transition={timing(0.8, 0.7)}
            >
              <SafeImage
                src={photo}
                alt={photoAlt}
                width={856}
                height={591}
                decoding="async"
                className="sims-cinematic-about__image"
              />

              {/* The center is measured on the original 856 × 591 photograph:
                  x = 290, y = 390. Photo and ring share exactly the same cover plane. */}
              <div className="sims-cinematic-about__focal" ref={focal} aria-hidden="true">
                <motion.div
                  className="sims-cinematic-about__magnet"
                  style={!reduced && fine ? { x: lensX, y: lensY } : undefined}
                >
                  <motion.div
                    className="sims-cinematic-about__lens"
                    initial={reduced ? false : { rotate: -25, opacity: 0, scale: 0.93 }}
                    animate={show ? { rotate: 0, opacity: 1, scale: 1 } : { rotate: -25, opacity: 0, scale: 0.93 }}
                    transition={timing(1.3, 0.5)}
                  >
                    <span className="sims-cinematic-about__spotlight" />
                    <span className="sims-cinematic-about__ticks" />
                    <span className="sims-cinematic-about__outer-ring" />
                    <span className="sims-cinematic-about__inner-ring" />
                    <span className="sims-cinematic-about__axis sims-cinematic-about__axis--horizontal" />
                    <span className="sims-cinematic-about__axis sims-cinematic-about__axis--vertical" />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
          <div className="sims-cinematic-about__photo-wash" aria-hidden="true" />
        </motion.div>

        {/* Retain the existing full-photograph / gallery action. */}
        <motion.button
          type="button"
          onClick={onOpen}
          className="sims-cinematic-about__expand"
          aria-label="View SIMS clinical training photograph"
          {...reveal(1.42, 0.35)}
        >
          <Maximize2 aria-hidden="true" size={17} strokeWidth={1.7} />
        </motion.button>
      </div>

      <div className="sims-cinematic-about__veiling" aria-hidden="true" />

      <motion.button
        type="button"
        className="sims-cinematic-about__explore"
        onClick={explore}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={timing(1.5, 0.4)}
      >
        <span>Explore Clinical Mastery</span>
        <ArrowDown aria-hidden="true" size={16} strokeWidth={1.7} />
      </motion.button>
    </section>
  );
}
