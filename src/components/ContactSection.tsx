"use client";

import React from 'react';
import styles from './ContactSection.module.css';
import { Phone, MapPin, Microscope, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactSection = () => {
  return (
    <section id="contact" className={`section ${styles.contactSection}`}>
      <div className="container">
        <h2 className="section-title">Visit Us Today</h2>
        
        <div className={styles.contactGrid}>
          <motion.div 
            className={styles.contactInfoBox}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>
                <Phone size={30} />
              </div>
              <div className={styles.contactText}>
                <h4>Book Your Appointment</h4>
                <p>9944737433</p>
                <p>7708486840</p>
              </div>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIcon}>
                <MapPin size={30} />
              </div>
              <div className={styles.contactText}>
                <h4>Our Address</h4>
                <p>Madurai, Tamil Nadu</p>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-light)', display: 'block', marginTop: '0.5rem' }}>
                  Easily Accessible • Ample Parking Space
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className={styles.contactRight}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.footerLogo}>
              <Microscope size={60} color="var(--primary-green)" />
              <div>Med<span>Nex</span></div>
            </div>
            
            <p className={styles.tagline}>"Early Detection Saves Lives!"</p>
            
            <div className={styles.actionButtons}>
              <a href="tel:9944737433" className="btn btn-primary" style={{ padding: '1rem' }}>
                <Phone size={24} />
                Call Now
              </a>
              <a href="https://wa.me/919944737433" target="_blank" rel="noopener noreferrer" className={`btn ${styles.btnWhatsapp}`} style={{ padding: '1rem' }}>
                <MessageCircle size={24} />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
