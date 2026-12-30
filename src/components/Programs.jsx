import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';



const programmes = [
  {
    tab: '01-Corporate',
    title: ['Punchline', 'Unlocked'],
    description: 'Make your next presentation, team update or leadership message clear enough to act on.',
    image: 'corporate.webp',
    alt: 'Comedy workshop',
    color: '#AFE6FA',
    route: '/corporate',
    buttonText: "Explore Corporate",
  },
  {
    tab: '02-Academy',
    title: ['Punchline', 'Academy'],
    description: 'Turn everyday observations into original stand-up material. Write it, try it and find out what works in the room.',
    image: 'academy.webp',
    alt: 'Illustration of a communication trainer',
    color: '#FEB60B',
    route: '/academy',
    buttonText: "Explore Academy",
  },
  {
    tab: '03-Campus',
    title: ['Punchline', 'Campus'],
    description: 'Help students express an idea clearly, tell a story in their own voice and connect with the people listening. ',
    image: 'campus-session.webp',
    alt: 'A group exchanging ideas',
    color: '#FFE19A',
    route: '/campus',
    buttonText: "Explore Campus",
  },
  {
    tab: '04-Live',
    title: ['Punchline', 'Live'],
    description: 'Bring live stand-up to your event or talk to us about a show partnership.',
    image: 'Live.webp',
    alt: 'Speaker holding a microphone',
    color: '#550887',
    text: '#FFFFFF',
    route: '/live',
    buttonText: "Explore Live",
  },
];

export default function Programs() {
  const [active, setActive] = useState(0);
  const section = useRef(null);
  const sticky = useRef(null);
  const track = useRef(null);

  function select(index) {
    const container = section.current;
    const panel = sticky.current;
    const row = track.current;

    if (!container || !panel || !row) return;

    const distance = container.offsetHeight - panel.offsetHeight;

    if (distance <= 0) {
      setActive(index);

      row.scrollTo({
        left: index * row.clientWidth,
        behavior: 'smooth',
      });

      return;
    }

    const start =
      container.getBoundingClientRect().top + window.scrollY;

    const step = distance / programmes.length;

    window.scrollTo({
      top: start + step * (index + 0.5),
      behavior: 'smooth',
    });
  }

  useEffect(() => {
    const container = section.current;
    const panel = sticky.current;
    const row = track.current;

    let currentIndex = -1;
    let frame = 0;

    function updatePrograms() {
      frame = 0;

      const bounds = container.getBoundingClientRect();
      const distance = container.offsetHeight - panel.offsetHeight;

      if (distance <= 0) return;

      const progress = Math.min(
        Math.max(-bounds.top / distance, 0),
        1
      );

      const index = Math.min(
        Math.floor(progress * programmes.length),
        programmes.length - 1
      );

      if (index !== currentIndex) {
        currentIndex = index;

        setActive(index);

        row.scrollTo({
          left: index * row.clientWidth,
          behavior: window.matchMedia(
            '(prefers-reduced-motion: reduce)'
          ).matches ? 'instant' : 'smooth',
        });
      }
    }

    function handleScroll() {
      if (!frame) {
        frame = requestAnimationFrame(updatePrograms);
      }
    }

    function handleResize() {
      currentIndex = -1;
      handleScroll();
    }

    

    window.addEventListener('resize', handleResize);

    updatePrograms();

    return () => {
  
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="programs-scroll" ref={section}>

      <div className="programs-sticky" ref={sticky}>

        <section
          className="programs grid-paper"
          aria-labelledby="programmes-heading"
        >
    

        <h2 id="programmes-heading">
          Find your <mark>kind</mark>
          <br />of Punchline
        </h2>
        
        <div className="folders">

          <div className="folder-tabs">
            {programmes.map((item, index) => (
              <button
                key={item.route}
                style={{
                  background: item.color,
                  color: item.text,
                }}
                aria-pressed={index === active}
                onClick={() => select(index)}
              >
                <span>{item.tab.slice(0, 3)}</span>
                {item.tab.slice(3)}
              </button>
            ))}
          </div>

          <div className="folder-track" ref={track}>

            {programmes.map((item, index) => (
              <article
                key={item.route}
                style={{
                  background: item.color,
                  color: item.text,
                }}
                inert={index !== active}
              >

                <div>
                  <h2>
                    Punchline
                    <br />
                    {item.title[1]}
                  </h2>

                  <p>{item.description}</p>

                  <Link className="btn" to={item.route}>
                    {item.buttonText}
                  </Link>
                </div>

                <img
                  className={
                        item.route === '/academy'
                            ? 'folder-art academy-zoom'
                            : item.route === '/live'
                                ? 'folder-art'
                                : ''
                    }
                  src={
                    import.meta.env.BASE_URL +
                    'assets/images/' +
                    item.image
                  }
                  alt={item.alt}
                />

              </article>
            ))}

          </div>

          <div className="folder-controls">

            <button
              className="step-arrow"
              aria-label="Previous programme"
              disabled={active === 0}
              onClick={() => select(active - 1)}
            >
              ‹
            </button>

            <button
              className="step-arrow"
              aria-label="Next programme"
              disabled={active === programmes.length - 1}
              onClick={() => select(active + 1)}
            >
              ›
            </button>

          </div>

        </div>
    </section>

  </div>

</div>
);
}