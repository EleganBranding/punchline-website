import React from 'react';

export default function Campus() {
    return (
        <main className="campus-construction grid-paper">

            <div className="campus-construction-copy">

                <h1>
                    UNDER
                    <br />
                    <mark>CONSTRUCTION</mark>
                </h1>

                <p>
                    We’re working on our next punchline.
                    <br />
                    We’ll be back soon.
                </p>

            </div>

            <div className="campus-construction-image">

                <img
                    src={
                        import.meta.env.BASE_URL +
                        'assets/images/speaker.png.webp'
                    }
                    alt="Praveen Kumar"
                />

            </div>

        </main>
    );
}