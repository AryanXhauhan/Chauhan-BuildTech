import React from 'react';
import { motion } from 'framer-motion';
import styles from './Founder.module.css';
import founderPhoto from '../assets/AryanChauhan.jpg';

const Founder = () => {
    return (
        <div className={styles.founder}>
            <header className={styles.header}>
                <motion.div
                    className={styles.container}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className={styles.title}>The Founder</h1>
                    <p className={styles.subtitle}>Leadership Driven by Process</p>
                </motion.div>
            </header>

            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.profileCard}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                    >
                        <div className={styles.photoContainer}>
                            <motion.img
                                src={founderPhoto}
                                alt="Aryan Chauhan"
                                className={styles.founderPhoto}
                                initial={{ scale: 1.1, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.8 }}
                            />
                        </div>
                        <div className={styles.content}>
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                <h2 className={styles.name}>Aryan Chauhan</h2>
                                <p className={styles.role}>Founder, Chauhan BuildTech</p>
                                <div className={styles.divider}></div>
                                <p className={styles.bio}>
                                    Aryan Chauhan founded Chauhan BuildTech with the specific intent of building a disciplined,
                                    process-driven construction brand.
                                </p>
                                <p className={styles.bio}>
                                    Recognizing the gap in the market for transparency and organized execution, he established
                                    the company to bring a professional, corporate approach to construction contracting. His vision
                                    is not just to build structures, but to build trust through uncompromised quality standards
                                    and clear communication.
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Founder;
