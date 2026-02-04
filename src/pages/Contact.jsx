import React, { useState } from 'react';
import { Instagram } from 'lucide-react';
import Button from '../components/Button';
import styles from './Contact.module.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for reaching out. We will connect with you shortly.');
        setFormData({ name: '', phone: '', email: '', message: '' });
    };

    return (
        <div className={styles.contact}>
            <header className={styles.header}>
                <div className={styles.container}>
                    <h1 className={styles.title}>Contact Us</h1>
                    <p className={styles.subtitle}>Let's Build Something Reliable</p>
                </div>
            </header>

            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.contactWrapper}>
                        <div className={styles.infoSide}>
                            <h2 className={styles.heading}>Get in Touch</h2>
                            <p className={styles.text}>
                                Whether you have a future project in mind or just want to understand our process better,
                                we are here to listen.
                            </p>

                            <div className={styles.links}>
                                <div className={styles.linkItem}>
                                    <h3>WhatsApp</h3>
                                    <Button onClick={() => window.open('https://wa.me/918679336746', '_blank')}>Chat on WhatsApp</Button>
                                </div>
                                <div className={styles.linkItem}>
                                    <h3>Connect</h3>
                                    <p>📧 <a href="mailto:aryanofficial1199@gmail.com">aryanofficial1199@gmail.com</a></p>
                                    <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Instagram size={20} color="#C9A24D" />
                                        <a href="https://www.instagram.com/aryanchauhan.jr/" target="_blank" rel="noopener noreferrer">@aryanchauhan.jr</a>
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className={styles.formSide}>
                            <form className={styles.form} onSubmit={handleSubmit}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="name">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="email">Email (Optional)</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>
                                <Button type="submit">Send Message</Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
