import { useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';

interface MarqueeProps {
  label: string;
  className: string;
  children: ReactNode;
  continuous?: boolean;
}

export function Marquee({ label, className, children, continuous = false }: MarqueeProps) {
  const [paused, setPaused] = useState(false);
  const ticker = (
    <div role="group" aria-label={label} tabIndex={continuous ? undefined : 0} className={`marquee ${className}`}>
      <div className="marquee-track" style={continuous ? { animationPlayState: paused ? 'paused' : 'running' } : undefined}>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
  if (!continuous) return ticker;

  return (
    <div className="relative">
      {ticker}
      <button type="button" aria-label={paused ? 'Resume approvals marquee' : 'Pause approvals marquee'}
        onClick={() => setPaused(value => !value)}
        className="absolute top-full right-4 mt-2 grid size-10 place-items-center rounded-full border border-gold/50 bg-ivory text-forest hover:bg-gold/15">
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
