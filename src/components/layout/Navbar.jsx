import React, { useLayoutEffect, useRef } from 'react';
import styles from './Navbar.module.css';
import gsap from 'gsap';

const Navbar = () => {
    const navRef = useRef(null);
    const logoRef = useRef(null);
    const linksRef = useRef([]);

    // Entrance animation
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(logoRef.current,
                { opacity: 0, x: -30 },
                { opacity: 1, x: 0, duration: 0.8, delay: 0.5, ease: 'power2.out' }
            );

            gsap.fromTo(linksRef.current,
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, delay: 0.7, ease: 'power2.out' }
            );
        }, navRef);

        return () => ctx.revert();
    }, []);

    const addToLinksRef = (el) => {
        if (el && !linksRef.current.includes(el)) {
            linksRef.current.push(el);
        }
    };

    return (
        <nav
            className={styles.sidebar}
            ref={navRef}
        >
            <a href="/" className={styles.logo} ref={logoRef}>SALAR</a>

            <ul className={styles.navLinks}>
                <li ref={addToLinksRef}>
                    <a href="#itineraries" className={styles.navLink}>TOURS</a>
                </li>
                <li ref={addToLinksRef}>
                    <a href="#experience" className={styles.navLink}>BIO</a>
                </li>
                <li ref={addToLinksRef}>
                    <a href="#booking" className={`${styles.navLink} ${styles.navLinkAccent}`}>RESERVAR</a>
                </li>
            </ul>

            <div className={styles.yearLabel}>
                2025
            </div>
        </nav>
    );
};

export default Navbar;

