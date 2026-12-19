import { animate, motion, useInView, useMotionValue, useTransform, useSpring, useScroll, type Variants, type HTMLMotionProps } from 'framer-motion';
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

export const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;
export const CINEMATIC_VIEWPORT = { once: true, amount: 0.2 } as const;

const wideMotion = typeof window === 'undefined' ? null : window.matchMedia('(min-width: 900px)');
function subscribeWide(callback: () => void) {
  wideMotion?.addEventListener('change', callback);
  return () => wideMotion?.removeEventListener('change', callback);
}
export function useMotionDistance() {
  return React.useSyncExternalStore(subscribeWide, () => !!wideMotion?.matches, () => false) ? 50 : 24;
}

type Direction = 'up' | 'left' | 'right' | 'none';

function offsetFor(direction: Direction, distance: number) {
  return {
    x: direction === 'left' ? -distance : direction === 'right' ? distance : 0,
    y: direction === 'up' ? 24 : 0,
  };
}
function isGrid(className: string) {
  return /(?:^|\s)grid(?:\s|$)/.test(className) && /grid-cols-/.test(className);
}
function isSplitLayout(className: string, childCount: number) {
  return childCount === 2 && /grid-cols-(?:2|12|\[)/.test(className);
}

interface RevealProps {
  children?: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number; // milliseconds, preserving existing call sites
  direction?: Direction;
  visual?: boolean;
}

/** Cinematic one-shot entrance. Large columns use a smaller visibility threshold
 * so a tall table or form can never remain permanently hidden. */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  className = '',
  direction = 'up',
  visual = false,
  id,
}) => {
  const reduced = useReducedMotion();
  const distance = useMotionDistance();
  const ref = useRef<HTMLDivElement>(null);
  const [large, setLarge] = useState(false);
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const measure = () => setLarge(node.getBoundingClientRect().height > window.innerHeight * 3.5);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    window.addEventListener('resize',measure);
    return () => { observer.disconnect(); window.removeEventListener('resize',measure); };
  }, []);

  if (isGrid(className)) return <MotionGrid className={className} delay={delay} id={id} entrance={direction === 'left' || direction === 'right' ? direction : undefined} visual={visual}>{children}</MotionGrid>;
  const start = { opacity: 0, ...offsetFor(direction, distance), ...(visual ? { scale: 1.06 } : {}) };
  const end = { opacity: 1, x: 0, y: 0, ...(visual ? { scale: 1 } : {}) };
  return (
    <motion.div
      id={id}
      ref={ref}
      data-sims-motion=""
      className={className}
      initial={reduced ? false : start}
      whileInView={end}
      animate={reduced || focused ? end : undefined}
      viewport={large ? { once: true, amount: 'some' } : CINEMATIC_VIEWPORT}
      transition={{ duration: reduced || focused ? 0 : 0.82, delay: reduced || focused ? 0 : Math.min(delay, 1000) / 1000, ease: CINEMATIC_EASE }}
      onFocusCapture={() => setFocused(true)}
    >
      {children}
    </motion.div>
  );
};

const animatedTags: Record<string, React.ElementType> = {
  div: motion.div, article: motion.article, aside: motion.aside,
  figure: motion.figure, a: motion.a, button: motion.button,
  li: motion.li, section: motion.section,
};
function MotionGridCell({ element, direction, delay, split }: {
  element: React.ReactElement; direction: Direction; delay: number; split: boolean;
}) {
  const reduced = useReducedMotion();
  const distance = useMotionDistance();
  const [focused, setFocused] = useState(false);
  const props = element.props as Record<string, unknown> & { className?:string; style?:React.CSSProperties; onFocusCapture?:React.FocusEventHandler };
  if (element.type === Reveal) {
    const reveal = element as React.ReactElement<RevealProps>;
    return React.cloneElement(reveal, { direction, delay: Math.max(reveal.props.delay ?? 0, delay) });
  }
  if (element.type === MotionGrid) {
    const grid = element as React.ReactElement<MotionGridProps>;
    return React.cloneElement(grid, { entrance: split ? direction : grid.props.entrance, delay: Math.max(grid.props.delay ?? 0, delay) });
  }
  // Preserve original grid children and their column spans without extra wrappers.
  // Existing custom animated components manage their own transforms.
  if (typeof element.type !== 'string' || !animatedTags[element.type]) return element;
  if (/(?:^|\s)(?:absolute|fixed|sticky)(?:\s|$)/.test(props.className || '') ||
      props.style?.transform || props.style?.opacity !== undefined) return element;
  const Component = animatedTags[element.type];
  const start = { opacity: 0, ...offsetFor(direction, split ? distance : Math.min(distance, 18)), y: split ? 0 : 20 };
  const end = { opacity: 1, x: 0, y: 0 };
  return <Component
    {...props}
    data-sims-motion=""
    whileTap={element.type === 'button' && !reduced ? { scale: .98, transition: { type: 'spring', stiffness: 310, damping: 24 } } : undefined}
    initial={reduced ? false : start}
    whileInView={end}
    animate={reduced || focused ? end : undefined}
    viewport={split ? { once: true, amount: 'some' } : CINEMATIC_VIEWPORT}
    transition={{ duration: reduced || focused ? 0 : .82, delay: reduced || focused ? 0 : delay / 1000, ease: CINEMATIC_EASE }}
    onFocusCapture={(event:React.FocusEvent) => { setFocused(true); props.onFocusCapture?.(event); }}
  />;
}

