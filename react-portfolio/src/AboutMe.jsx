import React from 'react';
import myphoto from "./assets/images/myphoto.jpg";

const AboutMe = () => {
  return (
    <section className="about-container" id="aboutSection">
      <h2 className="section-title">About Me</h2>
      <div className="about-flex">
        <img src={myphoto} alt="Marc Derwin Valencia" className="about-photo" />
        <p className="about-text">
          Hi, I'm Marc Derwin Valencia (MDV), a passionate 3D designer specializing in emotive visual storytelling. 
          My work explores the intersection of imagination and emotion, creating pieces that resonate on a deeper level. 
          I believe in design that speaks without words and creates lasting impressions through carefully crafted visual narratives.
        </p>
      </div>
    </section>
  );
};

export default AboutMe;
