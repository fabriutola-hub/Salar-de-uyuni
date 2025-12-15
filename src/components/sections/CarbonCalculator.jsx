import React, { useState } from 'react';
import styles from './CarbonCalculator.module.css';
import { Leaf } from 'lucide-react';
import useScrollReveal from '../../hooks/useScrollReveal';

const CarbonCalculator = () => {
    const [flightHours, setFlightHours] = useState(0);
    const [tourType, setTourType] = useState('3day');
    const revealRef = useScrollReveal();

    // Rough estimation: 90kg CO2 per hour of flight + Tour Base
    // Tour Base: 3day = 150kg, 4day = 180kg
    const calculateEmission = () => {
        const flightEmission = flightHours * 90;
        const tourEmission = tourType === '3day' ? 150 : 180;
        return flightEmission + tourEmission;
    };

    return (
        <section className={`${styles.section} reveal-hidden`} ref={revealRef}>
            <div className={styles.card}>
                <Leaf size={40} color="var(--color-primary-light)" style={{ marginBottom: '1rem' }} />
                <h2 className={styles.title}>Regenerative Travel Impact</h2>
                <p className={styles.description}>
                    We are committed to net-zero. Calculate your footprint and we'll match your offset contribution
                    through local quinoa agriculture projects.
                </p>

                <div className={styles.calculator}>
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Flight Hours (Round Trip)</label>
                        <input
                            type="number"
                            min="0"
                            className={styles.input}
                            value={flightHours}
                            onChange={(e) => setFlightHours(Number(e.target.value))}
                            placeholder="e.g. 12"
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Expedition Type</label>
                        <select
                            className={styles.select}
                            value={tourType}
                            onChange={(e) => setTourType(e.target.value)}
                        >
                            <option value="3day">Standard 3-Day Expedition</option>
                            <option value="4day">Slow Travel 4-Day Expedition</option>
                        </select>
                    </div>

                    <div className={styles.resultBox}>
                        <span className={styles.co2Value}>{calculateEmission()} kg CO2e</span>
                        <span className={styles.co2Label}>Estimated Total Footprint</span>
                    </div>
                </div>

                <button className={styles.offsetBtn}>Offset Now (Optional)</button>
                <span className={styles.offsetNote}>Funds go directly to 'Uyuni Verde' community initiative.</span>
            </div>
        </section>
    );
};

export default CarbonCalculator;
