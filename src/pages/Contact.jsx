
import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { email } from '../components/Shared.jsx';

export default function Contact() {
  const [params] = useSearchParams();
  const topic = params.get('programme');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  async function submitEnquiry(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append(
      'programme',
      topic || 'General enquiry'
    );

    setLoading(true);
    setStatus('');

    try {
      const response = await fetch(
        import.meta.env.BASE_URL + 'send-mail.php',
        {
          method: 'POST',
          body: formData
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="contact-page grid-paper">
      <section>
        <h1>Get in <mark>touch.</mark></h1>

        <img
          src={import.meta.env.BASE_URL + 'assets/images/c1.webp'}
          alt="Praveen Kumar at his laptop"
        />

        <a href="tel:+917845884779">
          +91 78458 84779
        </a>

        <a href={'mailto:' + email}>{email}</a>
      </section>

      <form
        className="enquiry-form"
        onSubmit={submitEnquiry}
      >
        <h2>Enquire <mark>here</mark></h2>

        {topic && <strong>{topic}</strong>}

        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
          />
        </label>

        <label>
          Email address
          <input
            name="sender"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>

        <label>
          Message
          <textarea
            name="message"
            rows={5}
            required
            maxLength={1500}
          />
        </label>

        <button
          className="btn"
          type="submit"
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Submit Enquiry'}
        </button>

        <p
          role="status"
          style={{
            color: status === 'success'
              ? '#16803c'
              : status === 'error'
              ? '#c62828'
              : 'inherit'
          }}
        >
          {status === 'success'
            ? 'Thank you! Your enquiry has been sent successfully.'
            : status === 'error'
            ? 'Unable to send your enquiry. Please try again.'
            : ''}
        </p>
      </form>
    </main>
  );
}
