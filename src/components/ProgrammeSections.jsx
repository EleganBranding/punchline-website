import React from 'react';
import { Link } from 'react-router-dom';
import { ActionButton } from './Shared.jsx';

export function SectionLink({ id, children }) {
  return <Link className="btn" to={{ hash: '#' + id }}>{children}</Link>;
}

export function FormatCards({ id, title, highlight, formats }) {
    return (
        <section className="detail-section grid-paper" id={id}>

            {(title || highlight) && (
                <h2>
                    {title} {highlight && <mark>{highlight}</mark>}
                </h2>
            )}

            <div className="format-grid">

                {formats.map(({
                    duration,
                    title,
                    description,
                    audience,
                    takeaway,
                    action,
                    label
                }, index) => (

                    <article className="format-card" key={title}>

                        <div
                            className="format-tab"
                            data-colour={index % 2}
                        >
                            {duration}
                        </div>

                        <div
                            className="format-body"
                            data-colour={index % 2}
                        >

                            <h3 className="display">
                                {title}
                            </h3>

                            <p>{description}</p>

                            {audience && (
                                <p>
                                    <strong>Best for</strong>
                                    <br />
                                    {audience}
                                </p>
                            )}

                            {takeaway && (
                                <p>
                                    <strong>Takeaway</strong>
                                    <br />
                                    {takeaway}
                                </p>
                            )}

                            {action && (
                                <ActionButton
                                    className="btn"
                                    action={action}
                                >
                                    {label}
                                </ActionButton>
                            )}

                        </div>

                    </article>

                ))}

            </div>

        </section>
    );
}
export function FounderPanel({ id, heading, children }) {
  return (
    <section className="founder-section detail-founder" id={id}>
      <div className="founder-card grid-paper">
        <img src={import.meta.env.BASE_URL + 'assets/images/founder.png'} alt="Praveen Kumar" loading="lazy" />
        <div className="founder-copy">
          <h2>{heading}<br /><mark>Praveen</mark> Kumar C</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export function ClosingPanel({ id, lead, highlight, description, action, label }) {
  return (
    <section className="closing detail-closing" id={id}>
      <div className="closing-paper">
        <img src={import.meta.env.BASE_URL + 'assets/images/trainer.png.webp'} alt="think like a comedian" loading="lazy" />
        <div className="closing-copy">
          <h2>{lead} <mark>{highlight}</mark></h2>
          <p>{description}</p>
          <ActionButton className="btn" action={action}>{label}</ActionButton>
        </div>
      </div>
    </section>
  );
}
