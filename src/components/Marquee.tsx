import { useRef, useState, type ReactNode } from 'react';
import { useInView } from 'framer-motion';
import { useReducedMotion } from './MotionPrimitives';
import { Pause, Play } from 'lucide-react';

interface MarqueeProps {
  label: string;
  className: string;
  children: ReactNode;
  /** An automatic-only strip, including in reduced-motion mode at a calmer speed. */
  continuous?: boolean;
}

export function Marquee({ label, className, children, continuous = false }: MarqueeProps) {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const stopped = continuous ? paused : !visible || reduced;

  return (
    <div ref={ref} role="group" aria-label={label}
      data-paused={stopped}
      tabIndex={continuous ? undefined : 0}
      className={`marquee ${continuous ? 'marquee--automatic' : ''} ${className}`}>
      <div className="marquee-track" style={{ animationPlayState: stopped ? 'paused' : undefined }}>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">{children}</div>
      </div>
      {continuous && <button type="button" className="auto-motion-toggle"
        aria-label={paused ? `Resume ${label}` : `Pause ${label}`}
        aria-pressed={paused} onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={15} /> : <Pause size={15} />}
        {paused ? 'Resume' : 'Pause'}
      </button>}
    </div>
  );
}
