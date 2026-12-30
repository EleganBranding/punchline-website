import React from 'react';
import { ActionButton, Wordbar } from '../components/Shared.jsx';
import { ClosingPanel, FormatCards } from '../components/ProgrammeSections.jsx';
import FourWays from '../components/FourWays.jsx';

import WorkplaceCarousel from '../components/WorkplaceCarousel.jsx';

const formats = [
    {
        duration: '60-minute interactive session',

        title: 'UNLOCK: The Introduction',

        description:
            'What can a stand-up comedian teach us about getting a point across at work? Explore how to read a room, use a short story to make a point stick and use humour without forcing a joke.',

        audience:
            'Leadership offsites, team gatherings and company-wide learning events.',

        takeaway:
            'A check for your next meeting: What’s my point? Why should this room care? What do I want them to remember?',

        label: 'Ask about the Introduction'
    },

    {
        duration: 'Half-day interactive workshop',

        title: 'UNLOCK: The Workshop',

        description:
            'A vague brief can cost a team an afternoon. Bring a real update, handover or request for a decision. Simplify it, tell a useful story and practise saying it so people know what to do next.',

        audience:
            'Managers, project leads and teams that brief colleagues or work across functions.',

        takeaway:
            'A clearer version of a real message and a structure you can reuse: what matters, why it matters and what happens next.',

        label: 'Ask about the Workshop'
    },

    {
        duration: 'Full-day immersive masterclass',

        title: 'UNLOCK: The Masterclass',

        description:
            'Bring a presentation you actually have to give. Build the narrative, deliver it out loud, get feedback and refine it for the audience you’ll face.',

        audience:
            'Leaders, sales and client-facing teams, and specialists who pitch ideas or explain complex work.',

        takeaway:
            'The ability to use humour and stand-up comedy techniques to communicate better, engage audiences, build connections, and make every message memorable.',

        label: 'Ask about the Masterclass'
    },

    {
        duration: 'Six personalised one-to-one sessions',

        title: 'Executive Communication Lab',

        description: 'A board presentation, town hall or major pitch asks something different of a leader. Work on one high-stakes moment, from what you need to say to how you’ll say it when the room is listening. ',

        audience:
            'Founders, senior leaders and executives preparing for a specific speaking engagement.',

        takeaway:
            'A refined speech or presentation, rehearsed for the occasion, with personalised delivery notes.',

        label: 'Discuss one-to-one coaching'
    }

].map(format => ({
    ...format,
    action: 'Corporate enquiry: ' + format.title
}));

export default function Corporate() {
  return (
    <main>
      <section className="hero hero-inner dots">
        <div className="hero-copy">
          <span className="eyebrow">PUNCHLINE UNLOCKED</span>
          <h1>Make your message <mark>land.</mark></h1>
          <p>Comedy-led communication training for workplace teams and leaders. Make the next brief easier to act on, the next presentation easier to follow, and the next leadership message harder to forget.</p>
          <div className="detail-actions">
            <ActionButton className="btn" action="Corporate enquiry">Discuss a corporate programme</ActionButton>
           {/*<a
              href={import.meta.env.BASE_URL + 'assets/pdf/Punchline_Flyer.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
          >
              View programme brochure
          </a>*/}

          </div>
        </div>
        <div className="hero-visual">
          <img src={import.meta.env.BASE_URL + 'assets/images/about-hero2.webp'} alt="Illustration of a trainer leading a team conversation" />
        </div>
      </section>
      <Wordbar />
      <WorkplaceCarousel />
      <FourWays />
      <FormatCards id="workshop-formats" title="Choose the format that" highlight="fits the work" formats={formats} /> 
      <ClosingPanel lead="Think like a comedian." highlight=" Communicate like a leader." description="Tell us what you’re preparing for, who’s in the room and what you want them to do differently afterwards." action="Corporate enquiry" label="Discuss your team’s needs" />
    </main>
  );
}
