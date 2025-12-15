import React from 'react';
import styles from './Logistics.module.css';
import { Wind, ShieldCheck, Wifi, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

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
                    <h2 className={styles.title}>Safety & Logistics</h2>
                    <p className={styles.intro}>
                        Operating in extreme environments requires rigorous preparation. We exceed industry standards to ensure your safety and comfort.
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    <motion.div
                        className={styles.featureCard}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <Wind size={40} className={styles.icon} />
                        <h3 className={styles.featureTitle}>Medical Oxygen</h3>
                        <p className={styles.featureText}>
                            Every vehicle is equipped with medical-grade oxygen tanks for immediate altitude sickness relief.
                        </p>
                    </motion.div>

                    <motion.div
                        className={styles.featureCard}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <Wifi size={40} className={styles.icon} />
                        <h3 className={styles.featureTitle}>Satellite Comms</h3>
                        <p className={styles.featureText}>
                            Redundant communication systems (Iridium Sat Phones) for areas with zero cellular coverage.
                        </p>
                    </motion.div>

                    <motion.div
                        className={styles.featureCard}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <UserCheck size={40} className={styles.icon} />
                        <h3 className={styles.featureTitle}>Limited Occupancy</h3>
                        <p className={styles.featureText}>
                            Max 4 passengers per vehicle (vs. standard 6) guarantees window seats and extra storage.
                        </p>
                    </motion.div>
                </div>

                <div className={styles.packingSection}>
                    <h3 className={styles.packingTitle}>Essential Packing List</h3>
                    <div className={styles.packingGrid}>
                        <div className={styles.packingCategory}>
                            <h4>Clothing</h4>
                            <ul>
                                <li>Thermal Base Layers</li>
                                <li>Fleece Mid-layer</li>
                                <li>Down Jacket</li>
                                <li>Wind/Rainproof Shell</li>
                            </ul>
                        </div>

                        <div className={styles.packingCategory}>
                            <h4>Gear</h4>
                            <ul>
                                <li>UV400 Sunglasses</li>
                                <li>Headlamp</li>
                                <li>Powerbank (20k mAh)</li>
                                <li>Sleeping Bag Liner</li>
                            </ul>
                        </div>

                        <div className={styles.packingCategory}>
                            <h4>Personal</h4>
                            <ul>
                                <li>Lip Balm (SPF)</li>
                                <li>Sunscreen (50+)</li>
                                <li>Wet Wipes</li>
                                <li>Personal Meds</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Logistics;
