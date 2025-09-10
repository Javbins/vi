// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className="container">
        <div className={styles['navbar-inner']}>
          {/* Logo */}
          <a href="#" className={styles.logo}>
            <span className={styles['logo-mark']}>A</span> Astariqa
          </a>

          {/* Desktop Navigation */}
          <nav className={styles['nav-links']}>
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#blog">Blog</a>
          </nav>

          {/* CTA Button */}
          <a href="#contact" className={styles['cta-button']}>
            Book a call
          </a>
        </div>
      </div>
    </header>
  );
}