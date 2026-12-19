import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { animate, motion, useAnimationFrame, useInView, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { CINEMATIC_EASE, SafeImage, useReducedMotion } from './MotionPrimitives';
import './CurvedImageCarousel.css';

export interface CurvedGalleryItem {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  year?: string;
  objectPosition?: string;
}

const wrap = (n: number, length: number) => ((n % length) + length) % length;
const around = (n: number, length: number) => wrap(n + length / 2, length) - length / 2;
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function ArcCard({ item, slot, count, position, entrance, reduced, mobile, accessible, textOnly, onOpen }: {
  item: CurvedGalleryItem; slot: number; count: number; position: MotionValue<number>;
  entrance: MotionValue<number>; reduced: boolean; mobile: boolean; accessible: boolean;
  textOnly: boolean; onOpen: () => void;
}) {
  const emphasis = useMotionValue(0);
  const focus = useSpring(emphasis, { stiffness: 230, damping: 27, mass: .7 });
  const offset = useTransform(position, p => around(slot - p, count));
  const progress = useTransform(entrance, v => {
    const delay = Math.min(3, Math.abs(around(slot, count))) * .075;
    return clamp((v - delay) / (1 - delay), 0, 1);
  });
  const distance = useTransform(offset, Math.abs);
  const x = useTransform(() => offset.get() * (mobile ? 101 : 102.5) * (reduced ? 1 : .12 + .88 * progress.get()) + '%');
  const rotateY = useTransform(() => -clamp(offset.get(), -3, 3) * 10 * (1 - (reduced ? 0 : focus.get())));
  // The edges sit *closer* to the viewer than the center, creating a concave arc.
  const z = useTransform(() => (mobile ? 13 : 6) * Math.min(3, distance.get()) ** 2 + (reduced ? 0 : 40 * focus.get()));
  const scale = useTransform(() => (1 + .026 * Math.min(3, distance.get())) * (reduced ? 1 : (.90 + .10 * progress.get()) * (1 + .04 * focus.get())));
  const opacity = useTransform(() => {
    const d = distance.get(), edge = mobile ? 1.6 : 3.5;
    return clamp((edge + .44 - d) / .44, 0, 1) * (reduced ? 1 : progress.get());
  });
  const pointerEvents = useTransform(distance, d => d < (mobile ? 1.85 : 3.75) ? 'auto' as const : 'none' as const);

  return (
    <motion.article className="curved-arc-card" aria-hidden={!accessible || undefined}
      style={{ x, rotateY, z, scale, opacity, pointerEvents }}>
      <button type="button" className="curved-arc-card-button" tabIndex={accessible ? 0 : -1}
        aria-label={item.description ? item.title + ' — ' + item.description : item.title}
        onPointerEnter={e => { if (e.pointerType === 'mouse') emphasis.set(1); }}
        onPointerLeave={() => emphasis.set(0)}
        onFocus={() => emphasis.set(1)} onBlur={() => emphasis.set(0)}
        onClick={onOpen}>
        {!textOnly && item.image && <SafeImage src={item.image} alt="" aria-hidden="true" loading="lazy" decoding="async"
          className="curved-arc-photo" style={{ objectPosition: item.objectPosition || 'center' }} draggable={false} />}
        {!textOnly && <span className="curved-arc-scrim" aria-hidden="true" />}
        <span className="curved-arc-card-caption">
          {textOnly && item.year && <span className="curved-arc-year">{item.year}</span>}
          <span className="curved-arc-card-title">{item.title}</span>
          {textOnly && <span className="curved-arc-description">{item.description}</span>}
          {!textOnly && <span className="curved-arc-explore" aria-hidden="true"><ArrowUpRight size={18} strokeWidth={1.8} /></span>}
        </span>
      </button>
    </motion.article>
  );
}

function GalleryDialog({ items, index, onNavigate, onClose, textOnly }: {
  items: CurvedGalleryItem[]; index: number; onNavigate: (i: number) => void; onClose: () => void; textOnly: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  useEffect(() => {
    const node = dialog.current;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    node?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      node?.close();
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, []);
  const item = items[index];
  return createPortal(
    <dialog ref={dialog} className="curved-gallery-dialog" aria-labelledby={title}
      onCancel={e => { e.preventDefault(); onClose(); }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          onNavigate(wrap(index + (e.key === 'ArrowRight' ? 1 : -1), items.length));
        }
      }}>
      <div className="curved-gallery-dialog-content">
        <div className="curved-dialog-toolbar">
          <span>{String(index + 1).padStart(2,'0')} / {String(items.length).padStart(2,'0')}</span>
          <button type="button" autoFocus className="curved-dialog-control" aria-label="Close gallery" onClick={onClose}><X size={22} /></button>
        </div>
        {!textOnly && <div className="curved-dialog-photo">
          {item.image && <SafeImage key={item.image} src={item.image} alt={item.imageAlt || ''} className="curved-dialog-image" />}
          <button type="button" className="curved-dialog-control curved-dialog-prev" aria-label="Previous highlight" onClick={() => onNavigate(wrap(index - 1, items.length))}><ChevronLeft size={25} /></button>
          <button type="button" className="curved-dialog-control curved-dialog-next" aria-label="Next highlight" onClick={() => onNavigate(wrap(index + 1, items.length))}><ChevronRight size={25} /></button>
        </div>}
        <div className="curved-dialog-copy">
          {textOnly && item.year && <span className="curved-arc-year">{item.year}</span>}
          <h3 id={title}>{item.title}</h3>
          {item.description && <p>{item.description}</p>}
          {!textOnly && <span className="curved-dialog-caption">{item.imageAlt}</span>}
          {textOnly && <div className="curved-gallery-actions">
            <button className="curved-dialog-control" aria-label="Previous milestone" onClick={() => onNavigate(wrap(index - 1, items.length))}><ChevronLeft size={22}/></button>
            <button className="curved-dialog-control" aria-label="Next milestone" onClick={() => onNavigate(wrap(index + 1, items.length))}><ChevronRight size={22}/></button>
          </div>}
        </div>
      </div>
    </dialog>, document.body,
  );
}

export function CurvedImageCarousel({ items, label, textOnly = false }: { items: CurvedGalleryItem[]; label: string; textOnly?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const position = useMotionValue(0);
  const entrance = useMotionValue(0);
  const reduced = useReducedMotion();
  const seen = useInView(stage, { once: true, amount: .15 });
  const visible = useInView(stage, { amount: .15 });
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const [activeSlot, setActiveSlot] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  // Repeated copies provide seven visible places without creating fictitious milestones.
  const count = items.length * Math.ceil(12 / items.length);
  const active = wrap(activeSlot, items.length);
  const interactionUntil = useRef(0);
  const gesture = useRef<{ id: number; x: number; y: number; origin: number; dragging: boolean } | null>(null);
  const cancelClick = useRef(false);
  const wheelTimer = useRef<number | undefined>(undefined);
  const pitch = () => (stage.current?.querySelector<HTMLElement>('.curved-arc-card')?.offsetWidth || 200) * 1.025;

  useEffect(() => {
    const resize = () => setMobile(window.innerWidth < 768);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  useEffect(() => position.on('change', p => setActiveSlot(wrap(Math.round(p), count))), [count, position]);
  useEffect(() => {
    if (reduced) { entrance.set(1); return; }
    if (!seen) return;
    const animation = animate(entrance, 1, { duration: 1.2, delay: .38, ease: CINEMATIC_EASE });
    return () => animation.stop();
  }, [seen, reduced, entrance]);
  useAnimationFrame((_, delta) => {
    if (reduced || !visible || entrance.get() < .999 || paused || hovered || focused ||
        selected !== null || gesture.current || performance.now() < interactionUntil.current) return;
    position.set(position.get() + Math.min(delta, 50) / 6200);
  });

  function settle(value: number) {
    position.stop();
    interactionUntil.current = performance.now() + 1950;
    if (reduced) position.set(Math.round(value));
    else animate(position, Math.round(value), { type: 'spring', stiffness: 220, damping: 33, mass: .85 });
  }

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || gesture.current || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      position.stop();
      const dx = e.deltaX * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? pitch() : 1);
      position.set(position.get() + dx / pitch());
      interactionUntil.current = performance.now() + 1950;
      window.clearTimeout(wheelTimer.current);
      wheelTimer.current = window.setTimeout(() => {
        const target = Math.round(position.get());
        if (reduced) position.set(target);
        else animate(position, target, { type: 'spring', stiffness: 220, damping: 33, mass: .85 });
      }, 140);
    };
    element.addEventListener('wheel', wheel, { passive: false });
    return () => { element.removeEventListener('wheel', wheel); window.clearTimeout(wheelTimer.current); position.stop(); };
  }, [position, reduced]);

  function start(e: ReactPointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    cancelClick.current = false;
    position.stop();
    gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, origin: position.get(), dragging: false };
  }
  function move(e: ReactPointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.dragging) {
      if (Math.abs(dy) > 9 && Math.abs(dy) > Math.abs(dx)) { gesture.current = null; return; }
      if (Math.abs(dx) < 8) return;
      g.dragging = true; cancelClick.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = 'true';
    }
    position.set(g.origin - dx / pitch());
  }
  function end(e: ReactPointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    delete e.currentTarget.dataset.dragging;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    if (g.dragging) {
      const p = position.get(), drift = p - g.origin;
      const near = Math.round(g.origin);
      settle(Math.abs(drift) > .13 && Math.round(p) === near ? near + Math.sign(drift) : p);
    }
  }

  return (
    <div className={'curved-gallery' + (textOnly ? ' curved-gallery-text' : '')} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="curved-arc-clip">
        <div ref={stage} className="curved-arc-stage" tabIndex={0}
          aria-label={label + '. Swipe, drag or use the left and right arrow keys.'}
          onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(true); }}
          onPointerLeave={() => { setHovered(false); if (gesture.current && !gesture.current.dragging) gesture.current = null; }}
          onFocusCapture={() => { setFocused(true); entrance.set(1); }}
          onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false); }}
          onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}
          onLostPointerCapture={end}
          onClickCapture={e => { if (cancelClick.current) { e.preventDefault(); e.stopPropagation(); cancelClick.current = false; } }}
          onKeyDown={e => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); settle(Math.round(position.get()) + (e.key === 'ArrowRight' ? 1 : -1)); }
          }}>
          {Array.from({ length: count }, (_, slot) => {
            const index = slot % items.length;
            const diff = around(slot - activeSlot, count);
            const radius = mobile ? 1 : 3;
            const accessible = Math.abs(diff) <= radius && diff >= -Math.floor(items.length / 2) && diff < Math.ceil(items.length / 2);
            return <ArcCard key={slot} {...{ item: items[index], slot, count, position, entrance, reduced, mobile, accessible, textOnly }}
              onOpen={() => setSelected(index)} />;
          })}
        </div>
      </div>
      {!textOnly && items[active].description && <div className="curved-gallery-detail" aria-live="off">
        <p>{items[active].description}</p>
      </div>}
      <div className="curved-gallery-actions">
        {textOnly ? <>
          <button type="button" className="curved-gallery-pause" aria-label="Previous milestone" onClick={() => settle(Math.round(position.get()) - 1)}><ChevronLeft size={18}/></button>
          <button type="button" className="curved-gallery-pause" aria-label="Next milestone" onClick={() => settle(Math.round(position.get()) + 1)}><ChevronRight size={18}/></button>
        </> : <motion.button type="button" className="curved-gallery-cta" onClick={() => setSelected(active)}
          whileTap={reduced ? undefined : { scale: .97 }}>
          Explore Now <ArrowRight size={19} strokeWidth={1.8} />
        </motion.button>}
        {!reduced && <button type="button" className="curved-gallery-pause"
          aria-label={paused ? 'Resume gallery autoplay' : 'Pause gallery autoplay'} aria-pressed={paused}
          onClick={() => setPaused(p => !p)}>{paused ? <Play size={17}/> : <Pause size={17}/>}</button>}
      </div>
      {selected !== null && <GalleryDialog items={items} index={selected} onNavigate={setSelected} onClose={() => setSelected(null)} textOnly={textOnly} />}
    </div>
  );
}
