import React from 'react';
import { ActionButton, Wordbar } from '../components/Shared.jsx';
import { ClosingPanel, FormatCards } from '../components/ProgrammeSections.jsx';
import FourWays from '../components/FourWays.jsx';

import WorkplaceCarousel from '../components/WorkplaceCarousel.jsx';

const formats = [
  {
    duration: '60 minutes',
    title: 'The Introduction',
    description: 'An interactive keynote on finding the interesting idea inside an ordinary workplace message.',
    audience: 'Conferences, offsites, town halls and learning weeks.',
  },
  {
    duration: 'Half day',
    title: 'The Workshop',
    description: 'Find the angle, frame the idea and practise making a real workplace message clearer and more memorable.',
    audience: 'Teams working on updates, pitches or stakeholder presentations.',
  },
  {
    duration: 'Full day',
    title: 'The Masterclass',
    description: 'Build and deliver a business message using perspective, storytelling, timing and audience awareness.',
    audience: 'Teams ready to rehearse and get feedback on a real communication challenge.',
  },
  {
    duration: 'Six sessions',
    title: 'Executive Communication Lab',
    description: 'One-to-one coaching to structure, rehearse and refine an important leadership speech or presentation.',
    audience: 'Executives and leaders preparing for a high-stakes audience.',
  },
].map(format => ({ ...format, action: 'Corporate enquiry: ' + format.title, label: 'Enquire about this format' }));

export default function Corporate() {
  return (
    <main>
      <section className="hero hero-inner dots">
        <div className="hero-copy">
          <span className="eyebrow">PUNCHLINE UNLOCKED</span>
          <h1>Make your message <mark>land.</mark></h1>
          <p>Comedy-led communication training for workplace teams and leaders. Learn how to make presentations, updates and everyday conversations clearer, more engaging and easier to remember.</p>
          <div className="detail-actions">
            <ActionButton className="btn" action="Corporate enquiry">Enquire now</ActionButton>
           <a
              href={import.meta.env.BASE_URL + 'assets/pdf/Punchline_Flyer.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
          >
              View PDF
          </a>

          </div>
        </div>
        <div className="hero-visual">
          <img src={import.meta.env.BASE_URL + 'assets/images/about-hero2.png'} alt="Illustration of a trainer leading a team conversation" />
        </div>
      </section>
      <Wordbar />
      <WorkplaceCarousel />
      <FourWays />
      <FormatCards id="workshop-formats" title="Choose your" highlight="workshop format" formats={formats} />
      <ClosingPanel lead="Bring us your next" highlight="communication challenge." description="Tell us who’s in the room and what you want them to do differently. We’ll help you choose a format that fits." action="Corporate enquiry" label="Enquire about a workshop" />
    </main>
  );
}
