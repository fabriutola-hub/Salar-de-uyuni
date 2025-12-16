import React, { useMemo, useState } from 'react';
import styles from './Itineraries.module.css';
import { itineraries } from '../../data/itineraries';
import { motion } from 'framer-motion';

// Card component with 3D tilt effect
const ItineraryCard = ({ item, itemVariants }) => {
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);

    const handleMouseMove = (e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        setRotateX((y - centerY) / 20);
        setRotateY((centerX - x) / 20);
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
    };

    return (
        <motion.div
            className={styles.card}
            variants={itemVariants}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                transition: 'transform 0.1s ease-out'
            }}
            whileHover={{ scale: 1.02 }}
        >
            <div className={styles.cardImagePlaceholder}>
                <motion.img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={styles.cardImage}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                />
            </div>
            <div className={styles.cardBody}>
                <div className={styles.tags}>
                    {item.tags.map((tag, index) => (
                        <motion.span
                            key={tag}
                            className={styles.tag}
                            initial={{ opacity: 0, y: -10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
                            whileHover={{ scale: 1.1, rotate: [-2, 2, 0] }}
                        >
                            {tag}
                        </motion.span>
                    ))}
                </div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <span className={styles.cardDuration}>{item.duration}</span>
                <p className={styles.cardDesc}>{item.description}</p>

                <div className={styles.highlights}>
                    <h5>Highlights:</h5>
                    <ul>
                        {item.highlights.slice(0, 3).map((h, i) => (
                            <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                {h}
                            </motion.li>
                        ))}
                        {item.highlights.length > 3 && <li>+ {item.highlights.length - 3} more</li>}
                    </ul>
                </div>

                <div className={styles.cardFooter}>
                    <span className={styles.price}>{item.priceLevel}</span>
                    <motion.button
                        className={styles.detailsBtn}
                        whileHover={{ scale: 1.05, x: 5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        View Details &rarr;
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

const Itineraries = () => {
    const containerVariants = useMemo(() => ({
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
        }
    }), []);

    const itemVariants = useMemo(() => ({
        hidden: { y: 50, opacity: 0, scale: 0.9 },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 15
            }
        }
    }), []);

    const headerVariants = {
        hidden: { opacity: 0, y: -30, rotate: -3 },
        visible: {
            opacity: 1,
            y: 0,
            rotate: -1,
            transition: { duration: 0.8, ease: 'easeOut' }
        }
    };

    return (
        <section id="itineraries" className={styles.section}>
            <div className="container">
                <motion.div
                    className={styles.header}
                    variants={headerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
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
                        <ItineraryCard
                            key={item.id}
                            item={item}
                            itemVariants={itemVariants}
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Itineraries;

