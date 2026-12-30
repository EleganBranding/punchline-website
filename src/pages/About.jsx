import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ActionButton, Wordbar } from '../components/Shared.jsx';
import { FounderPanel } from '../components/ProgrammeSections.jsx';
import Journey from '../components/Journey.jsx';
import './home-effects.css';

export default function About() {
    const visionMission = useRef(null);

    /* =====================================
       VISION & MISSION SCROLL ANIMATION
    ===================================== */

    useEffect(() => {
    const section = visionMission.current;

    if (!section) return;

    const vision = section.querySelector('.vm-vision-image');
    const mission = section.querySelector('.vm-mission-image');

    let frame = 0;

    function updateAnimation() {
        frame = 0;

        const triggerPoint = window.innerHeight * 0.55;

        const visionTop = vision.getBoundingClientRect().top;
        const missionTop = mission.getBoundingClientRect().top;

        // Vision forward and reverse

        section.classList.toggle(
            'vision-visible',
            visionTop < triggerPoint
        );

        // Mission forward and reverse

        section.classList.toggle(
            'mission-visible',
            missionTop < triggerPoint
        );
    }

    function handleScroll() {
        if (!frame) {
            frame = requestAnimationFrame(updateAnimation);
        }
    }

    window.addEventListener('scroll', handleScroll, {
        passive: true,
    });

    window.addEventListener('resize', handleScroll);

    updateAnimation();

    return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleScroll);
        cancelAnimationFrame(frame);
    };
}, []);

    return (
        <main className="about-page">

            {/* =====================================
               HERO SECTION
            ===================================== */}

            <section className="hero hero-inner dots">

                <div className="hero-copy">

                    <h1>
                        Why Punchline<br />
                        <mark >
                            Exists
                        </mark>
                    </h1>

                    <p>
                        On stage, you find out quickly whether a room is with you. At work, people might nod politely and still leave with different versions of what you said. 
                        Punchline brings the tools comedians use to notice that gap and close it into everyday communication.
                    </p>

                    {/*<ActionButton
                        type="button"
                        className="btn"
                        action="Enquire now"
                    >
                        See how we work
                    </ActionButton>*/}

                </div>

                <div className="hero-visual">

                    <img
                        src={
                            import.meta.env.BASE_URL +
                            'assets/images/about-hero1.webp'
                        }
                        alt="Illustration of a trainer leading a team conversation"
                    />

                </div>

            </section>


            {/* =====================================
               RUNNING MARQUEE
            ===================================== */}

            <Wordbar />


            {/* =====================================
               VISION & MISSION SECTION
            ===================================== */}

            <section
                className="vision-mission grid-paper"
                ref={visionMission}
            >

                {/* Centre dotted line */}

                <div className="vm-line" aria-hidden="true">
                    <i></i>
                    <i></i>
                    <i></i>
                </div>


                {/* OUR VISION - LEFT CONTENT */}

                <div className="vm-copy vm-vision-copy">

                    <h2>
                        Our<br />
                        vision
                    </h2>

                    <p>
                        More rooms where people feel heard, ideas are understood and a little humour makes it easier to connect.
                    </p>

                </div>


                {/* OUR VISION - RIGHT ILLUSTRATION */}

                <div className="vm-image mirror vm-vision-image">

                    <img
                        src={
                            import.meta.env.BASE_URL +
                            'assets/images/thinker.webp'
                        }
                        alt=""
                        loading="lazy"
                    />

                </div>


                {/* OUR MISSION - LEFT ILLUSTRATION */}

                <div className="vm-image left vm-mission-image">

                    <img
                        src={
                            import.meta.env.BASE_URL +
                            'assets/images/thinker1.webp'
                        }
                        alt=""
                        loading="lazy"
                    />

                </div>


                {/* OUR MISSION - RIGHT CONTENT */}

                <div className="vm-copy right vm-mission-copy">

                    <h2>
                        Our<br />
                        mission
                    </h2>

                    <p>
                        Teach people to notice what matters, find a fresh angle and say it in a way the room can follow. 
                        We do that through workplace programmes, 
                        stand-up training, campus conversations and live comedy.
                    </p>

                </div>

            </section>


            {/* =====================================
               MEET THE FOUNDER
            ===================================== */}

            <FounderPanel
                id="praveen"
            >
                <p className="founder-designation">
                    <strong>Founder & CEO, Punchline</strong>
                    <br />
                    Stand-up comedian and mentor on Prime Video’s
                    <br />
                    <em>Comicstaan</em> (Tamil)
                </p>

                <p className="founder-description">
                    A BITS Pilani alumnus with an MBA and nine years in
                    corporate marketing, Praveen went on to build a career in
                    Tamil stand-up. Across 2,000+ live performances worldwide,
                    he learned to spot when a story was losing people and find
                    the detail that brought them back. He now helps teams and
                    leaders apply that same skill to the conversations that
                    matter at work.
                </p>

                <a
                    className="btn"
                    href="https://www.comedianpraveen.com"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Know more about Praveen Kumar
                </a>

            </FounderPanel>


            {/* =====================================
               PRAVEEN'S JOURNEY
            ===================================== */}

            <Journey />

        </main>
    );
}