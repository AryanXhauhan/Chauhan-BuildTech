import React from 'react';
import { motion } from 'framer-motion';
import styles from './Approach.module.css';

const fadeInUp = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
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

const Approach = () => {
    const steps = [
        {
            title: "Planning & Coordination",
            desc: "Detailed roadmap before a single brick is laid. We coordinate with architects, suppliers, and labor to ensure timelines are realistic and met.",
            icon: "📋"
        },
        {
            title: "Material Quality Standards",
            desc: "No compromise on raw materials. We use only approved brands and conduct quality checks to ensure structural integrity.",
            icon: "🧱"
        },
        {
            title: "Execution Discipline",
            desc: "Adherence to engineering drawings and standard operating procedures. Every stage is verified against the plan.",
            icon: "⚙️"
        },
        {
            title: "Safety & Compliance",
            desc: "A safe site is a productive site. We strictly follow safety protocols to protect our workers and your property.",
            icon: "⛑️"
        },
        {
            title: "Communication & Reporting",
            desc: "You are never left in the dark. Regular updates, site photos, and transparent reporting keep you informed.",
            icon: "📢"
        }
    ];

    return (
        <div className={styles.approach}>
            <header className={styles.header}>
                <motion.div
                    className={styles.container}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className={styles.title}>Our Approach</h1>
                    <p className={styles.subtitle}>Disciplined. Transparent. Professional.</p>
                </motion.div>
            </header>

            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.timeline}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                    >
                        {steps.map((step, index) => (
                            <motion.div key={index} className={styles.step} variants={fadeInUp}>
                                <div className={styles.iconWrapper}>
                                    <motion.div
                                        className={styles.icon}
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                    >
                                        {step.icon}
                                    </motion.div>
                                </div>
                                <div className={styles.content}>
                                    <h3 className={styles.stepTitle}>{step.title}</h3>
                                    <p className={styles.stepText}>{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Approach;
