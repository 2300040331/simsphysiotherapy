import { Marquee } from './Marquee';
import { TESTIMONIALS } from '../data/simsData';

export function AlumniVoices() {
  return (
    <Marquee label="Student and alumni voices" className="alumni-marquee">
      {TESTIMONIALS.map((person, index) => (
        <article key={person.name} className="alumni-voice-card" data-tone={index % 3}>
          <span className="alumni-quote-mark" aria-hidden="true">“</span>
          <blockquote>“{person.quote}”</blockquote>
          <div className="alumni-voice-credit">
            <p className="person-name">{person.name}</p>
            <p className="alumni-voice-batch">{person.batch}</p>
          </div>
        </article>
      ))}
    </Marquee>
  );
}
