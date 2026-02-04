import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import styles from './Home.module.css';
import logo from '../assets/cb.jpg';
import founderPhoto from '../assets/AryanChauhan.jpg';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const Home = () => {
    return (
        <div className={styles.home}>
            {/* Hero Section */}
            <motion.section
                className={styles.hero}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
            >
                <div className={styles.container}>
                    <motion.img
                        src={logo}
                        alt="Chauhan BuildTech Logo"
                        className={styles.heroLogo}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8, ease: "backOut" }}
                    />
                    <motion.p className={styles.subHeadline} variants={fadeInUp}>
                        A construction brand focused on quality, transparency & disciplined processes
                    </motion.p>
                    <div className={styles.ctaWrapper}>
                        <NavLink to="/approach">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button>Know Our Approach</Button>
                            </motion.div>
                        </NavLink>
                    </div>
                </div>
            </motion.section>

            {/* About Snapshot */}
            <section className={styles.sectionAlt}>
                <div className={styles.container}>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeInUp}
                    >
                        <h2 className={styles.sectionTitle}>Who We Are</h2>
                        <p className={styles.textBlock}>
                            Chauhan BuildTech is a construction-focused brand currently in its early stage,
                            built with the vision of delivering reliable and process-driven construction solutions.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Focus Areas */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>Our Focus Areas</h2>
                    <motion.div
                        className={styles.grid}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={staggerContainer}
                    >
                        {[
                            { title: "Residential Construction", tag: "Upcoming" },
                            { title: "Commercial Projects", tag: "Upcoming" },
                            { title: "Infrastructure Works", tag: "Planned" },
                            { title: "Renovation & Development", tag: "Planned" }
                        ].map((item, index) => (
                            <motion.div key={index} className={styles.card} variants={fadeInUp} whileHover={{ y: -10 }}>
                                <h3>{item.title}</h3>
                                <span className={styles.tag}>{item.tag}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Our Approach Snapshot */}
            <section className={styles.sectionAlt}>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>Our Approach</h2>
                    <motion.div
                        className={styles.approachGrid}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        {[
                            "Planning & coordination",
                            "Quality standards",
                            "Process discipline",
                            "Transparent communication"
                        ].map((text, i) => (
                            <motion.div key={i} className={styles.approachItem} variants={fadeInUp}>
                                <span className={styles.checkIcon}>✓</span>
                                <span>{text}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Founder Snapshot */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                    >
                        <h2 className={styles.sectionTitle}>Founder</h2>
                        <div className={styles.founderBlock}>
                            <motion.img
                                src={founderPhoto}
                                alt="Aryan Chauhan"
                                className={styles.founderPhoto}
                                whileHover={{ scale: 1.1, rotate: 2 }}
                                transition={{ duration: 0.3 }}
                            />
                            <div>
                                <p className={styles.textBlock}>
                                    Founded by <strong>Aryan Chauhan</strong>, Chauhan BuildTech is being built with a long-term
                                    vision of reliable, quality-focused construction delivery.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className={styles.whiteTitle}>Ready to Connect?</h2>
                        <div className={styles.buttonGroup}>
                            <motion.div whileHover={{ scale: 1.05 }}>
                                <Button onClick={() => window.open('https://wa.me/918679336746', '_blank')}>WhatsApp</Button>
                            </motion.div>
                            <NavLink to="/contact">
                                <motion.div whileHover={{ scale: 1.05 }}>
                                    <Button className={styles.outlineButton}>Contact Form</Button>
                                </motion.div>
                            </NavLink>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
