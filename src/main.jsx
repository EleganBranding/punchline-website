import React, { useEffect } from 'react';

import { createRoot } from 'react-dom/client';

import {
    BrowserRouter,
    HashRouter,
    Routes,
    Route,
    Link,
    useLocation
} from 'react-router-dom';


/* Shared Components */

import {
    Header,
    Footer,
    ActionProvider
} from './components/Shared.jsx';

import Loader from './components/Loader.jsx';


/* Page Imports */

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Corporate from './pages/Corporate.jsx';
import Academy from './pages/Academy.jsx';
import Campus from './pages/Campus.jsx';
import Live from './pages/Live.jsx';
import Contact from './pages/Contact.jsx';


/* Stylesheets */

import './style.css';
import './programme-details.css';
import './updates.css';


/* Page Routes */

const pages = [
    ['/', 'Home', Home],
    ['/about', 'About', About],
    ['/corporate', 'Corporate', Corporate],
    ['/academy', 'Academy', Academy],
    ['/campus', 'Campus', Campus],
    ['/live', 'Live', Live],
    ['/contact', 'Contact', Contact],
];


/* Main Application */

function App() {

    const { pathname, hash } = useLocation();


    /* Update Browser Page Title */

    useEffect(() => {

        document.title =
            (
                pages.find(
                    ([path]) => path === pathname
                )?.[1] || 'Page not found'
            ) + ' | Punchline Company';

    }, [pathname]);


    /* Scroll to Top on Page Change */

    useEffect(() => {

        const section =
            hash &&
            document.getElementById(hash.slice(1));

        if (section) {
            section.scrollIntoView();
        } else {
            window.scrollTo(0, 0);
        }

    }, [pathname, hash]);


    return (

        <ActionProvider>

            <Loader />

            <Header />

            <Routes>

                {pages.map(([path, , Page]) => (

                    <Route
                        key={path}
                        path={path}
                        element={<Page />}
                    />

                ))}


                {/* Page Not Found */}

                <Route
                    path="*"
                    element={
                        <main className="detail-section">

                            <h1>Page not found</h1>

                            <Link className="btn" to="/">
                                Back to Home
                            </Link>

                        </main>
                    }
                />

            </Routes>

            <Footer />

        </ActionProvider>

    );

}


/* Router Configuration */

const Router = ['github', 'prototype'].includes(
    import.meta.env.MODE
)
    ? HashRouter
    : BrowserRouter;


/* Render Application */

createRoot(document.getElementById('root')).render(

    <Router>
        <App />
    </Router>

);