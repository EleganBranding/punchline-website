import React, { useLayoutEffect, useRef, useState } from 'react';
import './fourways.css';

export default function FourWays() {

    const sectionRef = useRef(null);
    const stickyRef = useRef(null);
    const layoutRef = useRef(null);
    const placeholderRef = useRef(null);
    const playerRef = useRef(null);
    const videoRef = useRef(null);

    const [playing, setPlaying] = useState(false);

    useLayoutEffect(() => {

        const section = sectionRef.current;
        const sticky = stickyRef.current;
        const layout = layoutRef.current;
        const placeholder = placeholderRef.current;
        const player = playerRef.current;
        const video = videoRef.current;

        let frame = 0;

        const clamp = value =>
            Math.max(0, Math.min(1, value));

        function updateAnimation() {

            frame = 0;

            const sectionRect =
                section.getBoundingClientRect();

            const stickyRect =
                sticky.getBoundingClientRect();

            const imageRect =
                placeholder.getBoundingClientRect();

            const screenHeight = window.innerHeight;

            const stickyTop = Math.min(
                0,
                screenHeight - stickyRect.height
            );

            const scrollDistance =
                section.offsetHeight - sticky.offsetHeight;

            const progress = scrollDistance > 0
                ? clamp(
                    (stickyTop - sectionRect.top)
                    / scrollDistance
                )
                : 0;

            // Animation starting and ending position

            const t = clamp((progress - 0.08) / 0.76);

            // Smooth expansion

            const expand = t * t * (3 - 2 * t);

            sticky.style.top = stickyTop + 'px';

            // Fade heading and right content

            layout.style.opacity =
                1 - clamp(t * 3);

            // Video horizontal position

            player.style.left =
                (imageRect.left - stickyRect.left)
                * (1 - expand) + 'px';

            // Video vertical position

            player.style.top =
                (
                    (imageRect.top - stickyRect.top)
                    * (1 - expand)
                    - stickyTop * expand
                ) + 'px';

            // Video width expansion

            player.style.width =
                (
                    imageRect.width +
                    (stickyRect.width - imageRect.width)
                    * expand
                ) + 'px';

            // Video height expansion

            player.style.height =
                (
                    imageRect.height +
                    (screenHeight - imageRect.height)
                    * expand
                ) + 'px';

            // Remove rounded corners

            player.style.borderRadius =
                20 * (1 - expand) + 'px';

            // Remove yellow border

            player.style.setProperty(
                '--accent',
                1 - clamp(t * 3)
            );
        }

        function handleScroll() {

            if (!frame) {
                frame = requestAnimationFrame(
                    updateAnimation
                );
            }

        }

        function handleResize() {

            sticky.style.width =
                document.documentElement.clientWidth + 'px';

            handleScroll();
        }

        const resizeObserver = new ResizeObserver(
            handleResize
        );

        resizeObserver.observe(layout);
        resizeObserver.observe(sticky);

        // Pause video after leaving the section

        const videoObserver = new IntersectionObserver(
            ([entry]) => {

                if (!entry.isIntersecting) {
                    video.pause();
                }

            }
        );

        videoObserver.observe(player);

        window.addEventListener(
            'scroll',
            handleScroll,
            { passive: true }
        );

        window.addEventListener(
            'resize',
            handleResize
        );

        sticky.style.width =
            document.documentElement.clientWidth + 'px';

        updateAnimation();

        return () => {

            resizeObserver.disconnect();
            videoObserver.disconnect();

            window.removeEventListener(
                'scroll',
                handleScroll
            );

            window.removeEventListener(
                'resize',
                handleResize
            );

            cancelAnimationFrame(frame);

        };

    }, []);

    function playVideo() {

        videoRef.current.play().catch(error => {
            console.error('Video playback failed', error);
        });

    }

    return (

        <section
            className="ci-scroll"
            ref={sectionRef}
        >

            <div
                className="ci-stage grid-paper"
                ref={stickyRef}
            >

                <div
                    className="ci-layout"
                    ref={layoutRef}
                >

                    {/* SECTION HEADING */}

                    <h2>
                        Corporate <mark>Ideas</mark>
                    </h2>

                    <div className="ci-row">

                        {/* LEFT VIDEO SPACE */}

                        <div
                            className="ci-slot"
                            ref={placeholderRef}
                            aria-hidden="true"
                        />

                        {/* RIGHT SIDE CONTENT */}

                        <div className="ci-copy">

                            <h3>
                                Your team has ideas.
                                <br />
                                Are those ideas landing?
                            </h3>

                            <p>
                                Punchline uses the craft of comedy
                                to help people communicate, think
                                and connect better. From workplace
                                teams and college students to
                                aspiring performers and live
                                audiences, we make learning more
                                engaging and memorable.
                            </p>

                        </div>

                    </div>

                </div>

                {/* EXPANDING VIDEO */}

                <div
                    className="ci-player"
                    ref={playerRef}
                >

                    <video
                        ref={videoRef}
                        src={
                            import.meta.env.BASE_URL +
                            'assets/videos/corporate.mp4'
                        }
                        playsInline
                        preload="metadata"
                        controls={playing}
                        onPlay={() => setPlaying(true)}
                        onEnded={() => setPlaying(false)}
                        aria-label="Punchline corporate video"
                    />

                    {/* CUSTOM PLAY BUTTON */}

                    {!playing && (

                        <button
                            type="button"
                            className="ci-play"
                            onClick={playVideo}
                            aria-label="Play video"
                        >

                            <svg
                                viewBox="0 0 48 48"
                                aria-hidden="true"
                            >

                                <path
                                    fill="currentColor"
                                    d="M11 8 Q11 3 16 6
                                       L42 21 Q47 24 42 27
                                       L16 42 Q11 45 11 40Z"
                                />

                            </svg>

                        </button>

                    )}

                </div>

            </div>

            {/* SCROLL CONTROL DISTANCE */}

            <div className="ci-travel" />

        </section>

    );
}