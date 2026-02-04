import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.section}>
                        <h3 className={styles.heading}>Chauhan BuildTech</h3>
                        <p className={styles.text}>Building with Vision, Discipline, and Transparency.</p>
                    </div>

                    <div className={styles.section}>
                        <h4 className={styles.subHeading}>Quick Links</h4>
                        <ul className={styles.links}>
                            <li><NavLink to="/about">About Us</NavLink></li>
                            <li><NavLink to="/services">Services</NavLink></li>
                            <li><NavLink to="/projects">Projects</NavLink></li>
                            <li><NavLink to="/contact">Contact</NavLink></li>
                        </ul>
                    </div>

                    <div className={styles.section}>
                        <h4 className={styles.subHeading}>Connect</h4>
                        <ul className={styles.links}>
                            {/* Placeholders for now */}
                            <li><a href="https://www.instagram.com/aryanchauhan.jr/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                            <li><a href="https://wa.me/918679336746" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                            <li><a href="mailto:aryanofficial1199@gmail.com">Email</a></li>
                        </ul>
                    </div>
                </div>
                <div className={styles.copyright}>
                    &copy; {new Date().getFullYear()} Chauhan BuildTech. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
