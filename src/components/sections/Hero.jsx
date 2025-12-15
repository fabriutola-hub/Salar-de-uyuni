import React from 'react';
import styles from './Hero.module.css';

// Importing generated assets - Assuming names based on generation tool output in real scenario
// Ideally I'd move them, but for now I'll reference them if moved, or use placeholders.
// Since I can't easily move the file with `run_command` without knowing the exact hash, 
// I will use placeholders or try to copy them if I knew the path. 
// Ah, the generation tool said: `cutout_llama_colorful_1765797739041.png`.
// I should move these to public/ or src/assets/.

const Hero = () => {
    const scrollToItineraries = () => {
        const itinerariesSection = document.getElementById('itineraries');
        if (itinerariesSection) {
            itinerariesSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className={styles.hero}>
            <h1 className={styles.backgroundText}>SALAR<br />DE UYUNI</h1>

            <div className={styles.collageContainer}>
                {/* Geometric Shapes */}
                {/* Green Starburst (Top Left) */}
                <div className={`${styles.shape} ${styles.starburst}`}></div>

                {/* Pink/Yellow Triangle (Top Right) */}
                <div className={`${styles.shape} ${styles.triangleTopRight}`}></div>

                {/* Yellow Sun / Pink Wave (Bottom Right) */}
                <div className={`${styles.shape} ${styles.sunBottomRight}`}></div>

                {/* Pink Triangle (Top Bottom Left) */}
                <div className={`${styles.shape} ${styles.triangleBottomLeft}`}></div>

                {/* Weather Widget */}
                <div className={styles.weatherWidget}>
                    <span>☀ 18°C</span>
                    <span>UYUNI, BOLIVIA</span>
                </div>

                {/* Main Images */}
                <img
                    src="/imagenes/hero_jeep.png"
                    alt="Jeep 4x4"
                    className={styles.jeepImg}
                />
                <img
                    src="/imagenes/hero_llama.png"
                    alt="Cool Llama"
                    className={styles.llamaImg}
                />


                <button className={styles.ctaButton} onClick={scrollToItineraries}>
                    VAMOS -&gt;
                </button>
            </div>
        </section>
    );
};

export default Hero;