interface MotionGridProps extends React.HTMLAttributes<HTMLDivElement> {
  delay?: number;
  entrance?: Direction;
  visual?: boolean;
}
/** Animated direct children retain their existing DOM tags, responsive grid
 * spans, semantic links, and handlers. Delay restarts per visible row rather
 * than hiding the tenth card on a long mobile grid for over a second. */
export function MotionGrid({ children, className = '', delay = 0, entrance, visual = false, ...rest }: MotionGridProps) {
  const reduced = useReducedMotion();
  const distance = useMotionDistance();
  const [focused, setFocused] = useState(false);
  const items = React.Children.toArray(children);
  const split = isSplitLayout(className, items.length);
  const classes = `sims-motion-grid ${className}`;
  const cells = items.map((child, index) => React.isValidElement(child) ?
    <MotionGridCell key={child.key ?? index} element={child} split={split}
      direction={index % 2 === 0 ? 'left' : 'right'}
      delay={Math.min(entrance ? 0 : delay, 1000) + (split ? index * 120 : (index % 4) * 120)} /> : child);
  if (!entrance) return <div {...rest} className={classes}>{cells}</div>;
  const end = { opacity: 1, x: 0, y: 0, ...(visual ? { scale: 1 } : {}) };
  return <motion.div {...(rest as HTMLMotionProps<'div'>)} className={classes} data-sims-motion=""
    initial={reduced ? false : { opacity: 0, ...offsetFor(entrance, distance), ...(visual ? { scale: 1.06 } : {}) }}
    whileInView={end} animate={reduced || focused ? end : undefined}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: reduced || focused ? 0 : .82, delay: reduced || focused ? 0 : Math.min(delay, 1000) / 1000, ease: CINEMATIC_EASE }}
    onFocusCapture={event => { setFocused(true); rest.onFocusCapture?.(event); }}>
    {cells}
  </motion.div>;
}

export function MotionList({children,className='',...rest}: React.HTMLAttributes<HTMLUListElement>) {
  const items=React.Children.toArray(children);
  return <ul {...rest} className={`sims-motion-grid ${className}`}>
    {items.map((child,index)=>React.isValidElement(child) ?
      <MotionGridCell key={child.key ?? index} element={child} split={false}
        direction={index%2===0?'left':'right'} delay={(index%4)*120} /> : child)}
  </ul>;
}

/** Shared Framer-Motion stagger for compact card groups whose own components
 * should not be cloned, e.g. the home outcomes and interactive program panels. */
export function StaggerGroup({ children, className = '' }: React.PropsWithChildren<{className?:string}>) {
  const reduced = useReducedMotion();
  const distance = useMotionDistance();
  const group:Variants = { hidden: {}, shown: { transition: { staggerChildren: .12 } } };
  const item:Variants = {
    hidden: (index:number) => ({ opacity: 0, x: index % 2 === 0 ? -Math.min(distance,18) : Math.min(distance,18), y: 20 }),
    shown: { opacity: 1, x: 0, y: 0, transition: { duration: reduced ? 0 : .82, ease: CINEMATIC_EASE } },
  };
  if (distance === 24) return <div className={className}>
    {React.Children.map(children, (child,index) => <motion.div key={index} className="min-w-0 h-full"
      custom={index} variants={item} initial={reduced ? false : 'hidden'}
      whileInView="shown" viewport={CINEMATIC_VIEWPORT}>{child}</motion.div>)}
  </div>;
  return <motion.div className={className} variants={group} initial={reduced ? false : 'hidden'}
    whileInView="shown" viewport={{ once:true, amount:'some' }}>
    {React.Children.map(children, (child,index) => <motion.div key={index} className="min-w-0 h-full" custom={index} variants={item}>{child}</motion.div>)}
  </motion.div>;
}

export function GoldRule({ vertical = false, className = '' }: {vertical?:boolean;className?:string}) {
  const reduced = useReducedMotion();
  return <motion.span aria-hidden="true" className={`sims-motion-rule ${vertical ? 'sims-motion-rule--vertical' : ''} ${className}`}
    initial={reduced ? false : vertical ? {scaleY:0} : {scaleX:0}}
    whileInView={vertical ? {scaleY:1} : {scaleX:1}}
    viewport={CINEMATIC_VIEWPORT} transition={{duration:reduced ? 0 : .45, ease:CINEMATIC_EASE}} />;
}

/** Preserve the published headline string and only style its final accent phrase. */
export function EditorialTitle({ text }: {text:string}) {
  const match = text.trimEnd().match(/^(.*?\s)(\S+(?:\s+\S+)?)$/);
  if (!match || !match[1].trim()) return <>{text}</>;
  return <>{match[1]}<em className="editorial-accent">{match[2]}</em>{text.slice(text.trimEnd().length)}</>;
}

