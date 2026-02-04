import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';
import logo from '../assets/cb.jpg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About Us' },
        { path: '/approach', label: 'Our Approach' },
        { path: '/services', label: 'Services' },
        { path: '/projects', label: 'Projects' },
        { path: '/founder', label: 'Founder' },
        { path: '/contact', label: 'Contact' },
    ];

    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <NavLink to="/" className={styles.logoLink} onClick={() => setIsOpen(false)}>
                    <img src={logo} alt="Chauhan BuildTech" className={styles.logo} />
                </NavLink>

                <div className={styles.mobileMenuBtn} onClick={toggleMenu}>
                    {isOpen ? <X color="white" /> : <Menu color="white" />}
                </div>

                <ul className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <NavLink
                                to={link.path}
                                className={({ isActive }) =>
                                    isActive ? `${styles.link} ${styles.activeLink}` : styles.link
                                }
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
