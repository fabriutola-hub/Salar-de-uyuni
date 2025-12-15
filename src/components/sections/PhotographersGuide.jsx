import React from 'react';
import styles from './PhotographersGuide.module.css';
import { Camera, Sun, Moon, Maximize } from 'lucide-react';
import { motion } from 'framer-motion';

const guideData = [
    {
        icon: <Maximize />,
        title: 'Forced Perspective',
        text: 'The lack of horizon allows for playing with scale.',
        tip: 'Shoot from the ground level. Use props like dinosaurs or boots. Aperture f/8+.'
    },
    {
        icon: <Sun />,
        title: 'Mirror Effect',
        text: 'Perfect reflections of the sky during rainy season (Jan-Mar).',
        tip: 'Walk slowly to avoid ripples. Wear colorful clothes for contrast.'
    },
    {
        icon: <Moon />,
        title: 'Astrophotography',
        text: 'High altitude and zero light pollution reveal the Milky Way arc.',
        tip: 'Long exposure (20-30s), f/2.8, ISO 1600+. Avoid full moon nights.'
    },
    {
        icon: <Camera />,
        title: 'Silhouettes',
        text: 'Dramatic profiles against the colorful sunrise or sunset.',
        tip: 'Use Incahuasi Island for elevation or simple jumps on the salt.'
    }
];

const PhotographersGuide = () => {
    return (
        <section id="photographers" className={styles.section}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className={styles.title}>Creator's Studio</h2>
                    <p className={styles.intro}>
                        The Salar is the world's largest natural studio. Master the light and landscape with our curated shot list.
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {guideData.map((item, index) => (
                        <motion.div
                            key={index}
                            className={styles.card}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className={styles.iconWrapper}>{item.icon}</div>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <p className={styles.cardText}>{item.text}</p>
                            <div className={styles.tipBox}>
                                <span className={styles.tipLabel}>Pro Tip:</span>
                                {item.tip}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PhotographersGuide;
