import React from 'react';
import styles from './TunupaLegend.module.css';
import useScrollReveal from '../../hooks/useScrollReveal';

const TunupaLegend = () => {
    const revealRef = useScrollReveal();

    return (
        <section className={`${styles.section} reveal-hidden`} ref={revealRef}>
            <div className={`container ${styles.container}`}>
                <div className={styles.contentWrapper}>
                    <div className={styles.ornament}></div>
                    <h2 className={styles.title}>The Legend of Tunupa</h2>

                    <p className={styles.narrativeText}>
                        Long before the salt covered the earth, Tunupa was a beautiful volcano goddess.
                        Corteous and admired by all the mountain gods of the Andes.
                    </p>

                    <div className={styles.visualElement} style={{ border: 'none', background: 'none' }}>
                        <img
                            src="/imagenes/section_tunupa.jpg"
                            alt="Volcan Tunupa"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', border: '3px solid var(--color-accent-yellow)' }}
                        />
                    </div>

                    <p className={styles.narrativeText}>
                        Betrayed by her husband Kusku and separated from her child, her grief was so immense
                        that her tears mixed with her spilled mother's milk.
                        They flooded the plains, drying under the fierce sun to form the blinding white expanse
                        we now know as the Salar de Uyuni.
                    </p>

                    <blockquote className={styles.quote}>
                        "The Salar is not just geology; it is a monument to a mother's eternal love and sorrow."
                    </blockquote>

                    <p className={styles.narrativeText}>
                        Today, Tunupa watches over the northern shores, a multi-hued mountain guarding the salt.
                        Our 4-Day expedition takes you to her feet to hear her whisper in the wind.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default TunupaLegend;
