import React from 'react';
import { TESTIMONIALS } from '../data/simsData';

export function AlumniVoices() {
  return (
    <div className="alumni-marquee">
      <div className="alumni-marquee-window" tabIndex={0} aria-label="Student and alumni voices">
        <div className="alumni-marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="alumni-marquee-group" aria-hidden={copy === 1 ? true : undefined}>
              {TESTIMONIALS.map((person, index) => (
                <article key={person.name} className="alumni-voice-card" data-tone={index % 2}>
                  <span className="alumni-quote-mark" aria-hidden="true">“</span>
                  <blockquote>“{person.quote}”</blockquote>
                  <div className="alumni-voice-credit">
                    <p className="person-name">{person.name}</p>
                    <p className="alumni-voice-batch">{person.batch}</p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
