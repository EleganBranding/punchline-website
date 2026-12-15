import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { email } from '../components/Shared.jsx';

export default function Contact() {
  const [params] = useSearchParams();
  const topic = params.get('programme');
  const [draft, setDraft] = useState(false);
  function prepareEmail(event) {
    event.preventDefault();
    const {name, sender, message} = Object.fromEntries(new FormData(event.currentTarget));
    const body = message + '\n\n' + name + '\n' + sender;
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Punchline enquiry – ' + (topic || name)) + '&body=' + encodeURIComponent(body);
    setDraft(true);
  }
  return (
    <main className="contact-page grid-paper">
      <section>
        <h1>Get in <mark>touch.</mark></h1>
        <img src={import.meta.env.BASE_URL + 'assets/images/MKP05284.webp'} alt="Praveen Kumar at his laptop" />
        <h2>Praveen Kumar</h2>
        <a href="tel:+917845884779">+91 78458 84779</a>
        <a href={'mailto:' + email}>{email}</a>
      </section>
      <form className="enquiry-form" onSubmit={prepareEmail}>
        <h2>Enquire <mark>here</mark></h2>
        {topic && <strong>{topic}</strong>}
        <label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label>
        <label>Email address<input name="sender" type="email" autoComplete="email" required /></label>
        <label>Message<textarea name="message" rows={5} required maxLength={1500}/></label>
        <button className="btn">Open email draft</button>
        <p role="status">{draft ? 'Send the draft in your email app. If it didn’t open, use the email address on this page.' : 'Your email app will open so you can review and send your enquiry.'}</p>
      </form>
    </main>
  );
}
