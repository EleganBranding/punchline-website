import React, { useEffect, useState } from 'react';
import './workplace-carousel.css';

const slides = [
  {
    title: 'Observe',
    description: 'Notice the words, reactions and everyday details that show you what matters to your audience.',
    image: 'comicstaan.webp',
    alt: 'Praveen listening during a group discussion',
  },
  {
    title: 'Find the Friction',
    description: 'Spot the tension, contradiction or unanswered question that gives the audience a reason to listen.',
    image: 'meeting.webp',
    alt: 'People sharing ideas around a table',
  },
  {
    title: 'Shift the perspective',
    description: 'Look at a familiar situation from another point of view. Try describing the issue from your listener’s side.',
    image: 'thinker.webp',
    alt: 'Illustration of a person studying a lightbulb',
    illustration: true,
  },
  {
    title: 'Frame the idea',
    description: 'Choose the angle that makes the point easiest to grasp. A comparison, contrast or short story can give the idea shape.',
    image: 'about-hero.webp',
    alt: 'Illustration of Praveen leading a team conversation',
    illustration: true,
  },
  {
    title: 'Express It',
    description: 'Put the idea into plain, specific language and practise saying it aloud. Use timing and emphasis to guide the listener.',
    image: 'speaker.webp',
    alt: 'Praveen speaking into a microphone',
  },
  {
    title: 'Land the Message',
    description: 'Bring the story back to the main point. Make it clear what you want the audience to remember or do next.',
    image: 'trainer.webp',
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
      <h2 id="workplace-title">Workplace <mark>communication</mark></h2>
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
