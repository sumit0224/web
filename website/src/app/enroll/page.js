"use client";

import { useState } from 'react';
import { toast } from 'sonner';
import styles from './page.module.css';

export default function Enroll() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        course: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/enroll', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                toast.success('Enrollment successful! Please check your email.');
                setFormData({ name: '', email: '', phone: '', course: '', message: '' });
            } else {
                toast.error('Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Enrollment error:', error);
            toast.error('Error submitting form.');
        }
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Enroll Now</h1>
            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.group}>
                    <label className={styles.label} htmlFor="name">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        className={styles.input}
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className={styles.group}>
                    <label className={styles.label} htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        className={styles.input}
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className={styles.group}>
                    <label className={styles.label} htmlFor="phone">Phone Number</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className={styles.input}
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className={styles.group}>
                    <label className={styles.label} htmlFor="course">Select Course</label>
                    <select
                        id="course"
                        name="course"
                        className={styles.select}
                        value={formData.course}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Select a Course --</option>
                        <option value="web-development">Full Stack Web Development</option>
                        <option value="data-science">Data Science & AI</option>
                        <option value="cloud-computing">Cloud Computing with AWS</option>
                    </select>
                </div>

                <div className={styles.group}>
                    <label className={styles.label} htmlFor="message">Message (Optional)</label>
                    <textarea
                        id="message"
                        name="message"
                        className={styles.textarea}
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <button type="submit" className={styles.submitBtn}>Submit Application</button>
            </form>
        </div>
    );
}
