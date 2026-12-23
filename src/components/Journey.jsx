import React, { useState } from 'react';

const milestones = [
    [
        '2008',
        'First stepped on stage for stand-up comedy during his college Alumni Night.',
        '#000',
        '#fff',
        '8deg',
        'trainer.png'
    ],
    [
        '2009',
        'Started learning more about stand-up comedy, although stage time was limited. Participated in Vir Das’s Hamatuer Nights and won first place in one of the events.',
        '#ffe19a',
        '#550887',
        '-6deg',
        '2009.jpg'
    ],
    [
        '2010',
        'Started performing more shows with Sundeep Rao, Sanjay Manaktala and Sal Yusuf. They performed free shows wherever they could find a stage in Bangalore.',
        '#afe6fa',
        '#080808',
        '7deg',
        '2010.jpg'
    ],
    [
        '2011',
        'Started performing at India’s first comedy club, The Comedy Store in Mumbai, and became a regular at open mics in Bangalore, with support from Sanjay Manaktala and Sundeep Rao.',
        '#000',
        '#fff',
        '8deg',
        '2011.jpg'
    ],
    [
        '2012',
        'Became a regular performer at The Comedy Store, Mumbai. Started performing corporate shows and was listed among India’s top 10 stand-up comedians by The Times of India.',
        '#ffe19a',
        '#550887',
        '-6deg',
        '2012.jpg'
    ],
    [
        '2013',
        'Started performing more corporate shows and working on his first special. Performed across major Indian cities, including Delhi, Gurgaon, Mumbai, Goa, Pune, Jaipur, Hyderabad, Cochin, Bangalore, Chennai, Mysore, Coimbatore and Vizag.',
        '#afe6fa',
        '#080808',
        '7deg',
        '2013.jpg'
    ],
    [
        '2014',
        'A defining year in his career. Performed his first special, “The Tickle Minded”, and quit his corporate job to pursue stand-up comedy full-time.',
        '#000',
        '#fff',
        '8deg',
        '2014.jpg'
    ],
    [
        '2015',
        'Released his second special, “Kancheepuram to Koramangala”, and performed extensively across Bangalore and Chennai.',
        '#ffe19a',
        '#550887',
        '-6deg',
        '2015.jpg'
    ],
    [
        '2016',
        'Started touring extensively with his third special, “Orthodoxically Me”, and began being managed by Evam Standup Tamasha.',
        '#afe6fa',
        '#080808',
        '7deg',
        '2016.jpg'
    ],
    [
        '2017',
        'Started performing in Tamil and wrote the world’s first Tamil stand-up comedy special, “36 Vayathinile”. Created “Acadummy Awards”, a mock Kollywood awards show, and travelled to the UK for a tour with Alexander Babu.',
        '#000',
        '#fff',
        '8deg',
        '2017.jpg'
    ],
    [
        '2018',
        'Performed his Tamil special internationally in Dubai and Singapore. The biriyani segment from “36 Vayathinile” went viral.',
        '#ffe19a',
        '#550887',
        '-6deg',
        '2018.jpg'
    ],
    [
        '2019',
        'Wrote his fifth special, “Mr Family Man”, and toured across Dubai, Singapore, Malaysia, USA, UK and Australia. The special was picked up by Amazon Prime Video. He also became a judge on Comicstaan Tamil.',
        '#afe6fa',
        '#080808',
        '7deg',
        '2019.jpg'
    ],
    [
        '2020',
        'Performed the second edition of “Acadummy Awards”. Wrote his sixth special, “Kancheepuram Maapla”, and adapted to performing primarily online.',
        '#000',
        '#fff',
        '8deg',
        '2020.jpg'
    ],
    [
        '2021',
        'Performed “Kancheepuram Maapla” online and in select cities with alternate seating arrangements. Continued delivering corporate shows through virtual platforms.',
        '#ffe19a',
        '#550887',
        '-6deg',
        '2021.jpg'
    ],
    [
        '2022',
        'Wrote and performed his seventh special, “Family Man Returns”, beginning an extensive two-year tour.',
        '#afe6fa',
        '#080808',
        '7deg',
        '2022.jpg'
    ],
    [
        '2023',
        'Continued the “Family Man Returns” tour, expanding to cities such as Karur, Salem, Erode and Trichy, and countries including Germany, Netherlands, Ireland, Bahrain, Kuwait and Canada.',
        '#000',
        '#fff',
        '8deg',
        '2023.jpg'
    ],
    [
        '2024',
        'Wrote and began touring with his eighth special, “8”. The two-year tour included two USA tours with the same show.',
        '#ffe19a',
        '#550887',
        '-6deg',
        '2024.jpg'
    ],
    [
        '2025',
        'Continued touring with “8”, expanding his European performances to Belgium and France, alongside Germany and the Netherlands.',
        '#afe6fa',
        '#080808',
        '7deg',
        '2025.jpg'
    ],
    [
        '2026',
        'Wrote and began touring with his ninth special, “Naanum Foodie Dhaan”. Completed 18 years in stand-up comedy and decided to give back to the art form by establishing Punchline Company Pvt Ltd to teach comedy.',
        '#000',
        '#fff',
        '8deg',
        '2026.jpg'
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