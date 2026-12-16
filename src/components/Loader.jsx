import React, { useEffect, useState } from 'react';
import './loader.css';

export default function Loader() {
    const [visible, setVisible] = useState(true);
    const [fadeOut, setFadeOut] = useState(false);

    function finishLoader() {
        setFadeOut(true);
    }

    useEffect(() => {
        if (!visible) return;

        const originalOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';

        const timer = setTimeout(() => {
            finishLoader();
        }, 4000);

        return () => {
            clearTimeout(timer);
            document.body.style.overflow = originalOverflow;
        };
    }, [visible]);

    useEffect(() => {
        if (!fadeOut) return;

        const timer = setTimeout(() => {
            setVisible(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [fadeOut]);

    if (!visible) return null;

    return (
        <div
            className={`punchline-loader ${
                fadeOut ? 'loader-fade' : ''
            }`}
        >

            <div className="loader-content">

                {/* Punchline Logo */}

                <img
                    className="loader-logo"
                    src={
                        import.meta.env.BASE_URL +
                        'assets/images/logo.webp'
                    }
                    alt="Punchline Company"
                />

                {/* Walking Character */}

                <div className="loader-animation">

                    <img
                        className="loader-character"
                        src={
                            import.meta.env.BASE_URL +
                            'assets/images/walk.gif'
                        }
                        alt=""
                    />

                </div>

                {/* Progress Bar */}

                <div className="loader-progress">
                    <div className="loader-progress-fill"></div>
                </div>

                {/* Loading Text */}

                <p className="loader-text" role="status">
                    Loading the punchline...
                </p>

            </div>

            {/* Skip Button */}

            <button
                type="button"
                className="loader-skip"
                onClick={finishLoader}
            >
                Skip intro →
            </button>

        </div>
    );
}