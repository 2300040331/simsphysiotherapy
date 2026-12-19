import { motion, useInView, useTransform, useSpring, useScroll } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SIMS_CREST_LOGO } from '../data/simsData';

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return reduced;
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'none';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  const initialTransform =
    direction === 'up'
      ? 'translate3d(0, 24px, 0)'
      : direction === 'left'
      ? 'translate3d(-24px, 0, 0)'
      : direction === 'right'
      ? 'translate3d(24px, 0, 0)'
      : 'translate3d(0, 0, 0)';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : initialTransform,
        transition: reduced
          ? 'none'
          : `opacity 680ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 680ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,

      }}
    >
      {children}
    </div>
  );
};

interface CountUpProps {
  target: number;
  suffix?: string;
  isYear?: boolean;
}

export function AnimatedCounter({target, suffix = '', isYear = false}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useInView(ref, {once:true, amount:.5});
  const reduced = useReducedMotion();
  const value = isYear ? String(target) : target.toLocaleString('en-IN');

  // The actual digits remain selectable. Only the decorative strip above each digit rolls.
  return <span ref={ref} className="tabular-nums whitespace-nowrap">
    <span className="sr-only">{value}{suffix}</span>
    <span aria-hidden="true">
    {Array.from(value, (char, index) => {
      if (reduced || !/\d/.test(char)) return char;
      const strip = '0123456789'.slice(0, Number(char) || 10);
      return <span key={index} className="digit-window">
        <motion.span className="digit" data-roll={strip.split('').join('\n')}
          initial={false} animate={{y:started ? '0%' : strip.length * 100 + '%'}}
          transition={{duration:.95, delay:index*.075, ease:[.2,.7,.2,1]}}>{char}</motion.span>
      </span>;
    })}{suffix}</span>
  </span>;
}

const spring = { stiffness: 230, damping: 26, mass: .65 };
const desktop = typeof window === "undefined" ? null : window.matchMedia('(hover:hover) and (pointer:fine) and (min-width: 900px) and (prefers-reduced-motion:no-preference)');
const subscribe = (callback: () => void) => {
  desktop?.addEventListener('change', callback);
  return () => desktop?.removeEventListener('change', callback);
};
const useDepth = () => React.useSyncExternalStore(subscribe, () => !!desktop?.matches, () => false);

export function usePointerPlane(range: number) {
  const enabled = useDepth();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const reset = () => { x.set(0); y.set(0); };
  function onPointerMove(e: Pick<PointerEvent, 'pointerType' | 'clientX' | 'clientY'> & {currentTarget: EventTarget | null}) {
    if (!enabled || e.pointerType !== 'mouse') return;
    if (!(e.currentTarget instanceof HTMLElement)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offset = (n: number) => range * Math.max(-1, Math.min(1, n * 2 - 1));
    x.set(offset((e.clientX - rect.left) / rect.width));
    y.set(offset((e.clientY - rect.top) / rect.height));
  }
  return { enabled, x, y, events: { onPointerMove, onPointerLeave: reset, onPointerCancel: reset } };
}

export function MagneticButton({children, className, ...props}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { enabled, x, y, events } = usePointerPlane(4);
  return <button {...props} {...events} className={'magnet ' + className}>
    <motion.span className="inline-flex items-center gap-2" style={enabled ? {x,y} : {}}>{children}</motion.span>
  </button>;
}

export function TiltCard({ children, className = '' }: React.PropsWithChildren<{className?: string}>) {
  const { enabled, x, y, events } = usePointerPlane(4);
  const rotateX = useTransform(y, n => -n);
  const spotX = useTransform(x, [-4,4], ['-50%', '50%']);
  const spotY = useTransform(y, [-4,4], ['-50%', '50%']);
  return <motion.div {...events} className={'interactive-card relative ' + className}
    style={enabled ? {transformPerspective:1200, rotateX, rotateY:x} : {}}>
    {children}
    {enabled && <span aria-hidden className="spotlight"><motion.span style={{x:spotX,y:spotY}} /></span>}
  </motion.div>;
}

export function ParallaxFrame({children, hero = false}: React.PropsWithChildren<{hero?: boolean}>) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useDepth();
  return <div ref={ref} className="absolute inset-0 overflow-hidden">
    {enabled ? <MovingImage target={ref} hero={hero}>{children}</MovingImage> : children}
  </div>;
}

function MovingImage({target,hero,children}: React.PropsWithChildren<{target:React.RefObject<HTMLDivElement | null>,hero:boolean}>) {
  const {scrollYProgress} = useScroll({target, offset:['start end','end start']});
  const y = useTransform(scrollYProgress, [0,1], ['-6%','6%']);
  const {x,y:vertical,events} = usePointerPlane(1.6);
  const rotateX = useTransform(vertical, n => -n);
  useEffect(() => {
    if (!hero) return;
    const stage = target.current?.closest('section');
    if (!stage) return;
    const move = (event: PointerEvent) => events.onPointerMove(event);
    stage.addEventListener('pointermove',move);
    stage.addEventListener('pointerleave',events.onPointerLeave);
    return () => {
      stage.removeEventListener('pointermove',move);
      stage.removeEventListener('pointerleave',events.onPointerLeave);
    };
  }, [hero,target,x,vertical]);
  return <motion.div className="absolute inset-0" style={{y,scale:1.16,transformPerspective:1200,
    rotateX:hero ? rotateX : 0, rotateY:hero ? x : 0}}>{children}</motion.div>;
}

export function RevealText({children, delay=0}: React.PropsWithChildren<{delay?:number}>) {
  return <span className="line-mask"><span style={{animationDelay:delay+'ms'}}>{children}</span></span>;
}

export function Pill({id, gold=false}: {id:string; gold?:boolean}) {
  return <motion.span aria-hidden layoutId={id} transition={spring}
    className={'absolute inset-0 -z-10 rounded-full ' + (gold ? 'bg-[#C5A85C]' : 'bg-[#1A4331]')} />;
}

export function ScrollProgressBar() {
  const {scrollYProgress} = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness:380, damping:40 });
  const reduced = useReducedMotion();
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-[#C5A85C] pointer-events-none"
    style={{scaleX: reduced ? scrollYProgress : smooth}} />;
}

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'SIMS College of Physiotherapy'}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A4331] to-[#1A4331] text-[#E8D49E] p-6 text-center ${className}`}
      >
        <img
          src={SIMS_CREST_LOGO}
          alt="SIMS Crest"
          referrerPolicy="no-referrer"
          className="w-12 h-12 object-contain rounded-lg bg-white/95 p-1 mb-2"
        />
        <span className="font-serif text-sm tracking-wide">
          {fallbackTitle || alt || 'SIMS College of Physiotherapy'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      title={alt || fallbackTitle}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};

