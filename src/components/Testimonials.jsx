/*import React, { useState } from 'react';

const people = ['Raj', 'Sathish', 'Paul'];

export default function Testimonials() {
  const [current, setCurrent] = useState(1);
  const move = step => setCurrent(index => (index + step + people.length) % people.length);
  return (
    <section className="testimonials video-stories" aria-label="Testimonials">
      <h2>Find <mark>our</mark> testimonials</h2>
      <div className="story-track">
        {people.map((person, index) => {
          const position = ['centre', 'right', 'left'][(index - current + people.length) % people.length];
          return (
            <figure className={'story ' + position} key={person} aria-current={position === 'centre'}>
              <div><i aria-hidden="true" /><span>Video coming soon</span></div>
              <figcaption className="display">{person}</figcaption>
            </figure>
          );
        })}
        <button className="step-arrow" aria-label="Previous testimonial" onClick={() => move(-1)}>‹</button>
        <button className="step-arrow" aria-label="Next testimonial" onClick={() => move(1)}>›</button>
      </div>
    </section>
  );
}
*/



import React, { useState, useRef } from 'react';

const people = [
    {
        name: 'Karthik',
        designation: 'Junior Developer',
        video: 'karthik.mp4'
    },
    {
        name: 'Avinash',
        designation: 'Co-Founder,\n Veract Consultancy',
        video: 'avinash.mp4'
    },
    {
        name: 'Sivasankar',
        designation: 'Front End Developer',
        video: 'sivasankar.mp4'
    }
];

export default function Testimonials() {

    const [current, setCurrent] = useState(1);
    const videoRefs = useRef([]);

    const move = (step) => {

        videoRefs.current.forEach((video) => {
            if (video) video.pause();
        });

        setCurrent(
            index =>
                (index + step + people.length) % people.length
        );
    };

    return (

        <section
            className="testimonials video-stories"
            aria-label="Testimonials"
        >

            <h2>
                Find <mark>our</mark> testimonials
            </h2>

            <div className="story-track">

                {people.map((person, index) => {

                    const position = ['centre', 'right', 'left'][
                        (index - current + people.length) %
                        people.length
                    ];

                    return (

                        <figure
                            className={'story ' + position}
                            key={person.name}
                            aria-current={position === 'centre'}
                        >

                            <div className="story-video">

                                <video
                                    ref={element => {
                                        videoRefs.current[index] = element;
                                    }}
                                    src={
                                        import.meta.env.BASE_URL +
                                        'assets/videos/' +
                                        person.video
                                    }
                                    controls={position === 'centre'}
                                    playsInline
                                    preload="metadata"
                                    onPlay={() => {
                                        videoRefs.current.forEach(
                                            (video, videoIndex) => {
                                                if (
                                                    video &&
                                                    videoIndex !== index
                                                ) {
                                                    video.pause();
                                                }
                                            }
                                        );
                                    }}
                                />

                            </div>

                            <figcaption className="testimonial-person">
                                <span className="display">
                                    {person.name}
                                </span>

                                <span className="testimonial-designation">
                                    {person.designation}
                                </span>
                            </figcaption>

                        </figure>

                    );

                })}

                <button
                    className="step-arrow"
                    aria-label="Previous testimonial"
                    onClick={() => move(-1)}
                >
                    ‹
                </button>

                <button
                    className="step-arrow"
                    aria-label="Next testimonial"
                    onClick={() => move(1)}
                >
                    ›
                </button>

            </div>

        </section>

    );

}
    