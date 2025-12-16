import React from 'react';
import styles from './PhotographersGuide.module.css';
import { Camera, Sun, Moon, Maximize } from 'lucide-react';
import { motion } from 'framer-motion';

const guideData = [
    {
        Icon: Maximize,
        title: 'Forced Perspective',
        text: 'The lack of horizon allows for playing with scale.',
        tip: 'Shoot from the ground level. Use props like dinosaurs or boots. Aperture f/8+.'
    },
    {
        Icon: Sun,
        title: 'Mirror Effect',
        text: 'Perfect reflections of the sky during rainy season (Jan-Mar).',
        tip: 'Walk slowly to avoid ripples. Wear colorful clothes for contrast.'
    },
    {
        Icon: Moon,
        title: 'Astrophotography',
        text: 'High altitude and zero light pollution reveal the Milky Way arc.',
        tip: 'Long exposure (20-30s), f/2.8, ISO 1600+. Avoid full moon nights.'
    },
    {
        Icon: Camera,
        title: 'Silhouettes',
        text: 'Dramatic profiles against the colorful sunrise or sunset.',
        tip: 'Use Incahuasi Island for elevation or simple jumps on the salt.'
    }
];

const GuideCard = ({ item, index }) => {
    const { Icon, title, text, tip } = item;

    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 50, rotateX: -15 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{
                scale: 1.05,
                rotateY: 5,
                boxShadow: '12px 12px 0 0 black'
            }}
        >
            <motion.div
                className={styles.iconWrapper}
                whileHover={{
                    rotate: [0, -10, 10, -10, 0],
                    scale: 1.2
                }}
                transition={{ duration: 0.5 }}
            >
                <Icon size={32} />
            </motion.div>
            <motion.h3
                className={styles.cardTitle}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.15 + 0.2 }}
            >
                {title}
            </motion.h3>
            <p className={styles.cardText}>{text}</p>
            <motion.div
                className={styles.tipBox}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15 + 0.3 }}
            >
                <span className={styles.tipLabel}>Pro Tip:</span>
                {tip}
            </motion.div>
        </motion.div>
    );
};

const PhotographersGuide = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    return (
        <section id="photographers" className={styles.section}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <motion.h2
                        className={styles.title}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Creator's Studio
                    </motion.h2>
                    <motion.p
                        className={styles.intro}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        The Salar is the world's largest natural studio. Master the light and landscape with our curated shot list.
                    </motion.p>
                </motion.div>

                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {guideData.map((item, index) => (
                        <GuideCard key={index} item={item} index={index} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default PhotographersGuide;