interface CountUpProps {
  target: number;
  suffix?: string;
  isYear?: boolean;
  prefix?: string;
  delay?: number;
  startWhen?: boolean;
}

/** Real numeric animation, not a cosmetic rolling strip. Screen readers receive
 * only the final value, while the visible numeral smoothly counts up. */
export function AnimatedCounter({target, suffix = '', isYear = false, prefix = '', delay = 0, startWhen = true}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useInView(ref, CINEMATIC_VIEWPORT);
  const reduced = useReducedMotion();
  const count = useMotionValue(reduced || isYear ? target : 0);
  const format = (n:number) => isYear ? String(Math.round(n)) : Math.round(n).toLocaleString('en-IN');
  const visible = useTransform(count, format);
  useEffect(() => {
    if (reduced || isYear) { count.set(target); return; }
    if (!started || !startWhen) return;
    const playback = animate(count, target, { duration: 1.4, delay, ease: CINEMATIC_EASE });
    return () => playback.stop();
  }, [started,startWhen,reduced,target,isYear,delay,count]);
  return <span ref={ref} className="sims-counter tabular-nums">
    <span className="sr-only">{prefix}{format(target)}{suffix}</span>
    <span aria-hidden="true" className="sims-counter-visual">{prefix}<motion.span>{visible}</motion.span>{suffix}</span>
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
  const reduced = useReducedMotion();
  return <motion.button {...(props as HTMLMotionProps<'button'>)} {...events} data-sims-motion=""
    whileTap={reduced ? undefined : {scale:.97, transition: { type: 'spring', stiffness: 310, damping: 24 }}}
    className={'magnet ' + (className || '')}>
    <motion.span className="inline-flex items-center gap-2" style={enabled ? {x,y} : {}}>{children}</motion.span>
  </motion.button>;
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
  const reduced = useReducedMotion();
  return <div ref={ref} className="absolute inset-0 overflow-hidden">
    {!reduced ? <MovingImage target={ref} hero={hero}>{children}</MovingImage> : children}
  </div>;
}

function MovingImage({target,hero,children}: React.PropsWithChildren<{target:React.RefObject<HTMLDivElement | null>,hero:boolean}>) {
  const {scrollYProgress} = useScroll({target, offset:['start end','end start']});
  const y = useTransform(scrollYProgress, [0,1], ['-3%','3%']);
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
  return <motion.div className="absolute inset-0" style={{y,scale:1.075,transformPerspective:1200,
    rotateX:hero ? rotateX : 0, rotateY:hero ? x : 0}}>{children}</motion.div>;
}

export function RevealText({children, delay=0}: React.PropsWithChildren<{delay?:number}>) {
  const reduced = useReducedMotion();
  return <span className="line-mask"><motion.span
    initial={reduced ? false : {opacity:0,y:24}}
    whileInView={{opacity:1,y:0}} viewport={CINEMATIC_VIEWPORT}
    transition={{duration:reduced ? 0 : .72,delay:reduced ? 0 : delay/1000,ease:CINEMATIC_EASE}}
    className="sims-heading-reveal">{children}</motion.span></span>;
}

export function Pill({id, gold=false}: {id:string; gold?:boolean}) {
  return <motion.span aria-hidden layoutId={id} transition={spring}
    className={'absolute inset-0 -z-10 rounded-full ' + (gold ? 'bg-[#D2AC58]' : 'bg-[#0F3D24]')} />;
}

export function ScrollProgressBar() {
  const {scrollYProgress} = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness:380, damping:40 });
  const reduced = useReducedMotion();
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-[#D2AC58] pointer-events-none"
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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#082415] to-[#0F3D24] text-[#F0DC9E] p-6 text-center ${className}`}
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
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#061C10]/92 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="sims-dialog-enter relative max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-between text-[#F0DC9E] mb-4">
          <span className="text-xs font-medium tracking-widest uppercase tabular-nums">
            Photo {activeIndex + 1} of {images.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D2AC58]/40 text-[#FAF8F3] hover:bg-[#D2AC58] hover:text-[#0F3D24] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative w-full overflow-hidden rounded-2xl border border-[#E6C87E]/35 bg-[#082415] shadow-2xl">
          <SafeImage
            key={current.src}
            src={current.src}
            alt={current.caption}
            className="w-full max-h-[72vh] object-contain mx-auto bg-[#082415]"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => onNavigate((activeIndex - 1 + images.length) % images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#082415]/88 border border-[#E6C87E]/45 text-[#FAF8F3] flex items-center justify-center hover:bg-[#D2AC58] hover:text-[#082415] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => onNavigate((activeIndex + 1) % images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#082415]/88 border border-[#E6C87E]/45 text-[#FAF8F3] flex items-center justify-center hover:bg-[#D2AC58] hover:text-[#082415] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <p className="mt-4 text-center text-sm sm:text-base text-[#FAF8F3] font-medium max-w-2xl">
          {current.caption}
        </p>
      </div>
    </div>
  );
};
