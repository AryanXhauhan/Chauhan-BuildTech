import React from 'react';
import { motion } from 'framer-motion';
import styles from './About.module.css';

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const About = () => {
    return (
        <div className={styles.about}>
            <header className={styles.header}>
                <motion.div
                    className={styles.container}
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                >
                    <h1 className={styles.title}>About Us</h1>
                    <p className={styles.subtitle}>Building Trust Through Transparency</p>
                </motion.div>
            </header>

            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.contentBlock}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                    >
                        <h2 className={styles.heading}>About Chauhan BuildTech</h2>
                        <p className={styles.text}>
                            Chauhan BuildTech is a construction brand in its foundation phase, focused on building strong systems,
                            processes, and execution discipline before taking on independent projects. We believe that a great
                            structure starts with a solid blueprint, and the same applies to our company.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className={styles.sectionAlt}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.visionBlock}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                    >
                        <h2 className={styles.heading}>Our Vision</h2>
                        <p className={styles.visionText}>
                            To build a reliable construction brand known for quality, transparency, and long-term value.
                            We aim to redefine the contractor-client relationship by eliminating ambiguity and delivering exactly what is promised.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.container}>
                    <h2 className={styles.heading}>Core Values</h2>
                    <motion.div
                        className={styles.grid}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        <motion.div className={styles.card} variants={fadeInUp} whileHover={{ y: -5 }}>
                            <h3 className={styles.cardTitle}>Quality Over Speed</h3>
                            <p>We prioritize doing things right over doing them fast. Shortcuts are not in our vocabulary.</p>
                        </motion.div>
                        <motion.div className={styles.card} variants={fadeInUp} whileHover={{ y: -5 }}>
                            <h3 className={styles.cardTitle}>Transparency in Work</h3>
                            <p>Honest reporting and clear communication at every stage of the construction process.</p>
                        </motion.div>
                        <motion.div className={styles.card} variants={fadeInUp} whileHover={{ y: -5 }}>
                            <h3 className={styles.cardTitle}>Process-Driven Execution</h3>
                            <p>Reliance on proven systems and checklists rather than ad-hoc decision making.</p>
                        </motion.div>
                        <motion.div className={styles.card} variants={fadeInUp} whileHover={{ y: -5 }}>
                            <h3 className={styles.cardTitle}>Long-Term Thinking</h3>
                            <p>We build relationships and structures that stand the test of time.</p>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;

