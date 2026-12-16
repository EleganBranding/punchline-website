import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wordbar } from '../components/Shared.jsx';
import { ClosingPanel, FormatCards, SectionLink } from '../components/ProgrammeSections.jsx';

const formats = [
  {
    duration: 'One day',
    title: 'Stand-up Workshop',
    description: 'Learn the basics of stand-up, find your comic voice and stage persona, write a joke and practise stage presence and delivery.',
    action: 'Academy batch enquiry: One-day workshop',
    label: 'Ask about this workshop',
  },
  {
    duration: 'Two days',
    title: 'Stand-up Masterclass',
    description: 'Cover the workshop fundamentals, then write your first five minutes of material and perform in front of a live audience.',
    action: 'Academy batch enquiry: Two-day masterclass',
    label: 'Ask about this masterclass',
  },
];

const steps = [
    {
        title: 'Discover',
        description: 'Find your comic perspective and notice what makes your everyday experiences funny.',
        image: 'notice.webp',
    },
    {
        title: 'Create',
        description: 'Use stand-up techniques to develop your own material.',
        image: 'thinker.webp',
    },
    {
        title: 'Practise',
        description: 'Rehearse your material and refine it with feedback.',
        image: 'paper-plane.webp',
    },
    {
        title: 'Perform',
        description: 'Step on stage and perform for a live audience in the two-day masterclass.',
        image: 'trainer.webp',
    },
];

export default function Academy() {
  const [active, setActive] = useState(null);
  return (
    <main>
      <section className="hero hero-inner dots">
        <div className="hero-copy">
          <span className="eyebrow">PUNCHLINE ACADEMY</span>
          <h1>Find your <mark>comic voice.</mark></h1>
          <p>Ever told a story that made your friends laugh and wondered if it could work on stage? Learn to spot the funny, turn it into original material and deliver it with confidence. First-timers are welcome.</p>
          <div className="detail-actions">
            <SectionLink id="academy-programmes">Explore programmes</SectionLink>
            <SectionLink id="upcoming">Upcoming classes</SectionLink>
          </div>
        </div>
        <div className="hero-visual academy-hero-visual">
          <img src={import.meta.env.BASE_URL + 'assets/images/trainer.webp'} alt="Line illustration of Praveen leading a session" />
        </div>
      </section>
      <Wordbar />
      <FormatCards id="academy-programmes" title="Choose your" highlight="programme" formats={formats} />
      <section className="four-ways purple-dots">

    <h2>
        The journey to the <mark>stage.</mark>
    </h2>

    <div className="ways-grid">

        {steps.map((item, index) => (

            <button
                type="button"
                key={item.title}
                className={
                    'way' + (active === index ? ' is-open' : '')
                }
                aria-expanded={active === index}
                onClick={() =>
                    setActive(previous =>
                        previous === index ? null : index
                    )
                }
            >

                <img
                    src={
                        import.meta.env.BASE_URL +
                        'assets/images/' +
                        item.image
                    }
                    alt=""
                    loading="lazy"
                />

                <span className="way-content">

                    <strong>{item.title}</strong>

                    <span className="way-description">
                        {item.description}
                    </span>

                </span>

            </button>

        ))}

    </div>

</section>
      <section className="detail-section grid-paper">
        <h2>Who can <mark>join?</mark></h2>
        <div className="academy-audience">
          <article>
            <h3 className="display">Curious about stand-up?</h3>
            <p>Come if you’ve always wanted to try stand-up, you’re developing your act, or you’re a writer, storyteller, creative or professional who wants to speak more confidently. The beginner programmes welcome people with no performance experience.</p>
          </article>
          <article>
            <h3 className="display">Learn by doing</h3>
            <p>Try practical comedy techniques, get feedback and develop a style of your own. Sessions give you room to experiment, make mistakes and improve.</p>
          </article>
        </div>
      </section>
      <section className="detail-section grid-paper schedule" id="upcoming">
        <h2>Upcoming classes <mark>and workshops</mark></h2>
        {formats.map(({title, duration}) => (
          <article key={title}>
            <div><small>{duration}</small><h3 className="display">{title}</h3></div>
            <dl>
              {['Location', 'Date', 'Time'].map(field => (
                <div key={field}><dt>{field}</dt><dd>To be announced</dd></div>
              ))}
            </dl>
            <Link className="btn" to={'/contact?programme=' + encodeURIComponent(title)}>Enquire</Link>
          </article>
        ))}
      </section>
      <ClosingPanel lead="Ask about the next" highlight="batch." description="Get in touch for upcoming dates, venue, timings, fees and registration details." action="Academy batch enquiry" label="Ask about upcoming batches" />
    </main>
  );
}
