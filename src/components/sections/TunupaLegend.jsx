import React from 'react';
import styles from './TunupaLegend.module.css';
import { motion } from 'framer-motion';

const TunupaLegend = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3 }
        }
    };

    const textVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: 'easeOut' }
        }
    };

    const imageVariants = {
        hidden: { opacity: 0, scale: 1.2, clipPath: 'inset(0 100% 0 0)' },
        visible: {
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0 0% 0 0)',
            transition: { duration: 1.2, ease: 'easeOut' }
        }
    };

    const quoteVariants = {
        hidden: { opacity: 0, rotate: -5, scale: 0.9 },
        visible: {
            opacity: 1,
            rotate: 2,
            scale: 1,
            transition: { duration: 0.8, type: 'spring', stiffness: 100 }
        }
    };

    return (
        <section className={styles.section}>
            <div className={`container ${styles.container}`}>
                <motion.div
                    className={styles.contentWrapper}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <motion.h2
                        className={styles.title}
                        variants={textVariants}
                    >
                        The Legend of Tunupa
                    </motion.h2>

                    <motion.p
                        className={styles.narrativeText}
                        variants={textVariants}
                    >
                        Long before the salt covered the earth, Tunupa was a beautiful volcano goddess.
                        Corteous and admired by all the mountain gods of the Andes.
                    </motion.p>

                    <motion.div
                        className={styles.visualElement}
                        variants={imageVariants}
                    >
                        <motion.img
                            src="/imagenes/section_tunupa.jpg"
                            alt="Volcan Tunupa"
                            loading="lazy"
                            className={styles.visualImage}
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.4 }}
                        />
                    </motion.div>

                    <motion.p
                        className={styles.narrativeText}
                        variants={textVariants}
                    >
                        Betrayed by her husband Kusku and separated from her child, her grief was so immense
                        that her tears mixed with her spilled mother's milk.
                        They flooded the plains, drying under the fierce sun to form the blinding white expanse
                        we now know as the Salar de Uyuni.
                    </motion.p>

                    <motion.blockquote
                        className={styles.quote}
                        variants={quoteVariants}
                        whileHover={{ rotate: 0, scale: 1.02 }}
                    >
                        "The Salar is not just geology; it is a monument to a mother's eternal love and sorrow."
                    </motion.blockquote>

                    <motion.p
                        className={styles.narrativeText}
                        variants={textVariants}
                    >
                        Today, Tunupa watches over the northern shores, a multi-hued mountain guarding the salt.
                        Our 4-Day expedition takes you to her feet to hear her whisper in the wind.
                    </motion.p>
                </motion.div>
            </div>
        </section>
    );
};

export default TunupaLegend;

