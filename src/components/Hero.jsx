import React from 'react';
import styles from './Hero.module.css';

// CORRECTION POUR LA STRUCTURE SIMPLE : Le chemin est "./MultiStepForm"
import MultiStepForm from './MultiStepForm';

const Hero = () => {
  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroText}>
          <h1 data-aos="fade-up">Produisez votre électricité,<br/> divisez vos factures par 3</h1>
          <p data-aos="fade-up" data-aos-delay="100">Installez des panneaux solaires photovoltaïques et bénéficiez des aides de l'État pour une transition énergétique rentable.</p>
          <ul data-aos="fade-up" data-aos-delay="200">
            <li>✅ Simulation gratuite et sans engagement</li>
            <li>✅ Jusqu'à 40% d'aides de l'État</li>
            <li>✅ Artisans certifiés RGE QualiPV</li>
          </ul>
        </div>
        <div className={styles.heroForm} data-aos="fade-left" data-aos-delay="300">
          <MultiStepForm />
        </div>
      </div>
    </section>
  );
};

export default Hero;