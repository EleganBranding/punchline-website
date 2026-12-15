import React, { useState } from 'react';

const people = ['Raj', 'Sathish', 'Paul'];

export default function Testimonials() {
  const [current, setCurrent] = useState(1);
  const move = step => setCurrent(index => (index + step + people.length) % people.length);
  return (
    <section className="testimonials video-stories" aria-label="Testimonials">
      <h2>Find <mark>our</mark> testimonials</h2>
      <div className="story-track">
        {people.map((person, index) => {
          const position = ['centre', 'right', 'left'][(index - current + people.length) % people.length];
          return (
            <figure className={'story ' + position} key={person} aria-current={position === 'centre'}>
              <div><i aria-hidden="true" /><span>Video coming soon</span></div>
              <figcaption className="display">{person}</figcaption>
            </figure>
          );
        })}
        <button className="step-arrow" aria-label="Previous testimonial" onClick={() => move(-1)}>‹</button>
        <button className="step-arrow" aria-label="Next testimonial" onClick={() => move(1)}>›</button>
      </div>
    </section>
  );
}
