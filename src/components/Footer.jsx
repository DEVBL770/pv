import React from 'react';
import styles from './Footer.module.css';
import siteLogo from '../assets/logos/logo.png'; // On importe le logo
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        {/* Colonne 1: Logo et description */}
        <div className={styles.footerAbout} data-aos="fade-up">
          <div className={styles.footerLogo}>
            <img src={siteLogo} alt="Logo SoleilVert" />
          </div>
          <p>Votre partenaire de confiance pour une transition énergétique réussie. Nous installons des panneaux solaires photovoltaïques partout en France.</p>
        </div>

        {/* Colonne 2: Liens utiles */}
        <div className={styles.footerLinks} data-aos="fade-up" data-aos-delay="100">
          <h4>Plan du site</h4>
          <ul>
            <li><a href="#hero">Accueil</a></li>
            <li><a href="#process">Le Processus</a></li>
            <li><a href="#benefits">Avantages</a></li>
            <li><a href="#form">Devis Gratuit</a></li>
          </ul>
        </div>

        {/* Colonne 3: Contact */}
        <div className={styles.footerContact} data-aos="fade-up" data-aos-delay="200">
          <h4>Contactez-nous</h4>
          <ul>
            <li><FaMapMarkerAlt /> 123 Rue de l'Avenir, 75000 Paris</li>
            <li><FaEnvelope /> contact@soleilvert.fr</li>
            <li><FaPhone /> 01 23 45 67 89</li>
          </ul>
        </div>
      </div>

      {/* Barre du bas avec le copyright */}
      <div className={styles.footerBottom}>
        <p>&copy; {new Date().getFullYear()} SoleilVert. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;