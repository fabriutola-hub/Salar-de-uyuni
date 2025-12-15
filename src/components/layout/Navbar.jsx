import React from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
    return (
        <nav className={styles.sidebar}>
            <a href="/" className={styles.logo}>SALAR</a>

            <ul className={styles.navLinks}>
                <li><a href="#itineraries" className={styles.navLink}>TOURS</a></li>
                <li><a href="#experience" className={styles.navLink}>BIO</a></li>
                <li><a href="#booking" className={styles.navLink} style={{ color: 'var(--color-accent-pink)' }}>RESERVAR</a></li>
            </ul>

            <div style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontWeight: 'bold' }}>
                2025
            </div>
        </nav>
    );
};

export default Navbar;
