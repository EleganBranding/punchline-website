import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function ComingSoon() {
  const programme = useLocation().pathname === '/campus' ? 'Campus' : 'Live';
  return (
    <main className="soon grid-paper">
      <div>
        <span className="eyebrow">PUNCHLINE {programme.toUpperCase()}</span>
        <h1>Give students a room to  <mark>find their voice.</mark></h1>
        <p>A classroom presentation, a club pitch or a placement interview all start with the same challenge: saying something in your own words 
          and helping someone else see why it matters. Punchline brings observation, storytelling and humour into that conversation.</p>
          <b><p>Planning a campus programme?</p></b>
          <p>Tell us about your students, the occasion and what you want them to take away.</p>
       {/* <p>Our {programme} page is coming soon. Get in touch for {programme === 'Campus' ? 'college programmes' : 'show bookings and partnerships'}.</p>*/}
        <Link className="btn" to={'/contact?programme=' + programme}>Discuss a campus programme</Link>
      </div>
      <img src={import.meta.env.BASE_URL + 'assets/images/MKP05349.webp'} alt="Praveen Kumar pointing towards the announcement" />
    </main>
  );
}
