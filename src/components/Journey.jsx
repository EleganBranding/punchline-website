import React, { useState } from 'react';

const milestones = [
  ['The corporate years', 'Nine years in marketing taught him what it takes to make an idea clear to people who weren’t in the room when it was conceived.', '#000', '#fff', '8deg'],
  ['The stage', 'Tamil stand-up gave him a place to test ideas in real time. Timing, word choice and the way a story begins can change how a room responds.', '#ffe19a', '#550887', '-6deg'],
  ['Punchline', 'He brought the two worlds together to help people write, deliver and refine messages for real audiences.', '#afe6fa', '#080808', '7deg'],
  
];

export default function Journey() {
  const [selected, setSelected] = useState(0);

  function moveBetweenTabs(event, index) {
    const directions = { ArrowLeft: -1, ArrowRight: 1, Home: -index, End: milestones.length - 1 - index };
    const step = directions[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = (index + step + milestones.length) % milestones.length;
    setSelected(next);
    document.getElementById('journey-tab-' + next).focus();
  }

  return (
    <section className="journey grid-paper">
      <h2>How Praveen <mark>got here</mark></h2>
      <article className="journey-card" id="journey-panel" role="tabpanel" aria-labelledby={'journey-tab-' + selected}>
        <img src={import.meta.env.BASE_URL + 'assets/images/founder.webp'} alt="" loading="lazy" />
        <div className="journey-copy"><p>{milestones[selected][1]}</p></div>
      </article>
      <div className="timeline journey-stages" role="tablist" aria-label="Praveen’s career milestones">
        {milestones.map(([label, , colour, ink, rotation], index) => (
          <button type="button" key={label} id={'journey-tab-' + index} className="year" role="tab"
            aria-controls="journey-panel" aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
            style={{ '--year-color': colour, '--year-text': ink, '--year-tilt': rotation }}
            onClick={() => setSelected(index)} onKeyDown={event => moveBetweenTabs(event, index)}>
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
