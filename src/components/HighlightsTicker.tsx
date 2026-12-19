import { HERO_SLIDES } from '../data/simsData';
import { Marquee } from './Marquee';

/** Highlights are drawn verbatim from the existing home carousel. */
export function HighlightsTicker() {
  return (
    <div className="sims-ticker-shell" aria-label="SIMS institutional highlights">
      <Marquee continuous className="sims-gold-ticker" label="Institutional highlights">
        {HERO_SLIDES.map(slide => (
          <span key={slide.id} className="sims-ticker-entry">{slide.kicker}</span>
        ))}
      </Marquee>
    </div>
  );
}
