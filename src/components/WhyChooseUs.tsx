"use client";

import React from 'react';
import styles from './WhyChooseUs.module.css';
import { Check, Home, Shield, Zap, DollarSign, Award, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  { icon: Award, title: "100% Accuracy", desc: "Highly accurate results verified by certified professionals." },
  { icon: Shield, title: "Certified Lab", desc: "State-of-the-Art Equipment meeting international standards." },
  { icon: Clock, title: "24/7 Service", desc: "Quick turnaround time. We are always here for you." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Cost-effective packages designed for your healthcare needs." },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className={`section ${styles.whySection}`}>
      <div className="container">
        <h2 className="section-title">Why Choose MedNex?</h2>
        
        <div className={styles.contentWrapper}>
          <motion.div 
            className={styles.imageSide}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
             <div className={styles.imagePlaceholder}>
               <Shield size={100} style={{ margin: '0 auto 1rem', opacity: 0.2 }} />
               <h3>Trusted Partner in Diagnostics</h3>
             </div>
          </motion.div>

          <div className={styles.listSide}>
            <div className={styles.featureList}>
              {features.map((feature, index) => (
                <motion.div 
                  key={index} 
                  className={styles.featureItem}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <div className={styles.checkCircle}>
                    <Check size={20} />
                  </div>
                  <div>
                    <div className={styles.featureText}>{feature.title}</div>
                    <div className={styles.featureDesc}>{feature.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div 
          className={styles.homeCollectionBanner}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className={styles.homeIcon}>
            <Home size={40} />
          </div>
          <div className={styles.homeBannerContent}>
            <h3>HOME COLLECTION AVAILABLE</h3>
            <p>Safe • Convenient • On Time. We collect samples from your home, so you don't have to step out!</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
