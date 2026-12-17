import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { INSTITUTION_DETAILS } from '../data/simsData';
import { useReducedMotion } from './MotionPrimitives';

const POINTS = INSTITUTION_DETAILS.why;
const TOTAL = POINTS.length;
const MIDDLE = TOTAL * 2;
const COPIES = Array.from({ length: TOTAL * 5 }, (_, index) => index);
const wrap = (index: number) => ((index % TOTAL) + TOTAL) % TOTAL;
const pad = (value: number) => String(value).padStart(2, '0');

export function WhyChooseCarousel() {
  const [position, setPosition] = useState(MIDDLE);
  const [animate, setAnimate] = useState(true);
  const [offset, setOffset] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const locked = useRef(false);
  const positionRef = useRef(MIDDLE);
  const timer = useRef<number | undefined>(undefined);
  const hoverTimer = useRef<number | undefined>(undefined);
  const frame = useRef<number | undefined>(undefined);
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const wheelTotal = useRef(0);
  const wheelTime = useRef(0);
  const reduced = useReducedMotion();
  const active = wrap(position);

  useEffect(() => () => {
    window.clearTimeout(timer.current);
    window.clearTimeout(hoverTimer.current);
    if (frame.current !== undefined) window.cancelAnimationFrame(frame.current);
  }, []);

  const move = useCallback((steps: number) => {
    if (!steps || locked.current) return;
    locked.current = true;
    setAnimate(!reduced);
    setOffset(0);
    const next = positionRef.current + steps;
    positionRef.current = next;
    setPosition(next);
    // Rebase identical copies after the slide finishes.
    timer.current = window.setTimeout(() => {
      const rebased = MIDDLE + wrap(next);
      positionRef.current = rebased;
      setAnimate(false);
      setPosition(rebased);
      frame.current = window.requestAnimationFrame(() => {
        frame.current = window.requestAnimationFrame(() => {
          setAnimate(true);
          locked.current = false;
        });
      });
    }, reduced ? 0 : 460);
  }, [reduced]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || event.ctrlKey) return;
      event.preventDefault();
      const now = performance.now();
      if (now - wheelTime.current > 180) wheelTotal.current = 0;
      wheelTime.current = now;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? el.clientWidth : 1;
      wheelTotal.current += event.deltaX * unit;
      if (Math.abs(wheelTotal.current) >= 45) {
        move(wheelTotal.current > 0 ? 1 : -1);
        wheelTotal.current = 0;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [move]);

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const dx = event.clientX - current.x;
    drag.current = null;
    setOffset(0);
    if (current.moved) {
      suppressClick.current = true;
      window.setTimeout(() => { suppressClick.current = false; }, 0);
      if (!cancelled && Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section className="why-carousel overflow-hidden bg-[#F1EDE3] py-16 text-[#14251C] sm:py-24"
      aria-roledescription="carousel" aria-label="Why Choose SIMS"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}>
      <div className="mx-auto max-w-[1280px] px-5 text-center sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#80621F]">The SIMS Difference</p>
        <h2 className="mt-3 font-serif text-4xl font-semibold text-[#0F3D24] sm:text-5xl">
          Why Choose <em className="font-medium text-[#765027]">SIMS</em>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#43564B] sm:text-base">
          Discover the academic, clinical and professional opportunities at SIMS College of Physiotherapy.
        </p>
      </div>
      <div ref={stage} tabIndex={0} aria-label="Benefit cards. Use left and right arrow keys to navigate."
        className="why-stage relative mt-7 overflow-hidden focus-visible:outline-offset-[-3px]"
        onPointerDown={(event) => {
          if (event.button !== 0 || locked.current) return;
          window.clearTimeout(hoverTimer.current);
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
        }}
        onPointerMove={(event) => {
          const current = drag.current;
          if (!current || current.id !== event.pointerId) return;
          const dx = event.clientX - current.x;
          if (!current.moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(event.clientY - current.y)) {
            current.moved = true;
            event.currentTarget.setPointerCapture(event.pointerId);
          }
          if (current.moved) setOffset(Math.max(-180, Math.min(180, dx)));
        }}
        onPointerUp={(event) => finishDrag(event)}
        onPointerCancel={(event) => finishDrag(event, true)}
        onLostPointerCapture={() => { drag.current = null; setOffset(0); }}
        onClickCapture={(event) => {
          if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); }
        }}>
        <div className={`why-track ${animate && offset === 0 ? 'why-track-animate' : ''}`}
          style={{ transform: `translate3d(calc(-1 * var(--why-card-width) / 2 - ${position} * (var(--why-card-width) + var(--why-gap)) + ${offset}px), 0, 0)` }}>
          {COPIES.map((copy) => {
            const distance = Math.abs(copy - position);
            const index = wrap(copy);
            return (
              <button key={copy} type="button" tabIndex={distance === 0 ? 0 : -1}
                aria-hidden={distance > 2 ? true : undefined}
                aria-current={distance === 0 ? 'true' : undefined}
                onPointerEnter={(event) => {
                  if (event.pointerType !== 'mouse' || !distance || locked.current || drag.current) return;
                  window.clearTimeout(hoverTimer.current);
                  hoverTimer.current = window.setTimeout(() => move(copy - position), 220);
                }}
                onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
                onClick={() => move(copy - position)}
                className={`why-card ${distance === 0 ? 'why-card-active' : distance === 1 ? 'why-card-near' : distance === 2 ? 'why-card-far' : 'why-card-hidden'}`}>
                <span className="why-card-number">{pad(index + 1)} <span aria-hidden="true">/</span> {pad(TOTAL)}</span>
                <span className="why-card-text">{POINTS[index]}</span>
                <span aria-hidden="true" className="why-card-rule" />
              </button>
            );
          })}
        </div>
      </div>
      <div className="mx-auto mt-3 flex max-w-xs flex-col items-center px-5">
        <div className="flex items-center gap-5">
          <button type="button" className="why-arrow" aria-label="Previous benefit" onClick={() => move(-1)}><ChevronLeft size={20} /></button>
          <span className="font-sans text-base font-semibold tabular-nums text-[#0F3D24]" aria-live="polite">{pad(active + 1)} <span className="text-[#68766B]">/ {pad(TOTAL)}</span></span>
          <button type="button" className="why-arrow" aria-label="Next benefit" onClick={() => move(1)}><ChevronRight size={20} /></button>
        </div>
        <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-[#D8D0BE]" aria-hidden="true">
          <div className="h-full rounded-full bg-[#0F3D24] transition-all duration-300" style={{ width: `${((active + 1) / TOTAL) * 100}%` }} />
        </div>
      </div>
    </section>
  );
}
