import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import styles from './Projects.module.css';

const Projects = () => {
    return (
        <div className={styles.projects}>
            <header className={styles.header}>
                <motion.div
                    className={styles.container}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className={styles.title}>Our Projects</h1>
                    <p className={styles.subtitle}>Execution Begins with Preparation</p>
                </motion.div>
            </header>

            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.emptyStateCard}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        whileHover={{ y: -5 }}
                    >
                        <motion.div
                            className={styles.icon}
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 5, repeatDelay: 3 }}
                        >
                            🏗️
                        </motion.div>
                        <h2 className={styles.heading}>Work in Progress</h2>
                        <p className={styles.text}>
                            Projects will be listed here as execution begins.
                            <strong> Chauhan BuildTech</strong> is currently focused on preparation, learning,
                            and building strong execution standards before maximizing volume.
                        </p>
                        <div className={styles.divider}></div>
                        <p className={styles.subText}>
                            We believe in showcasing work only when it meets our strict quality benchmarks.
                            Stay tuned for updates.
                        </p>
                        <div className={styles.action}>
                            <NavLink to="/contact">
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button>Discuss a Future Project</Button>
                                </motion.div>
                            </NavLink>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Projects;
