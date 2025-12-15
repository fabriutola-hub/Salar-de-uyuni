import React from 'react';
import styles from './Booking.module.css';

const Booking = () => {
    return (
        <section id="booking" className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>The Altiplano Awaits</h2>
                <p className={styles.text}>
                    Limited daily departures to ensure exclusivity. Reserve your spot for the 2025 season today.
                </p>
                <div className={styles.btnGroup}>
                    <button className={styles.primaryBtn}>Reserve Now</button>
                    <button className={styles.secondaryBtn}>Customize Itinerary</button>
                </div>
            </div>
        </section>
    );
};

export default Booking;