export interface LightboxImage {
  src: string;
  caption: string;
}

interface LightboxModalProps {
  clinical?: boolean;
  images: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  clinical,
  images,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, images.length, onClose, onNavigate]);

  const dialog = useRef<HTMLDivElement>(null);
  const open = activeIndex !== null;
  useEffect(() => {
    if (!open || !clinical || !dialog.current) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current.querySelector('button')?.focus({preventScroll:true});
    return () => {
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus({preventScroll:true});
    };
  }, [open, clinical]);

  if (activeIndex === null || !images[activeIndex]) return null;
  const current = images[activeIndex];

  return (
    <div
      ref={dialog}
      data-clinical={clinical || undefined}
      onKeyDown={e => {
        if (!clinical || e.key !== 'Tab') return;
        const buttons = e.currentTarget.querySelectorAll('button');
        const first = buttons[0], last = buttons[buttons.length - 1];
        if (e.target === (e.shiftKey ? first : last)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Campus photo gallery viewer"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1A4331]/92 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-between text-[#E8D49E] mb-4">
          <span className="text-xs font-medium tracking-widest uppercase tabular-nums">
            Photo {activeIndex + 1} of {images.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C5A85C]/40 text-[#FAF9F5] hover:bg-[#C5A85C] hover:text-[#1A4331] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative w-full overflow-hidden rounded-2xl border border-[#C5A85C]/30 bg-[#1A4331] shadow-2xl">
          <SafeImage
            key={current.src}
            src={current.src}
            alt={current.caption}
            className="w-full max-h-[72vh] object-contain mx-auto bg-[#1A4331]"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => onNavigate((activeIndex - 1 + images.length) % images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#1A4331]/85 border border-[#C5A85C]/40 text-[#FAF9F5] flex items-center justify-center hover:bg-[#C5A85C] hover:text-[#1A4331] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => onNavigate((activeIndex + 1) % images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#1A4331]/85 border border-[#C5A85C]/40 text-[#FAF9F5] flex items-center justify-center hover:bg-[#C5A85C] hover:text-[#1A4331] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <p className="mt-4 text-center text-sm sm:text-base text-[#FAF9F5] font-medium max-w-2xl">
          {current.caption}
        </p>
      </div>
    </div>
  );
};
