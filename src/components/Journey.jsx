import React, { useState } from 'react';

const milestones = [
  ['2000', 'Praveen studied at BITS Pilani, earned an MBA and worked in corporate marketing before moving into comedy.', '#000', '#fff', '8deg'],
  ['2005', 'He went on to help pioneer Tamil stand-up, building his act around everyday observations and clean, family-friendly comedy.', '#ffe19a', '#550887', '-6deg'],
  ['2007', 'His solo specials include Family Man and Family Man Returns. He also appeared as a judge on Comicstaan.', '#afe6fa', '#080808', '7deg'],
  ['2012', 'He now brings techniques from comedy into practical training for people who want to communicate more clearly and confidently.', '#feb60b', '#080808', '-5deg'],
  ['2017', 'He went on to help pioneer Tamil stand-up, building his act around everyday observations and clean, family-friendly comedy.', '#ffe19a', '#550887', '-6deg'],
  ['2021', 'Praveen studied at BITS Pilani, earned an MBA and worked in corporate marketing before moving into comedy.', '#000', '#fff', '8deg'],
   ['2026', 'His solo specials include Family Man and Family Man Returns. He also appeared as a judge on Comicstaan.', '#afe6fa', '#080808', '7deg'],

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
      <h2>Praveen’s <mark>journey</mark><br />to Punchline</h2>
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
