import React from 'react';
import styles from './Trust.module.css';
import { motion } from 'framer-motion';

const certifications = [
    { name: 'Good Travel Seal', label: 'Sustainability' },
    { name: 'Earth Check', label: 'Certified' },
    { name: 'Safe Travels', label: 'WTTC' }
];

const Trust = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { type: 'spring', stiffness: 150 }
        }
    };

    return (
        <section id="sustainability" className={styles.section}>
            <div className="container">
                <motion.div
                    className={styles.trustContainer}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <motion.h2
                        className={styles.title}
                        variants={itemVariants}
                    >
                        Travel with Confidence
                    </motion.h2>

                    <motion.div
                        className={styles.certGrid}
                        variants={containerVariants}
                    >
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={index}
                                className={styles.certItem}
                                variants={itemVariants}
                                whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                            >
                                <motion.div
                                    className={styles.certCircle}
                                    animate={{
                                        boxShadow: [
                                            '0 0 0 0 rgba(255,255,0,0.4)',
                                            '0 0 0 10px rgba(255,255,0,0)',
                                            '0 0 0 0 rgba(255,255,0,0)'
                                        ]
                                    }}
                                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                                >
                                    {cert.name}
                                </motion.div>
                                <span>{cert.label}</span>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        className={styles.reviewWidget}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        <motion.div
                            className={styles.reviewStars}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
                        >
                            {[...Array(5)].map((_, i) => (
                                <motion.span
                                    key={i}
                                    initial={{ opacity: 0, rotate: -180 }}
                                    whileInView={{ opacity: 1, rotate: 0 }}
                                    transition={{ delay: 0.8 + i * 0.1 }}
                                >
                                    ★
                                </motion.span>
                            ))}
                        </motion.div>
                        <motion.p
                            className={styles.reviewText}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                        >
                            "The commitment to safety and interaction with the local communities made this
                            vastly superior to the standard tours. The private sunset session was magical."
                        </motion.p>
                        <motion.p
                            className={styles.reviewAuthor}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.4 }}
                        >
                            — Sarah J., United Kingdom
                        </motion.p>
                        <p className={styles.widgetNote}>
                            Live reviews from TripAdvisor & Google (Widget Placeholder)
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Trust;

