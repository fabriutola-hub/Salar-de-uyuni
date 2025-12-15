import React, { useLayoutEffect, useRef } from 'react';
import styles from './Seasonality.module.css';
import { Calendar, HeartPulse } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Seasonality = () => {
    const sectionRef = useRef(null);
    const cardRefs = useRef([]);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(cardRefs.current,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const addToRefs = (el) => {
        if (el && !cardRefs.current.includes(el)) {
            cardRefs.current.push(el);
        }
    };

    return (
        <section id="planning" className={styles.section} ref={sectionRef}>
            <div className={`container ${styles.container}`}>
                <div className={styles.header}>
                    <h2>Essential Planning</h2>
                    <p>Timing your visit and preparing your body are key to a successful expedition.</p>
                </div>

                <div className={styles.grid}>
                    {/* Seasonality Card */}
                    <div className={styles.card} ref={addToRefs}>
                        <div className={styles.cardHeader}>
                            <Calendar size={32} className={styles.seasonTitle} />
                            <h3 className={`${styles.cardTitle} ${styles.seasonTitle}`}>Seasonality</h3>
                        </div>
                        <ul className={styles.list}>
                            <li>
                                <strong>Wet Season (Dec - Apr):</strong> The "Mirror Effect". Infinite reflections.
                                <br /><em>Note: Incahuasi Island may be inaccessible.</em>
                            </li>
                            <li>
                                <strong>Dry Season (May - Nov):</strong> Iconic geometric salt patterns. Full access to islands.
                                <br /><em>Warning: Extremely cold nights (-15°C).</em>
                            </li>
                        </ul>
                    </div>

                    {/* Health Card */}
                    <div className={styles.card} ref={addToRefs}>
                        <div className={styles.cardHeader}>
                            <HeartPulse size={32} className={styles.healthTitle} />
                            <h3 className={`${styles.cardTitle} ${styles.healthTitle}`}>Health & Altitude</h3>
                        </div>
                        <ul className={styles.list}>
                            <li><strong>Acclimatization:</strong> Spend 1-2 days in La Paz or Sucre before arrival.</li>
                            <li><strong>Hydration:</strong> Drink 3-4 liters of water daily. The air is extremely dry.</li>
                            <li><strong>Remedies:</strong> Coca tea is recommended. Consult a doctor for Acetazolamide (Diamox).</li>
                            <li><strong>Diet:</strong> Eat light meals; digestion is slower at altitude.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Seasonality;
