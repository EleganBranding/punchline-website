
import React, {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState
} from 'react';

import {
    Link,
    NavLink,
    useLocation
} from 'react-router-dom';

import {
    FaInstagram,
    FaFacebookF,
    FaLinkedin,
    FaEnvelope,
    FaPhoneAlt
} from 'react-icons/fa';


/* =================================
   GLOBAL SETTINGS
================================= */

const ActionContext = createContext(() => {});

export const email = 'contact@punchlinecompany.com';

export const phone = '+917845884779';

export const academyInstagram =
    'https://www.instagram.com/punchlineacademy/';

export const unlockedInstagram =
    'https://www.instagram.com/punchlineunlocked/';

export const academyFacebook =
    'https://www.facebook.com/profile.php?id=61598201251351';

export const unlockedFacebook =
    'https://www.facebook.com/profile.php?id=61598135764175';

export const linkedin =
    'https://www.linkedin.com/company/punchlinecompany/';

export const instagram = academyInstagram;

const links = [
    ['/', 'Home'],
    ['/about', 'About'],
    ['/corporate', 'Corporate'],
    ['/academy', 'Academy'],
    ['/campus', 'Campus'],
    ['/live', 'Live']
];


/* =================================
   ACTION BUTTON
================================= */

export function ActionButton({
    action,
    children,
    ...props
}) {

    const open = useContext(ActionContext);

    return (
        <button
            type="button"
            {...props}
            onClick={() => open(action)}
        >
            {children}
        </button>
    );
}


/* =================================
   NAVIGATION
================================= */

function Navigation() {

    return links.map(([to, label]) => (

        <NavLink
            key={to}
            to={to}
            end
        >
            {label}
        </NavLink>

    ));
}


/* =================================
   HEADER
================================= */

export function Header() {

    const [open, setOpen] = useState(false);

    const location = useLocation();

    useEffect(() => {

        setOpen(false);

    }, [location.pathname]);

    return (

        <header className="site-header">

            <Link
                to="/"
                aria-label="Punchline Home"
            >

                <img
                    src={
                        import.meta.env.BASE_URL +
                        'assets/images/logo.webp'
                    }
                    alt="Punchline Company - The Art Behind The Laughs"
                    className="logo"
                />

            </Link>

            <nav
                id="main-nav"
                className={'nav' + (open ? ' open' : '')}
                aria-label="Main navigation"
            >

                <Navigation />

            </nav>

            <Link
                className="btn header-contact"
                to="/contact"
            >
                Contact
            </Link>

            <button
                type="button"
                className="menu-toggle"
                aria-label="Toggle navigation"
                aria-controls="main-nav"
                aria-expanded={open}
                onClick={() => setOpen(v => !v)}
            >
                ☰
            </button>

        </header>

    );
}


/* =================================
   FOOTER
================================= */

