import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { Link } from 'react-router-dom';
import { Wordbar } from '../components/Shared.jsx';
import { ClosingPanel, FormatCards, SectionLink } from '../components/ProgrammeSections.jsx';

const formats = [
  {
    duration: 'One day',
    title: 'Stand-up Workshop',
    description: 'Find an observation worth writing about. Turn it into a joke, try it out loud and work on how you deliver it.',
    action: 'Academy batch enquiry: One-day workshop',
    label: 'Ask about this workshop',
  },
  {
    duration: 'Two days',
    title: 'Stand-up Masterclass',
    description: 'Build on the fundamentals, develop your first five minutes of material and perform in front of a live audience. ',
    action: 'Academy batch enquiry: Two-day masterclass',
    label: 'Ask about this masterclass',
  },
];

const steps = [
    {
        title: 'Discover',
        description: 'Notice what you find funny and why it sounds like you.',
        image: 'notice.webp',
    },
    {
        title: 'Create',
        description: 'Turn an observation into material in your own words.',
        image: 'thinker(1).webp',
    },
    {
        title: 'Practise',
        description: 'Say it out loud, get feedback and adjust the words and timing.',
        image: 'practise.webp',
    },
    {
        title: 'Perform',
        description: 'Try your material in front of a live audience in the two-day masterclass.',
        image: 'perform.webp',
    },
];

export default function Academy() {
  const [active, setActive] = useState(null);
  const [upcomingClasses, setUpcomingClasses] = useState([]);
const [loading, setLoading] = useState(true);
const [scheduleError, setScheduleError] = useState(false);

useEffect(() => {

    const sheetURL =
        'https://docs.google.com/spreadsheets/d/e/2PACX-1vSr9yAL-Rry4Ye7mVaKYsydQ2IoJeeDfRTuW9fXx05IXqozJO3TTaLCdEEEsv_BDfhBiMQGAVMiJckP/pub?gid=0&single=true&output=csv';

    async function fetchClasses() {

        try {

            setLoading(true);
            setScheduleError(false);

            const response = await fetch(sheetURL, {
                cache: 'no-store'
            });

            if (!response.ok) {
                throw new Error('Unable to load Google Sheet');
            }

            const csv = await response.text();

            const result = Papa.parse(csv, {
                header: true,
                skipEmptyLines: 'greedy',
                transformHeader: header =>
                    header.trim().toLowerCase()
            });

            if (
                !result.meta.fields?.includes('title') ||
                !result.meta.fields?.includes('status')
            ) {
                throw new Error('Google Sheet columns are incorrect');
            }

            console.log('Google Sheet Data:', result.data);

            const activeClasses = result.data.filter(
                item =>
                    item.title?.trim() &&
                    item.status?.trim().toLowerCase() === 'active'
            );

            console.log('Active Classes:', activeClasses);

            setUpcomingClasses(activeClasses);

        } catch (error) {

            console.error('Error loading classes:', error);
            setScheduleError(true);

        } finally {

            setLoading(false);

        }

    }

    fetchClasses();

}, []);
    
  return (
    <main className="academy-page">
      <section className="hero hero-inner dots">
        <div className="hero-copy">
          <span className="eyebrow">PUNCHLINE ACADEMY</span>
          <h1 className="academy-heading">
    <span>Learn Standup Comedy</span>
    <br />
    <span>Find your <mark>comic voice.</mark></span>
</h1>
          <p>The story that always makes your friends laugh might be the start of a set. Learn to spot the funny in everyday life, write original material and try it out loud. First-timers are welcome.</p>
          <div className="detail-actions">
            <SectionLink id="academy-programmes">Explore programmes </SectionLink>
            <SectionLink id="upcoming">Upcoming batches</SectionLink>
          </div>
        </div>
        <div className="hero-visual academy-hero-visual">
          <div className="hero-visual academy-hero-visual">
            <img
                src={import.meta.env.BASE_URL + 'assets/images/academy home.webp'}
                alt="Praveen Kumar"
                style={{
                    transform: 'translate(45px, 60px) scale(1.65)',
                    transformOrigin: 'center'
                }}
            />
        </div>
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
            <h3 className="display">Curious about stand-up? Start there.</h3>
            <p>Come if you’ve never held a mic, already have a few jokes in your notes app or want to get better at telling stories out loud.</p>
          </article>
          <article>
            <h3 className="display">Learn by doing</h3>
            <p>Try practical comedy techniques, get feedback and develop a style of your own. Sessions give you room to experiment, make mistakes and improve.</p>
          </article>
        </div>
      </section>
      <section
    className="detail-section grid-paper schedule"
    id="upcoming"
>

    <h2>
        Upcoming classes <mark>and workshops</mark>
    </h2>

    {loading && (
        <p className="schedule-message">
            Loading upcoming classes...
        </p>
    )}

    {!loading && scheduleError && (
        <p className="schedule-message">
            Please contact us for upcoming batch details.
        </p>
    )}

    {!loading &&
        !scheduleError &&
        upcomingClasses.length === 0 && (

        <div className="schedule-message">

            <h3>New batches coming soon!</h3>

            <p>
                Get in touch to find out when our next
                workshop or masterclass opens.
            </p>

            <Link
                className="btn"
                to="/contact?programme=Academy"
            >
                Enquire now
            </Link>

        </div>

    )}

    {upcomingClasses.map((item, index) => (

        <article key={index}>

            <div>

                <small>
                    {item.duration}
                </small>

                <h3 className="display">
                    {item.title}
                </h3>

            </div>

            <dl>

                <div>
                    <dt>Location</dt>
                    <dd>{item.location || 'To be announced'}</dd>
                </div>

                <div>
                    <dt>Date</dt>
                    <dd>{item.date || 'To be announced'}</dd>
                </div>

                <div>
                    <dt>Time</dt>
                    <dd>{item.time || 'To be announced'}</dd>
                </div>

            </dl>

            <Link
                className="btn"
                to={
                    '/contact?programme=' +
                    encodeURIComponent(item.title)
                }
            >
                Enquire
            </Link>

        </article>

    ))}

</section>
      <ClosingPanel lead="Find out when the next " highlight="batch opens." description="Ask us for dates, venue, timings, fees and registration details." action="Academy batch enquiry" label="Ask about upcoming batches" />
    </main>
  );
}
