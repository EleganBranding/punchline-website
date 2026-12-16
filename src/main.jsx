import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Header, Footer, ActionProvider } from './components/Shared.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Corporate from './pages/Corporate.jsx';
import Academy from './pages/Academy.jsx';
import ComingSoon from './pages/ComingSoon.jsx';
import Contact from './pages/Contact.jsx';
import './style.css';
import './programme-details.css';
import './updates.css';
import Loader from './components/Loader.jsx';

const pages = [
  ['/', 'Home', Home],
  ['/about', 'About', About],
  ['/corporate', 'Corporate', Corporate],
  ['/academy', 'Academy', Academy],
  ['/campus', 'Campus', ComingSoon],
  ['/live', 'Live', ComingSoon],
  ['/contact', 'Contact', Contact],
];

function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = (pages.find(([path]) => path === pathname)?.[1] || 'Page not found') + ' | Punchline Company';
  }, [pathname]);
  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <ActionProvider>
      <Loader/>
      <Header />
      <Routes>
        {pages.map(([path, , Page]) => <Route key={path} path={path} element={<Page />} />)}
        <Route path="*" element={<main className="detail-section"><h1>Page not found</h1><Link className="btn" to="/">Back to Home</Link></main>} />
      </Routes>
      <Footer />
    </ActionProvider>
  );
}

const Router = ['github', 'prototype'].includes(import.meta.env.MODE) ? HashRouter : BrowserRouter;
createRoot(document.getElementById('root')).render(<Router><App /></Router>);
