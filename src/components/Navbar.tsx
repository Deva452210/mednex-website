"use client";

import React, { useState } from 'react';
import styles from './Navbar.module.css';
import { Microscope, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <div className={styles.logo}>
          <Microscope size={32} className={styles.logoIcon} />
          <div className={styles.logoText}>
            Med<span>Nex</span>
          </div>
        </div>

        <ul className={styles.navLinks}>
          <li><a href="#services" className={styles.navLink}>Services</a></li>
          <li><a href="#why-us" className={styles.navLink}>Why Choose Us</a></li>
          <li>
            <a href="#contact" className={`btn btn-primary ${styles.contactBtn}`}>
              Contact Us
            </a>
          </li>
        </ul>

        <button 
          className={styles.mobileMenuBtn}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Basic inline mobile menu mapping for simplicity */}
      {isMobileMenuOpen && (
        <div style={{ backgroundColor: 'var(--light-blue)', padding: '1rem', textAlign: 'center' }}>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li><a href="#services" onClick={() => setIsMobileMenuOpen(false)} style={{ fontWeight: 600 }}>Services</a></li>
            <li><a href="#why-us" onClick={() => setIsMobileMenuOpen(false)} style={{ fontWeight: 600 }}>Why Choose Us</a></li>
            <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="btn btn-primary">Contact Us</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
