import React, { useState } from 'react';

const modules = [
  ['Notice More', 'Spot the details, tensions and shared experiences that make an idea relatable.', 'notice.webp'],
  ['Find the Angle', 'Try a new perspective. Use contrast or an unexpected comparison to make a familiar idea interesting.', 'thinker.webp'],
  ['Structure the Story', 'Turn your observation into a story with a clear opening, a point of tension and a takeaway.', 'paper-plane.webp'],
  ['Deliver with Timing', 'Read the room and use pace, pauses and emphasis to help the message land.', 'trainer.webp'],
];

export default function FourWays() {
  const [active, setActive] = useState(null);
  return (
    <section className="four-ways purple-dots">
      <h2>Four ways to <mark>unlock</mark> a stronger message.</h2>
      <div className="ways-grid">
        {modules.map(([label, description, image], index) => (
          <button type="button" key={label} className={'way' + (active === index ? ' is-open' : '')}
            aria-expanded={active === index} aria-label={label} aria-controls={'module-' + index}
            onClick={() => setActive(current => current === index ? null : index)}>
            <img src={import.meta.env.BASE_URL + 'assets/images/' + image} alt="" loading="lazy" />
            <span className="way-content">
              <strong>{label}</strong>
              <span className="way-description" id={'module-' + index}>{description}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
