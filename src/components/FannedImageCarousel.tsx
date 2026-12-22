import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction, type KeyboardEvent, type PointerEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import type { InfrastructureImage } from '../data/infrastructureGallery';
import './FannedImageCarousel.css';

const wrap = (n: number, count: number) => ((n % count) + count) % count;

function Photo({ item, detail = false, eager = false }: { item: InfrastructureImage; detail?: boolean; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  const [detailReady, setDetailReady] = useState(false);
  useEffect(() => {
    if (!detail || !item.thumbnail) return;
    const image = new window.Image();
    image.onload = () => setDetailReady(true);
    image.src = item.image;
    return () => { image.onload = null; };
  }, [detail, item.image, item.thumbnail]);
  const src = failed ? item.fallbackImage : detail && (detailReady || !item.thumbnail) ? item.image : item.thumbnail || item.image;
  if (!src) return <span className="gallery-placeholder"><ImageIcon size={26} aria-hidden /> Photo unavailable</span>;
  return <img src={src} alt={item.title} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false}
    onError={() => setFailed(true)} />;
}

function PhotoViewer({ images, active, setActive, inline = false, onOpen, onClose }: {
  images: InfrastructureImage[];
  active: number;
  setActive: Dispatch<SetStateAction<number>>;
  inline?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
}) {
  const [drag, setDrag] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; id: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const wheelTime = useRef(0);
  const reduced = useReducedMotion();
  const count = images.length;
  const step = useCallback((n: number) => setActive(i => wrap(i + n, count)), [count]);

  useEffect(() => {
    const el = dialog.current;
    if (inline || !el) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = 'hidden';
    return () => { el.close(); document.body.style.overflow = overflow; previous?.focus({ preventScroll: true }); };
  }, [inline]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) < 12 || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (Date.now() - wheelTime.current > 350) {
        step(e.deltaX > 0 ? 1 : -1);
        wheelTime.current = Date.now();
      }
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, [step]);

  const keys = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    }
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    start.current = { x: e.clientX, id: e.pointerId, moved: false };
    suppressClick.current = false;
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current || start.current.id !== e.pointerId) return;
    const delta = e.clientX - start.current.x;
    if (Math.abs(delta) > 8) {
      start.current.moved = true;
      suppressClick.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDrag(Math.max(-100, Math.min(100, delta * .45)));
    }
  };
  const up = (e: PointerEvent<HTMLDivElement>, cancel = false) => {
    if (!start.current || start.current.id !== e.pointerId) return;
    const delta = e.clientX - start.current.x;
    if (!cancel && start.current.moved && Math.abs(delta) > 40) step(delta < 0 ? 1 : -1);
    start.current = null;
    setDrag(0);
  };
  const current = images[active];
  const content = <div className="gallery-viewer__inner">
      {!inline && <button type="button" className="gallery-viewer__close" aria-label="Close photo viewer" onClick={onClose}><X /></button>}
      <div className="gallery-viewer__stage" ref={stage}
        onPointerDown={down} onPointerMove={move} onPointerUp={e => up(e)}
        onPointerCancel={e => up(e, true)} onPointerLeave={e => { if (!start.current?.moved) up(e, true); }}>
        {images.map((item, i) => {
          let distance = wrap(i - active, count);
          if (distance > count / 2) distance -= count;
          const depth = Math.abs(distance);
          const visible = depth <= 3;
          const scale = [1, .86, .73, .61][Math.min(depth, 3)];
          const offset = Math.sign(distance) * [0, 34, 60, 82][Math.min(depth, 3)];
          return <motion.button type="button" key={item.id} className="gallery-viewer__card" data-active={depth === 0}
            tabIndex={depth === 0 ? 0 : -1} aria-hidden={!visible || undefined}
            aria-label={depth === 0 ? current.title : 'Show ' + item.title}
            style={{ zIndex: [30, 20, 10, 5][Math.min(depth, 3)], pointerEvents: visible ? 'auto' : 'none' }}
            animate={{ x: 'calc(' + offset + '% + ' + drag + 'px)', scale, opacity: visible ? [1, .9, .75, .6][Math.min(depth, 3)] : 0 }}
            transition={reduced || drag ? { duration: 0 } : { type: 'spring', stiffness: 240, damping: 28, mass: .85 }}
            onClick={() => {
              if (suppressClick.current) { suppressClick.current = false; return; }
              if (depth) setActive(i);
              else if (inline) onOpen?.();
            }}>
            <Photo key={item.id + (depth === 0 ? '-detail' : '-thumb')} item={item} detail={depth === 0} eager={depth === 0} />
            {depth === 0 && <span className="gallery-viewer__caption">
              <span className="gallery-eyebrow">{String(i + 1).padStart(2, '0')} · {item.category}</span>
              <strong>{item.title}</strong><span>{item.description}</span>
            </span>}
          </motion.button>;
        })}
      </div>
      <div className="gallery-viewer__controls">
        <button type="button" className="gallery-arrow" aria-label="Previous photo" onClick={() => step(-1)} disabled={count < 2}><ChevronLeft /></button>
        <span aria-live="polite">{String(active + 1).padStart(2, '0')} <i /> {String(count).padStart(2, '0')}</span>
        <button type="button" className="gallery-arrow" aria-label="Next photo" onClick={() => step(1)} disabled={count < 2}><ChevronRight /></button>
      </div>
    </div>;
  if (inline) return <div className="gallery-inline" aria-label="Photo carousel" onKeyDown={keys}>{content}</div>;
  return <dialog ref={dialog} className="gallery-viewer" aria-label="Infrastructure photo viewer" onKeyDown={keys}
    onCancel={e => { e.preventDefault(); onClose?.(); }}>{content}</dialog>;
}

export function FannedImageCarousel({ images }: { images: InfrastructureImage[] }) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  if (!images.length) return <p>No photos have been added yet.</p>;
  return <>
    <PhotoViewer images={images} active={active} setActive={setActive} inline onOpen={() => setExpanded(true)} />
    {expanded && <PhotoViewer images={images} active={active} setActive={setActive} onClose={() => setExpanded(false)} />}
  </>;
}
