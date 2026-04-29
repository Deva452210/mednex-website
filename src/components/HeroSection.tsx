"use client";

import React from 'react';
import styles from './HeroSection.module.css';
import { Check, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        
        {/* Left Text Content */}
        <motion.div 
          className={styles.textContent}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.badge}>
            <Check size={14} className={styles.badgeIcon} strokeWidth={3} />
            OPENING OFFER: 10% DISCOUNT ON ALL TESTS
          </div>
          
          <h1 className={styles.title}>
            Accurate, Reliable <br />
            <span>Blood Test Services</span>
          </h1>
          
          <p className={styles.subtitle}>
            Get trusted diagnostic services for your health with our state-of-the-art laboratory and experienced professionals. Early detection saves lives!
          </p>
          
          <div className={styles.buttonGroup}>
            <a href="#services" className={styles.primaryBtn}>
              Book Test <ArrowRight size={20} />
            </a>
            <a href="#contact" className={styles.secondaryBtn}>
              Contact Us
            </a>
          </div>

          <div className={styles.featuresRow}>
            <div className={styles.featureItem}>
              <Check size={18} className={styles.featureIcon} strokeWidth={3} />
              Accurate Results
            </div>
            <div className={styles.featureItem}>
              <Check size={18} className={styles.featureIcon} strokeWidth={3} />
              Fast Turnaround
            </div>
            <div className={styles.featureItem}>
              <Check size={18} className={styles.featureIcon} strokeWidth={3} />
              24/7 Service
            </div>
          </div>
        </motion.div>

        {/* Right Image Content */}
        <motion.div 
          className={styles.imageContent}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={styles.imageWrapper}>
            <div className={styles.imageOverlay}></div>
            
            <div className={styles.statsCard}>
              <div className={styles.statItem}>
                <div className={styles.statValue}>15,000+</div>
                <div className={styles.statLabel}>Successful Tests Monthly</div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statValue}>99.9%</div>
                <div className={styles.statLabel}>Diagnostic Accuracy</div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
