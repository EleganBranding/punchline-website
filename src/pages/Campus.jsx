import React from 'react';
import { Link } from 'react-router-dom';

export default function Campus() {
    return (
        <main className="soon grid-paper">

            <div>

                <span className="eyebrow">
                    PUNCHLINE CAMPUS
                </span>

                <h1>
                    Give students a room to{' '}
                    <mark>find their voice.</mark>
                </h1>

                <p>
                    A classroom presentation, a club pitch or a
                    placement interview all start with the same
                    challenge: saying something in your own words
                    and helping someone else see why it matters.
                    Punchline brings observation, storytelling and
                    humour into that conversation.
                </p>

                <p>
                    <strong>
                        Planning a campus programme?
                    </strong>
                    <br />
                    Tell us about your students, the occasion and
                    what you want them to take away.
                </p>

                <Link
                    className="btn"
                    to="/contact?programme=Campus"
                >
                    Discuss a campus programme
                </Link>

            </div>

            <img
                src={
                    import.meta.env.BASE_URL +
                    'assets/images/MKP05349.webp'
                }
                alt="Praveen Kumar pointing towards the announcement"
            />

        </main>
    );
}