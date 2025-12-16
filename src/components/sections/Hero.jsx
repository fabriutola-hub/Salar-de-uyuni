import React, { useLayoutEffect, useRef } from 'react';
import styles from './Hero.module.css';
import gsap from 'gsap';

const Hero = () => {
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const jeepRef = useRef(null);
    const llamaRef = useRef(null);
    const ctaRef = useRef(null);
    const weatherRef = useRef(null);
    const shapesRef = useRef([]);

    const scrollToItineraries = () => {
        const itinerariesSection = document.getElementById('itineraries');
        if (itinerariesSection) {
            itinerariesSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Timeline for orchestrated entrance
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            // Title entrance with staggered letters
            tl.fromTo(titleRef.current,
                { opacity: 0, y: 100, scale: 0.8 },
                { opacity: 1, y: 0, scale: 1, duration: 1.2 }
            );

            // Shapes entrance with stagger
            tl.fromTo(shapesRef.current,
                { opacity: 0, scale: 0, rotation: -180 },
                {
                    opacity: 1,
                    scale: 1,
                    rotation: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'back.out(1.7)'
                },
                '-=0.6'
            );

            // Jeep entrance from right
            tl.fromTo(jeepRef.current,
                { opacity: 0, x: 200, rotation: 20 },
                { opacity: 1, x: 0, rotation: -25, duration: 1, ease: 'power2.out' },
                '-=0.5'
            );

            // Llama entrance - smooth and fluid
            gsap.set(llamaRef.current, { xPercent: -50 }); // Ensure centered
            tl.fromTo(llamaRef.current,
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 1.8, ease: 'power1.out' },
                '-=0.8'
            );

            // Weather widget fade in
            tl.fromTo(weatherRef.current,
                { opacity: 0, y: -30 },
                { opacity: 1, y: 0, duration: 0.6 },
                '-=0.6'
            );

            // CTA bounce in
            tl.fromTo(ctaRef.current,
                { opacity: 0, scale: 0.5, y: 50 },
                { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'back.out(2)' },
                '-=0.4'
            );

            // Continuous floating animation for shapes
            shapesRef.current.forEach((shape, i) => {
                gsap.to(shape, {
                    y: '+=15',
                    rotation: '+=10',
                    duration: 2 + i * 0.5,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                });
            });

            // Very subtle breathing for llama - smooth and gentle
            gsap.to(llamaRef.current, {
                scale: 1.015,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: 'power1.inOut'
            });

            // Jeep wobble
            gsap.to(jeepRef.current, {
                rotation: '-=5',
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });

        }, heroRef);

        return () => ctx.revert();
    }, []);

    const addToShapesRef = (el) => {
        if (el && !shapesRef.current.includes(el)) {
            shapesRef.current.push(el);
        }
    };

    return (
        <section className={styles.hero} ref={heroRef}>
            <h1 className={styles.backgroundText} ref={titleRef}>SALAR<br />DE UYUNI</h1>

            <div className={styles.collageContainer}>
                {/* Geometric Shapes */}
                <div className={`${styles.shape} ${styles.starburst}`} ref={addToShapesRef}></div>
                <div className={`${styles.shape} ${styles.triangleTopRight}`} ref={addToShapesRef}></div>
                <div className={`${styles.shape} ${styles.sunBottomRight}`} ref={addToShapesRef}></div>
                <div className={`${styles.shape} ${styles.triangleBottomLeft}`} ref={addToShapesRef}></div>

                {/* Weather Widget */}
                <div className={styles.weatherWidget} ref={weatherRef}>
                    <span>☀ 18°C</span>
                    <span>UYUNI, BOLIVIA</span>
                </div>

                {/* Main Images */}
                <img
                    src="/imagenes/hero_jeep.png"
                    alt="Jeep 4x4"
                    className={styles.jeepImg}
                    ref={jeepRef}
                />
                <img
                    src="/imagenes/hero_llama.png"
                    alt="Cool Llama"
                    className={styles.llamaImg}
                    ref={llamaRef}
                />

                <button className={styles.ctaButton} onClick={scrollToItineraries} ref={ctaRef}>
                    VAMOS -&gt;
                </button>
            </div>
        </section>
    );
};

export default Hero;

