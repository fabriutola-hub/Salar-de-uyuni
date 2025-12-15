import React from 'react';
import styles from './Trust.module.css';

const Trust = () => {
    return (
        <section id="sustainability" className={styles.section}>
            <div className="container">
                <div className={styles.trustContainer}>
                    <h2 className={styles.title}>Travel with Confidence</h2>

                    <div className={styles.certGrid}>
                        <div className={styles.certItem}>
                            <div className={styles.certCircle}>Good Travel Seal</div>
                            <span>Sustainability</span>
                        </div>
                        <div className={styles.certItem}>
                            <div className={styles.certCircle}>Earth Check</div>
                            <span>Certified</span>
                        </div>
                        <div className={styles.certItem}>
                            <div className={styles.certCircle}>Safe Travels</div>
                            <span>WTTC</span>
                        </div>
                    </div>

                    <div className={styles.reviewWidget}>
                        <div className={styles.reviewStars}>★★★★★</div>
                        <p className={styles.reviewText}>
                            "The commitment to safety and interaction with the local communities made this
                            vastly superior to the standard tours. The private sunset session was magical."
                        </p>
                        <p className={styles.reviewAuthor}>— Sarah J., United Kingdom</p>
                        <p className={styles.widgetNote}>
                            Live reviews from TripAdvisor & Google (Widget Placeholder)
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Trust;
