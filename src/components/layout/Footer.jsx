import React from 'react';
import styles from './Footer.module.css';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <h3>UYUNI 2025</h3>
                        <p>
                            Authentic immersion and regenerative exploration in the heart of the Bolivian Altiplano.
                        </p>
                        <div className={styles.certifications}>
                            <span className={styles.certBadge}>Safe Travels</span>
                            <span className={styles.certBadge}>Good Travel Seal</span>
                            <span className={styles.certBadge}>EarthCheck</span>
                        </div>
                    </div>

                    <div className={styles.column}>
                        <h4>Exploration</h4>
                        <ul className={styles.linkList}>
                            <li><a href="#itineraries">3-Day Expedition</a></li>
                            <li><a href="#itineraries">4-Day Slow Travel</a></li>
                            <li><a href="#mountaineering">Tunupa Ascent</a></li>
                            <li><a href="#luxury">Kachi Lodge Experience</a></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h4>Resources</h4>
                        <ul className={styles.linkList}>
                            <li><a href="#photographers">Photographer's Guide</a></li>
                            <li><a href="#acclimatization">Health & Altitude</a></li>
                            <li><a href="#packing">Packing List</a></li>
                            <li><a href="#sustainability">Carbon Calculator</a></li>
                        </ul>
                    </div>

                    <div className={styles.column}>
                        <h4>Contact</h4>
                        <ul className={styles.linkList}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Mail size={16} /> info@uyuni2025.bo
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Phone size={16} /> +591 2 123 4567
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <MapPin size={16} /> Av. Ferroviaria, Uyuni, Bolivia
                            </li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottomBar}>
                    <p>&copy; 2025 Uyuni Expeditions. All rights reserved.</p>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <Instagram size={20} style={{ cursor: 'pointer' }} />
                        <Facebook size={20} style={{ cursor: 'pointer' }} />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
