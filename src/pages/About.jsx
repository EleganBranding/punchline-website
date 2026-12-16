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
                        <mark className="hover-highlight">
                            Exists.
                        </mark>
                    </h1>

                    <p>
                        We use the craft of comedy to help people
                        communicate, think and connect better. We
                        bring that approach to workplace training,
                        college programmes, public workshops and
                        live comedy.
                    </p>

                    <ActionButton
                        type="button"
                        className="btn"
                        action="Enquire now"
                    >
                        Enquire now
                    </ActionButton>

                </div>

                <div className="hero-visual">

                    <img
                        src={
                            import.meta.env.BASE_URL +
                            'assets/images/about-hero1.png'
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
                        To make the world a more connected, creative and expressive place through the power of humour, communication and human connection.

                        We envision a world where humour is more than entertainment where it inspires ideas, builds connections, transforms perspectives and creates meaningful experiences.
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
                            'assets/images/thinker.webp'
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
                        To bring the art of humour and creative communication into everyday life, work and learning.

                        Through innovative experiences, engaging programs and impactful storytelling, we aim to help individuals and organisations communicate better, think creatively, connect meaningfully and discover the power of laughter.
                    </p>

                </div>

            </section>


            {/* =====================================
               MEET THE FOUNDER
            ===================================== */}

            <FounderPanel
                id="praveen"
                heading="Meet the founder"
            >

                <p>
                    Praveen Kumar is a pioneer of Tamil
                    stand-up known for his clean, family-friendly
                    comedy. He has created eight solo specials,
                    including <em>Family Man</em> on Amazon
                    Prime Video and <em>Family Man Returns</em>{' '}
                    on YouTube, and appeared as a judge on{' '}
                    <em>Comicstaan</em>.
                </p>

                <p>
                    With Punchline, he brings what he learned
                    on stage about paying attention, finding
                    a perspective and connecting with an
                    audience into workshops and programmes.
                </p>

                <Link className="btn" to="/contact">
                    Work with Praveen
                </Link>

            </FounderPanel>


            {/* =====================================
               PRAVEEN'S JOURNEY
            ===================================== */}

            <Journey />

        </main>
    );
}