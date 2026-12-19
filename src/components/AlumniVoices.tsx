import { motion } from 'framer-motion';
import { CINEMATIC_EASE, CINEMATIC_VIEWPORT, useReducedMotion } from './MotionPrimitives';
import { Marquee } from './Marquee';
import { TESTIMONIALS } from '../data/simsData';

export function AlumniVoices() {
  const reduced=useReducedMotion();
  return (
    <Marquee label="Student and alumni voices" className="alumni-marquee">
      {TESTIMONIALS.map((person, index) => (
        <motion.article initial={reduced?false:{opacity:0,y:20,x:index%2===0?-12:12}} whileInView={{opacity:1,y:0,x:0}} viewport={CINEMATIC_VIEWPORT} transition={{duration:reduced?0:.82,delay:reduced?0:(index%4)*.12,ease:CINEMATIC_EASE}} key={person.name} className="alumni-voice-card" data-tone={index % 3}>
          <span className="alumni-quote-mark" aria-hidden="true">“</span>
          <blockquote>“{person.quote}”</blockquote>
          <div className="alumni-voice-credit">
            <p className="person-name">{person.name}</p>
            <p className="alumni-voice-batch">{person.batch}</p>
          </div>
        </motion.article>
      ))}
    </Marquee>
  );
}
