import React from 'react';
import { motion } from 'framer-motion';
import styles from './Services.module.css';

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const Services = () => {
    const services = [
        {
            title: "Residential Construction",
            desc: "Comprehensive construction services for private homes, from foundation to finish. Focused on durability and aesthetic precision.",
            status: "Upcoming"
        },
        {
            title: "Commercial Projects",
            desc: "Retail and office space construction designed for functionality and business needs.",
            status: "Upcoming"
        },
        {
            title: "Infrastructure Works",
            desc: "Supporting community growth through reliable infrastructure development.",
            status: "Planned"
        },
        {
            title: "Renovation & Development",
            desc: "Breathing new life into existing structures with modern standards and safety upgrades.",
            status: "Planned"
        }
    ];

    return (
        <div className={styles.services}>
            <header className={styles.header}>
                <motion.div
                    className={styles.container}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className={styles.title}>Our Services</h1>
                    <p className={styles.subtitle}>Future-Ready Construction Solutions</p>
                </motion.div>
            </header>

            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.grid}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                className={styles.card}
                                variants={fadeInUp}
                                whileHover={{ y: -8, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                            >
                                <div className={styles.cardHeader}>
                                    <h3 className={styles.cardTitle}>{service.title}</h3>
                                    <span className={`${styles.tag} ${styles[service.status.toLowerCase()]}`}>
                                        {service.status}
                                    </span>
                                </div>
                                <p className={styles.desc}>{service.desc}</p>
                                <div className={styles.note}>
                                    * Currently establishing core processes for this sector.
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                    <motion.div
                        className={styles.infoBlock}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        <p>
                            <strong>Note:</strong> At Chauhan BuildTech, we do not over-promise.
                            We are currently in our foundation phase, meticulously building our capabilities to ensure
                            that when we launch these services, they meet the highest standards of quality and reliability.
                        </p>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Services;
