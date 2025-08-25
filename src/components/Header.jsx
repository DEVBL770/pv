import React from 'react';
import styles from './Header.module.css';
import { FaPhone } from 'react-icons/fa';

// 1. On importe votre logo depuis le dossier assets
import siteLogo from '../assets/logos/logo.png';

const Header = () => (
  <header className={styles.header}>
    <div className={`container ${styles.headerContainer}`}>
      <div className={styles.logo}>
        {/* 2. On remplace le texte par une balise <img> */}
        <a href="/">
          <img src={siteLogo} alt="Logo du site SoleilVert" />
        </a>
      </div>
      <div className={styles.contact}>
        <FaPhone className={styles.phoneIcon} />
        <span>01 23 45 67 89</span>
        <a href="#form" className={styles.headerBtn}>Obtenir un devis</a>
      </div>
    </div>
  </header>
);
export default Header;