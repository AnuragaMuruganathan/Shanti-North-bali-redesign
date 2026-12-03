'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { rooms } from '@/lib/data';
import { ResponsiveImage } from './ResponsiveImage';

export function RoomExplorer() {
  const [active, setActive] = useState(2);
  const reduceMotion = useReducedMotion();
  const room = rooms[active];

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    let next = active;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (active + 1) % rooms.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (active - 1 + rooms.length) % rooms.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = rooms.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`room-tab-${next}`)?.focus();
  }

  return (
    <div className="rooms-layout">
      <div className="rooms-intro">
        <h2 id="villas-title">Rooms with Balinese soul</h2>
        <p>Traditional Javanese carvings, modern comforts and views into nature.</p>
        <div className="room-tabs" role="tablist" aria-label="Choose a room" aria-orientation="vertical" onKeyDown={handleKeyDown}>
          {rooms.map((item, index) => (
            <button
              key={item.name}
              id={`room-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls="room-panel"
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
            >
              <span>{item.name}</span>
              <span>{item.size}</span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          className="room-panel"
          id="room-panel"
          role="tabpanel"
          aria-labelledby={`room-tab-${active}`}
          key={room.name}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22 }}
        >
          <div className="room-image">
            <ResponsiveImage
              base={`/images/${room.image}`}
              alt={`${room.name} at Shanti North Bali`}
              sizes="(max-width: 767px) 100vw, 58vw"
              width={1440}
              height={960}
            />
          </div>
          <div className="room-details">
            <div>
              <h3>{room.name}</h3>
              <p>{room.description}</p>
            </div>
            <ul aria-label="Room features">
              {room.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <div className="room-booking">
              <div>
                <strong>{room.rate}</strong>
                <span>{room.guests} · {room.bed}</span>
              </div>
              <a
                className="button button-dark"
                href={`https://wa.me/628123824800?text=${encodeURIComponent(`Hello Shanti, I would like to enquire about the ${room.name}.`)}`}
                target="_blank"
                rel="noreferrer"
              >
                Enquire about this room
              </a>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
