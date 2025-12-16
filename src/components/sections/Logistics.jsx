import React from 'react';
import styles from './Logistics.module.css';
import { Wind, Wifi, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
    {
        Icon: Wind,
        title: 'Medical Oxygen',
        text: 'Every vehicle is equipped with medical-grade oxygen tanks for immediate altitude sickness relief.'
    },
    {
        Icon: Wifi,
        title: 'Satellite Comms',
        text: 'Redundant communication systems (Iridium Sat Phones) for areas with zero cellular coverage.'
    },
    {
        Icon: UserCheck,
        title: 'Limited Occupancy',
        text: 'Max 4 passengers per vehicle (vs. standard 6) guarantees window seats and extra storage.'
    }
];

const packingData = [
    {
        category: 'Clothing',
        items: ['Thermal Base Layers', 'Fleece Mid-layer', 'Down Jacket', 'Wind/Rainproof Shell']
    },
    {
        category: 'Gear',
        items: ['UV400 Sunglasses', 'Headlamp', 'Powerbank (20k mAh)', 'Sleeping Bag Liner']
    },
    {
        category: 'Personal',
        items: ['Lip Balm (SPF)', 'Sunscreen (50+)', 'Wet Wipes', 'Personal Meds']
    }
];

const FeatureCard = ({ feature, index }) => {
    const { Icon, title, text } = feature;
    const isEven = index % 2 === 0;

    return (
        <motion.div
            className={styles.featureCard}
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{ scale: 1.03, y: -5 }}
        >
            <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.5 }}
            >
                <Icon size={40} className={styles.icon} />
            </motion.div>
            <h3 className={styles.featureTitle}>{title}</h3>
            <p className={styles.featureText}>{text}</p>
        </motion.div>
    );
};

const Logistics = () => {
    return (
        <section id="logistics" className={styles.section}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h2
                        className={styles.title}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Safety & Logistics
                    </motion.h2>
                    <motion.p
                        className={styles.intro}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        Operating in extreme environments requires rigorous preparation. We exceed industry standards to ensure your safety and comfort.
                    </motion.p>
                </motion.div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <FeatureCard key={index} feature={feature} index={index} />
                    ))}
                </div>

                <motion.div
                    className={styles.packingSection}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h3
                        className={styles.packingTitle}
                        whileHover={{ scale: 1.02 }}
                    >
                        Essential Packing List
                    </motion.h3>
                    <div className={styles.packingGrid}>
                        {packingData.map((category, catIndex) => (
                            <motion.div
                                key={catIndex}
                                className={styles.packingCategory}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: catIndex * 0.15 }}
                            >
                                <h4>{category.category}</h4>
                                <ul>
                                    {category.items.map((item, itemIndex) => (
                                        <motion.li
                                            key={itemIndex}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: catIndex * 0.15 + itemIndex * 0.1 }}
                                            whileHover={{ x: 5, color: 'var(--color-accent-pink)' }}
                                        >
                                            {item}
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Logistics;

