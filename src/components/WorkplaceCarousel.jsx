import React, { useEffect, useState } from 'react';
import './workplace-carousel.css';

const slides = [
  {
    title: 'Observe',
    description: 'Notice what the room cares about and where people stop following.',
    image: 'observe.png',
    alt: 'Praveen listening during a group discussion',
  },
  {
    title: 'Find the Friction',
    description: 'Identify the question, tension or mismatch worth addressing.',
    image: 'find the friction.png',
    alt: 'People sharing ideas around a table',
  },
  {
    title: 'Shift the perspective',
    description: 'Look at the issue from the listener’s side.',
    image: 'shift the perspective.png',
    alt: 'Illustration of a person studying a lightbulb',
    illustration: true,
  },
  {
    title: 'Frame the idea',
    description: 'Choose the angle or short story that makes the point easiest to grasp.',
    image: 'frame the idea.png',
    alt: 'Illustration of Praveen leading a team conversation',
    illustration: true,
  },
  {
    title: 'Express It',
    description: 'Use plain words, good timing and humour only where it helps.',
    image: 'express it.png',
    alt: 'Praveen speaking into a microphone',
  },
  {
    title: 'Land the Message',
    description: 'Make it clear what you want people to remember, decide or do.',
    image: 'land the message.png',
    alt: 'Illustration of a trainer beside a flip chart',
    illustration: true,
  },
];

const imageBase = import.meta.env.BASE_URL + 'assets/images/';
const wrap = index => (index + slides.length) % slides.length;

export default function WorkplaceCarousel() {
  const [slide, setSlide] = useState({ index: 0, direction: 1 });
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const featured = slides[slide.index];

  function move(offset) {
    setSlide(current => ({ index: wrap(current.index + offset), direction: Math.sign(offset) }));
  }

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => move(1), 3000);
    return () => window.clearTimeout(timer);
  }, [playing, slide]);

  return (
    <section className="corporate-ideas grid-paper workplace-carousel" id="workplace-communication" aria-labelledby="workplace-title">
      <h2 id="workplace-title">How a message <mark>lands</mark></h2>
      <div className="workplace-layout" style={{ '--slide-entry': slide.direction > 0 ? '16px' : '-16px' }}>
        <div className="workplace-image" data-illustration={featured.illustration || undefined}>
          <img key={featured.image} src={imageBase + featured.image} alt={featured.alt} />
        </div>
        <div className="workplace-content">
          <div className="workplace-caption" aria-live={playing ? 'off' : 'polite'}>
            <div key={featured.title} className="workplace-caption-copy">
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>
            </div>
          </div>
          <div className="workplace-previews" aria-label="Upcoming slides">
            {[1, 2, 3].map(offset => {
              const preview = slides[wrap(slide.index + offset)];
              return (
                <button key={offset} type="button" className="workplace-preview" onClick={() => move(offset)}>
                  <img key={preview.image} src={imageBase + preview.image} alt="" />
                  <span>{preview.title}</span>
                </button>
              );
            })}
          </div>
          <div className="workplace-controls">
            <button type="button" className="workplace-arrow" aria-label="Previous slide" onClick={() => move(-1)}>
              <span aria-hidden="true" />
            </button>
            <button type="button" className="workplace-arrow workplace-arrow-next" aria-label="Next slide" onClick={() => move(1)}>
              <span aria-hidden="true" />
            </button>
            <button type="button" className="workplace-playback" onClick={() => setPlaying(current => !current)}>
              {playing ? 'Pause' : 'Play'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
