import React, { useState } from 'react';

const milestones = [
    [
        '2008',
        'First stepped on stage for stand-up comedy during his college Alumni Night.',
        '#000',
        '#fff',
        '8deg',
        '2008.webp'
    ],
    [
        '2009',
        'Started learning more about stand-up comedy, although stage time was limited. Participated in Vir Das’s Hamatuer Nights and won first place in one of the events.',
        '#ffe19a',
        '#550887',
        '-6deg',
        '2009.webp'
    ],
    [
        '2010',
        'Started performing more shows with Sundeep Rao, Sanjay Manaktala and Sal Yusuf. They performed free shows wherever they could find a stage in Bangalore.',
        '#afe6fa',
        '#080808',
        '7deg',
        '2010.webp'
    ],
    
    [
        '2012',
        'Became a regular performer at The Comedy Store, Mumbai. Started performing corporate shows and was listed among India’s top 10 stand-up comedians by The Times of India.',
        '#ffe19a',
        '#550887',
        '-6deg',
        '2012.webp'
    ],
    
    [
        '2015',
        'Released his second special, “Kancheepuram to Koramangala”, and performed extensively across Bangalore and Chennai.',
        '#ffe19a',
        '#550887',
        '-6deg',
        '2015.webp'
    ],
    
    [
        '2017',
        'Started performing in Tamil and wrote the world’s first Tamil stand-up comedy special, “36 Vayathinile”. Created “Acadummy Awards”, a mock Kollywood awards show, and travelled to the UK for a tour with Alexander Babu.',
        '#000',
        '#fff',
        '8deg',
        '2017.webp'
    ],
    [
        '2018',
        'Performed his Tamil special internationally in Dubai and Singapore. The biriyani segment from “36 Vayathinile” went viral.',
        '#ffe19a',
        '#550887',
        '-6deg',
        '2018.webp'
    ],
    [
        '2019',
        'Wrote his fifth special, “Mr Family Man”, and toured across Dubai, Singapore, Malaysia, USA, UK and Australia. The special was picked up by Amazon Prime Video. He also became a judge on Comicstaan Tamil.',
        '#afe6fa',
        '#080808',
        '7deg',
        '2019.webp'
    ],
    
    [
        '2023',
        'Continued the “Family Man Returns” tour, expanding to cities such as Karur, Salem, Erode and Trichy, and countries including Germany, Netherlands, Ireland, Bahrain, Kuwait and Canada.',
        '#000',
        '#fff',
        '8deg',
        '2023.webp'
    ],
    
    [
        '2026',
        'Wrote and began touring with his ninth special, “Naanum Foodie Dhaan”. Completed 18 years in stand-up comedy and decided to give back to the art form by establishing Punchline Company Pvt Ltd to teach comedy.',
        '#000',
        '#fff',
        '8deg',
        '2026.webp'
    ],
];

export default function Journey() {

    const [selected, setSelected] = useState(0);

    const currentMilestone = milestones[selected];

    function moveBetweenTabs(event, index) {

        const directions = {
            ArrowLeft: -1,
            ArrowRight: 1,
            Home: -index,
            End: milestones.length - 1 - index
        };

        const step = directions[event.key];

        if (step === undefined) return;

        event.preventDefault();

        const next =
            (index + step + milestones.length) %
            milestones.length;

        setSelected(next);

        document
            .getElementById('journey-tab-' + next)
            ?.focus();

    }

    return (

        <section className="journey grid-paper">

            <h2>
                How Praveen <mark>got here</mark>
            </h2>

            {/* Journey Image and Content */}

            <article
                className="journey-card"
                id="journey-panel"
                role="tabpanel"
                aria-labelledby={'journey-tab-' + selected}
            >

               <img
                    key={currentMilestone[0]}
                    className="journey-photo"
                    src={`${import.meta.env.BASE_URL}assets/images/${currentMilestone[5]}`}
                    alt={`Praveen Kumar in ${currentMilestone[0]}`}
                    onError={(event) => {
                        console.error(
                            'Image not found:',
                            event.currentTarget.src
                        );
                    }}
                />

                <div
                    className="journey-copy"
                    key={'content-' + selected}
                >

                    <h3 className="display journey-selected-year">
                        {currentMilestone[0]}
                    </h3>

                    <p>
                        {currentMilestone[1]}
                    </p>

                </div>

            </article>


            {/* Year Timeline */}

            <div
                className="timeline journey-stages"
                role="tablist"
                aria-label="Praveen’s career milestones"
            >

                {milestones.map(
                    ([label, , colour, ink, rotation], index) => (

                        <button
                            type="button"
                            key={label}
                            id={'journey-tab-' + index}
                            className="year"
                            role="tab"
                            aria-controls="journey-panel"
                            aria-selected={selected === index}
                            tabIndex={selected === index ? 0 : -1}
                            style={{
                                '--year-color': colour,
                                '--year-text': ink,
                                '--year-tilt': rotation
                            }}
                            onClick={() => setSelected(index)}
                            onKeyDown={event =>
                                moveBetweenTabs(event, index)
                            }
                        >

                            {label}

                        </button>

                    )
                )}

            </div>

        </section>

    );

}