export function Footer() {

    const { pathname } = useLocation();

    return (

        <footer
            className={
                'site-footer' +
                (
                    pathname === '/'
                        ? ' home-footer'
                        : pathname === '/corporate'
                        ? ' corporate-footer'
                        : ''
                )
            }
        >

            {/* Brand */}

            <div className="footer-brand">

                <Link to="/">

                    <img
                        src={
                            import.meta.env.BASE_URL +
                            'assets/images/logo.webp'
                        }
                        alt="Punchline Company"
                    />

                </Link>

                <p>
                    Comedy-led learning. Lasting impact.
                </p>

                <a
                    className="contact-link"
                    href={`mailto:${email}`}
                >
                    {email}
                </a>

            </div>


            {/* Explore */}

            <div>

                <h3>Explore</h3>

                <Navigation />

            </div>


            {/* Connect */}

            <div className="footer-connect">

                <h3>Connect</h3>

                {/* Contact Icons */}

                <div className="footer-contact-icons">

                    <a
                        href={`tel:${phone}`}
                        aria-label="Phone"
                        title="Phone"
                    >
                        <FaPhoneAlt />
                    </a>

                    <a
                        href={`mailto:${email}`}
                        aria-label="Email"
                        title="Email"
                    >
                        <FaEnvelope />
                    </a>

                    <a
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        title="LinkedIn"
                    >
                        <FaLinkedin />
                    </a>

                </div>


                {/* Punchline Academy */}

                <div className="footer-social-row">

                    <span>Punchline Academy</span>

                    <div className="footer-social-icons">

                        <a
                            href={academyInstagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Academy Instagram"
                            title="Academy Instagram"
                        >
                            <FaInstagram />
                        </a>

                        <a
                            href={academyFacebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Academy Facebook"
                            title="Academy Facebook"
                        >
                            <FaFacebookF />
                        </a>

                    </div>

                </div>


                {/* Punchline Unlocked */}

                <div className="footer-social-row">

                    <span>Punchline Unlocked</span>

                    <div className="footer-social-icons">

                        <a
                            href={unlockedInstagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Unlocked Instagram"
                            title="Unlocked Instagram"
                        >
                            <FaInstagram />
                        </a>

                        <a
                            href={unlockedFacebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Unlocked Facebook"
                            title="Unlocked Facebook"
                        >
                            <FaFacebookF />
                        </a>

                    </div>

                </div>

            </div>


            {/* Copyright */}

            <p className="copyright">
                © 2026 Punchline Company. All rights reserved.
            </p>

        </footer>

    );
}


/* =================================
   SCROLLING WORD BAR
================================= */

export function Wordbar() {

    const words = [
        'Comedy',
        'Communication',
        'Creativity',
        'Connection'
    ];

    return (

        <section className="wordbar">

            <div className="marquee-track">

                {[0, 1].map((group) => (

                    <div
                        className="marquee-group"
                        key={group}
                        aria-hidden={group === 1}
                    >

                        {words.map((word) => (

                            <React.Fragment key={word}>

                                <span>
                                    {word}
                                </span>

                                <span className="marquee-x">
                                    ×
                                </span>

                            </React.Fragment>

                        ))}

                    </div>

                ))}

            </div>

        </section>

    );
}


/* =================================
   ACTION MESSAGES
================================= */

const messages = {

    Video:
        'The corporate video file or embed link has not been supplied yet.',

    'Download PDF':
        'The corporate brochure PDF has not been supplied yet.',

    Instagram:
        'Visit our official Instagram profile.',

    LinkedIn:
        'Visit our official LinkedIn profile.'

};


/* =================================
   ACTION PROVIDER
   ENQUIRY FORM AND POPUP
================================= */

export function ActionProvider({ children }) {

    const [action, setAction] = useState(null);

    const dialog = useRef(null);

    const [status, setStatus] = useState('');

    const [busy, setBusy] = useState(false);


    /* Open popup */

    useEffect(() => {

        if (action) {

            setStatus('');

            if (dialog.current && !dialog.current.open) {

                dialog.current.showModal();

            }

        }

    }, [action]);


    /* Close popup */

    const close = () => {

        if (dialog.current?.open) {

            dialog.current.close();

        }

        setAction(null);

    };


    /* Enquiry type */

    const enquiry = action && !messages[action];

    const topic =
        enquiry &&
        /^(Corporate enquiry|Academy batch enquiry|Live show enquiry)/.test(action)
            ? action
            : '';

    const demo =
        import.meta.env.MODE === 'prototype';


    /* Submit enquiry */

    async function submit(e) {

        e.preventDefault();

        setBusy(true);

        setStatus('');

        const form = e.currentTarget;

        try {

            /* Prototype mode */

            if (demo) {

                setStatus(
                    'Prototype form tested. No enquiry was sent.'
                );

                return;

            }


            /* Collect form details */

            const payload = Object.fromEntries(
                new FormData(form)
            );

            payload.message =
                'Enquiry for: ' + payload.programme +
                '\n\n' +
                (topic ? topic + '\n\n' : '') +
                payload.message;

            delete payload.programme;


            /* GitHub Pages email enquiry */

            if (import.meta.env.MODE === 'github') {

                const body =
                    payload.message +
                    '\n\n' +
                    payload.name +
                    '\n' +
                    payload.email;

                window.location.href =
                    'mailto:' +
                    email +
                    '?subject=' +
                    encodeURIComponent(
                        topic || 'Punchline enquiry'
                    ) +
                    '&body=' +
                    encodeURIComponent(body);

                setStatus(
                    'Send the draft in your email app. If it did not open, use the email link below.'
                );

                return;

            }


            /* Node.js backend enquiry */

            const res = await fetch('/api/enquiries', {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify(payload)

            });

            const data = await res.json();

            if (!res.ok) {

                throw new Error(
                    data.error || 'Could not save enquiry'
                );

            }

            setStatus(
                'Enquiry received. Thank you!'
            );

            form.reset();

        } catch (err) {

            setStatus(

                err.message === 'Failed to fetch'

                    ? 'Could not connect to the enquiry server. Please try again or email us.'

                    : err.message

            );

        } finally {

            setBusy(false);

        }

    }


    /* Popup layout */

    return (

        <ActionContext.Provider value={setAction}>

            {children}

            <dialog
                ref={dialog}
                className="dialog"
                aria-labelledby="dialog-title"
                onClose={() => setAction(null)}
                onClick={e => {

                    if (e.target === dialog.current) {

                        close();

                    }

                }}
            >

                <button
                    type="button"
                    className="dialog-close"
                    aria-label="Close"
                    onClick={close}
                >
                    ×
                </button>

                <h2 id="dialog-title">

                    {
                        enquiry
                            ? 'Start a conversation'
                            : action
                    }

                </h2>

                {enquiry ? (

                    <>

                        <p>
                            {
                                topic ||
                                'Tell us about your team, campus or community.'
                            }
                        </p>

                        {demo && (

                            <p className="preview-form-note">

                                Prototype form.
                                Submission is for review only.

                            </p>

                        )}

                        <form
                            key={action}
                            className="enquiry-form"
                            onSubmit={submit}
                        >

                            <label>

                                Name

                                <input
                                    name="name"
                                    required
                                    maxLength={120}
                                    autoComplete="name"
                                />

                            </label>

                            <label>

                                Email

                                <input
                                    name="email"
                                    type="email"
                                    required
                                    maxLength={254}
                                    autoComplete="email"
                                />

                            </label>

                            <label>
    Enquiry for

    <select name="programme" required defaultValue="">

        <option value="" disabled>
            Select a programme
        </option>

        <optgroup label="Punchline Academy">

            <option value="One-day workshop">
                One-day workshop
            </option>

            <option value="Two-day masterclass">
                Two-day masterclass
            </option>

        </optgroup>

        <optgroup label="Punchline Unlocked">

            <option value="Discuss a corporate workshop">
                Discuss a corporate workshop
            </option>

            <option value="60-minute interactive session">
                60-minute interactive session
            </option>

            <option value="Half-day interactive workshop">
                Half-day interactive workshop
            </option>

        </optgroup>

        <option value="General enquiry">
            General enquiry
        </option>

    </select>
</label>

<label>
    Message

    <textarea
        name="message"
        required
        maxLength={3000}
        rows={4}
    />
</label>

                            <button
                                className="btn"
                                disabled={busy}
                            >

                                {
                                    busy
                                        ? 'Sending…'
                                        : import.meta.env.MODE === 'github'
                                        ? 'Open email draft'
                                        : 'Send enquiry'
                                }

                            </button>

                            <div role="status">
                                {status}
                            </div>

                        </form>

                        <a
                            className="contact-link"
                            href={'mailto:' + email}
                        >
                            Or email Punchline
                        </a>

                    </>

                ) : (

                    <p>
                        {messages[action]}
                    </p>

                )}

            </dialog>

        </ActionContext.Provider>

    );

}
