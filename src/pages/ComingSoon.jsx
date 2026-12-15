import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function ComingSoon() {
  const programme = useLocation().pathname === '/campus' ? 'Campus' : 'Live';
  return (
    <main className="soon grid-paper">
      <div>
        <span className="eyebrow">PUNCHLINE {programme.toUpperCase()}</span>
        <h1>Work in <mark>progress.</mark></h1>
        <p>Our {programme} page is coming soon. Get in touch for {programme === 'Campus' ? 'college programmes' : 'show bookings and partnerships'}.</p>
        <Link className="btn" to={'/contact?programme=' + programme}>Contact us</Link>
      </div>
      <img src={import.meta.env.BASE_URL + 'assets/images/MKP05349.webp'} alt="Praveen Kumar pointing towards the announcement" />
    </main>
  );
}
