import React from 'react';
import { Link } from 'react-router-dom';
import { ActionButton, Wordbar } from '../components/Shared.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Programs from '../components/Programs.jsx';
import './home-effects.css';

export default function Home() {
 return (<main className="home-page">
<section className="hero hero-home dots">
    <div className="hero-copy">
        <span className="eyebrow">THE ART BEHIND THE LAUGHS</span>
        <h1>Does your<br />message <mark>land?</mark></h1>
        <p>A project update in front of your colleagues, First open mic in front of an audience,  addressing a room full of students: the test is the same. But are people with you? Punchline company uses what stand-up comedy teaches about finding humour, attention, timing and storytelling to help people connect with a room.
       </p>
<div className="hero-buttons">
    <Link to="/corporate" className="btn">
        Explore Corporate Programmes
    </Link>

    <Link to="/academy" className="btn">
        Explore Punchline Academy
    </Link>
</div>
    </div>
    <div className="hero-visual">
    <img
        src={import.meta.env.BASE_URL + "assets/images/speaker.webp"}
        alt="Speaker holding a microphone"
        className="hero-speaker-flip"
    />
</div>
</section>
<Wordbar />
<Programs />
<section className="stats purple-dots">
    {/*<Link className="btn" to="/about">Think about it</Link>*/}
    <h1>From corporate marketing to the<mark>comedy stage</mark></h1>
    <p>Before stand-up, Praveen Kumar spent nine years in corporate marketing. Today, the founder of Punchline brings both worlds together: the discipline of making a business point and the instinct to know when a room is slipping away.</p>
    <div className="stats-row">  
            <button className="stat" style={{"--tilt": "4deg", "--size": "13%"}} aria-label="9 Years"><b>9</b>
            <span>Years in corporate marketing </span>
            </button>
            <button className="stat" style={{"--tilt": "12deg", "--size": "13%"}} aria-label="18 Year "><b>18</b>
            <span>Years in professional comedy </span>
            </button>
            <button className="stat" style={{"--tilt": "7deg", "--size": "25%"}} aria-label="2,000 Live Show"><b>2,000+</b> 
            <span>live performances worldwide</span>   
            </button>
    </div>
</section>
<Testimonials />
<section className="founder-section">
    <div className="founder-card grid-paper">
        <img src={import.meta.env.BASE_URL + "assets/images/founder.webp"} alt="Founder portrait" className="" />
        <div className="founder-copy">
            <h2>
  Meet<br />
  <mark>
    <a
      href="https://www.comedianpraveen.com"
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: 'inherit', textDecoration: 'none' }}
    >
      Praveen Kumar
    </a>
  </mark>
</h2>
            <p>Praveen brings what he learned in corporate marketing and on the comedy stage to the conversations people have at work.</p>
            <Link className="btn" to="/about#praveen">Know more about Praveen</Link>
        </div>
    </div>
        
</section>
<section className="closing">
    <div className="closing-paper">
        
        <img
            src={import.meta.env.BASE_URL + "assets/images/trainer.webp"}
            alt="Illustration of a communication trainer"
            style={{
                transform: 'translateY(25px) scale(1.15)',
                transformOrigin: 'center bottom'
            }}
        />
        <div className="closing-copy">
            <h2>What room are you <br/> <mark>walking into</mark><br />next?</h2>
            <p>Tell us who will be there and what you want them to take away. We’ll help you choose where to start.</p>
            <div className="closing-actions">
                <ActionButton type="button" className="btn" action="Get in touch">Get in touch</ActionButton>
              
            </div>
        </div>
    </div>
</section>
</main>);
}
