'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { experiences } from '@/lib/data';
import { ResponsiveImage } from './ResponsiveImage';

export function ExperienceExplorer() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const experience = experiences[active];

  return (
    <div className="experience-layout">
      <div className="experience-list" role="tablist" aria-label="Choose an experience">
        {experiences.map((item, index) => (
          <button
            key={item.name}
            id={`experience-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="experience-panel"
            onClick={() => setActive(index)}
          >
            <span>{item.name}</span>
            <span>{item.duration}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          className="experience-panel"
          id="experience-panel"
          role="tabpanel"
          aria-labelledby={`experience-tab-${active}`}
          key={experience.name}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22 }}
        >
          <div className="experience-image">
            <ResponsiveImage
              base={`/images/${experience.image}`}
              alt={experience.name}
              sizes="(max-width: 767px) 100vw, 58vw"
              width={720}
              height={478}
              large={false}
            />
          </div>
          <div className="experience-details">
            <div>
              <h3>{experience.name}</h3>
              <p>{experience.description}</p>
            </div>
            <div className="experience-rate">
              <span>{experience.duration}</span>
              <strong>{experience.rate}</strong>
            </div>
            <a
              className="button button-gold"
              href={`https://wa.me/628123824800?text=${encodeURIComponent(`Hello Shanti, I would like to book ${experience.name}.`)}`}
              target="_blank"
              rel="noreferrer"
            >
              Ask about this experience
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
