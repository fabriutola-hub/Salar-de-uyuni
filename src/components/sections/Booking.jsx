import React, { useRef, useState } from 'react';
import styles from './Booking.module.css';
import { motion } from 'framer-motion';

// Magnetic button component
const MagneticButton = ({ children, className, primary }) => {
    const buttonRef = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const button = buttonRef.current;
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        setPosition({ x: x * 0.3, y: y * 0.3 });
    };

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 });
    };

    return (
        <motion.button
            ref={buttonRef}
            className={className}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: 'spring', stiffness: 150, damping: 15 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            {children}
        </motion.button>
    );
};

const Booking = () => {
    const containerVariants = {
        hidden: {
            opacity: 0,
            scale: 0.8,
            rotate: -5,
            y: 100
        },
        visible: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            y: 0,
            transition: {
                duration: 0.8,
                ease: 'easeOut',
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: 'easeOut' }
        }
    };

    return (
        <section id="booking" className={styles.section}>
            <motion.div
                className={styles.container}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <motion.h2
                    className={styles.title}
                    variants={itemVariants}
                >
                    The Altiplano Awaits
                </motion.h2>
                <motion.p
                    className={styles.text}
                    variants={itemVariants}
                >
                    Limited daily departures to ensure exclusivity. Reserve your spot for the 2025 season today.
                </motion.p>
                <motion.div
                    className={styles.btnGroup}
                    variants={itemVariants}
                >
                    <MagneticButton className={styles.primaryBtn} primary>
                        Reserve Now
                    </MagneticButton>
                    <MagneticButton className={styles.secondaryBtn}>
                        Customize Itinerary
                    </MagneticButton>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Booking;

