import { HERO_SLIDES } from '../data/simsData.ts';
import { useCms } from '../lib/cmsContext.tsx';
import { Marquee } from './Marquee.tsx';

/** Highlights pull live from CMS site_settings tickerItemsJson with local fallback. */
export function HighlightsTicker() {
  const { settings } = useCms();
  const items =
    settings?.tickerItemsJson && settings.tickerItemsJson.length > 0
      ? settings.tickerItemsJson
      : HERO_SLIDES.map((slide) => slide.kicker);

  return (
    <div className="sims-ticker-shell" aria-label="SIMS institutional highlights">
      <Marquee continuous className="sims-gold-ticker" label="Institutional highlights">
        {items.map((text, idx) => (
          <span key={`${idx}-${text}`} className="sims-ticker-entry">{text}</span>
        ))}
      </Marquee>
    </div>
  );
}
