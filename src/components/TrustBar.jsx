import React from 'react';
import styles from './TrustBar.module.css';
const TrustBar = () => ( <section className={styles.trustBar}> <div className="container" data-aos="fade-up"> <h4 className={styles.title}>Nos artisans sont certifiés</h4> <div className={styles.logosContainer}> <span>RGE QualiPV</span> <span>Garantie Décennale</span> <span>Fabrication Française</span> </div> </div> </section> );
export default TrustBar;