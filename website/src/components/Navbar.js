"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className={styles.navbar}>
            <Link href="/" className={styles.logo}>
                <img src="https://appwarstechnologies.com/wp-content/uploads/2022/12/appwars-logo.webp" alt="Appwars Technologies Logo" />
            </Link>

            <div className={styles.navLinks}>
                <Link href="/" className={styles.navLink}>Home</Link>
                <Link href="/courses" className={styles.navLink}>Courses</Link>
                <Link href="/blogs" className={styles.navLink}>Blogs</Link>
                <Link href="/about" className={styles.navLink}>About Us</Link>
                <Link href="/placement" className={styles.navLink}>Placement</Link>
                <Link href="/enroll" className={`${styles.navLink} ${styles.cta}`}>Enroll Now</Link>
            </div>

            <button className={styles.mobileMenuBtn} onClick={toggleMenu}>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {isOpen && (
                <div className={styles.mobileMenu}>
                    <Link href="/" className={styles.navLink} onClick={toggleMenu}>Home</Link>
                    <Link href="/courses" className={styles.navLink} onClick={toggleMenu}>Courses</Link>
                    <Link href="/blogs" className={styles.navLink} onClick={toggleMenu}>Blogs</Link>
                    <Link href="/about" className={styles.navLink} onClick={toggleMenu}>About Us</Link>
                    <Link href="/placement" className={styles.navLink} onClick={toggleMenu}>Placement</Link>
                    <Link href="/enroll" className={`${styles.navLink} ${styles.cta}`} onClick={toggleMenu}>Enroll Now</Link>
                </div>
            )}
        </nav>
    );
}
