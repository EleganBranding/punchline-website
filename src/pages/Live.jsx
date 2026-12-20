import React from 'react';
import { Link } from 'react-router-dom';

export default function Live() {
    return (
        <main className="soon grid-paper">

            <div>

                <span className="eyebrow">
                    PUNCHLINE LIVE
                </span>

                <h1>
                    Good stories.
                    <br />
                    <mark>A room laughing together.</mark>
                </h1>

                <p>
                    Live stand-up brings people together around something they recognise but might never have said out loud. 
                    If you’re planning an event or exploring a show partnership, tell us what you have in mind.
                </p>
                <p>
                    <strong>
                        Planning a show?
                    </strong>
                    <br />
                   Share the city, venue or event type, possible dates and who’ll be in the audience.
                </p>


                <Link
                    className="btn"
                    to="/contact?programme=Live"
                >
                    Enquire about a live show
                </Link>

            </div>

            <img
                src={
                    import.meta.env.BASE_URL +
                    'assets/images/MKP05349.webp'
                }
                alt="Praveen Kumar"
            />

        </main>
    );
}