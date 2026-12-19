import { useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '../data/simsData';
import { useReducedMotion } from './MotionPrimitives';

/** Highlights are drawn verbatim from the existing home carousel. */
export function HighlightsTicker() {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const stopped = paused || reduced || !visible;
  const entries = HERO_SLIDES.map(slide => (
    <span key={slide.id} className="sims-ticker-entry">{slide.kicker}</span>
  ));
  return <div ref={ref} data-paused={stopped} className="sims-ticker-shell" aria-label="SIMS institutional highlights">
    <div className="marquee sims-gold-ticker" role="group" tabIndex={0} aria-label="Institutional highlights">
      <div className="marquee-track" style={{ animationPlayState: stopped ? 'paused' : undefined }}>
        <div className="marquee-group">{entries}</div>
        <div className="marquee-group" aria-hidden="true">{entries}</div>
      </div>
    </div>
    {!reduced && <button type="button" className="sims-ticker-pause" aria-label={paused ? 'Resume institutional highlights' : 'Pause institutional highlights'}
      onClick={() => setPaused(value => !value)}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>}
  </div>;
}
