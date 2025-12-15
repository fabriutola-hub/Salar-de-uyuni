import React from 'react';
import styles from './Itineraries.module.css';
import { itineraries } from '../../data/itineraries';
import { motion } from 'framer-motion';

const Itineraries = () => {
    // Standard scroll reveal hooks can be replaced or used alongside Frame Motion
    // But since user asked for Framer Motion specifically, we use it directly here.

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: 'spring', stiffness: 50 }
        }
    };

    return (
        <section id="itineraries" className={styles.section}>
            <div className="container">
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className={styles.title}>Strategic Itineraries 2025</h2>
                    <p className={styles.subtitle}>
                        Curated expeditions designed for the modern traveler. From efficient classics to deep cultural immersion.
                    </p>
                </motion.div>

                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {itineraries.map((item) => (
                        <motion.div key={item.id} className={styles.card} variants={itemVariants}>
                            <div className={styles.cardImagePlaceholder} style={{ padding: 0, background: 'black' }}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.cardBody}>
                                <div className={styles.tags}>
                                    {item.tags.map(tag => <span key={tag} className={styles.tag}>{tag}</span>)}
                                </div>
                                <h3 className={styles.cardTitle}>{item.title}</h3>
                                <span className={styles.cardDuration}>{item.duration}</span>
                                <p className={styles.cardDesc}>{item.description}</p>

                                <div className={styles.highlights}>
                                    <h5>Highlights:</h5>
                                    <ul>
                                        {item.highlights.slice(0, 3).map((h, i) => (
                                            <li key={i}>{h}</li>
                                        ))}
                                        {item.highlights.length > 3 && <li>+ {item.highlights.length - 3} more</li>}
                                    </ul>
                                </div>

                                <div className={styles.cardFooter}>
                                    <span className={styles.price}>{item.priceLevel}</span>
                                    <button className={styles.detailsBtn}>View Details &rarr;</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Itineraries;
