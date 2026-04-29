"use client";

import React from 'react';
import styles from './ServicesSection.module.css';
import { Droplet, Activity, Dna, Stethoscope, Beaker, HeartPulse, ShieldCheck, FileCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  { icon: Droplet, title: "Blood Tests", desc: "Comprehensive analysis including CBC, Sugar, Lipid Profile, and more." },
  { icon: Beaker, title: "Urine Tests", desc: "Detailed urinalysis for kidney function, infections, and other conditions." },
  { icon: Dna, title: "DNA & Genetic Testing", desc: "Advanced genetic screening and personalized medicine profiles." },
  { icon: Activity, title: "Imaging & Radiology", desc: "Partnered high-quality imaging services for accurate internal diagnostics." },
  { icon: HeartPulse, title: "Hormone Tests", desc: "Complete hormone profiling including Thyroid, Vitamin D, and B12." },
  { icon: ShieldCheck, title: "Health Check-up Packages", desc: "Tailored full-body checkup packages for all age groups." },
];

const bloodTests = [
  "Routine Blood Tests",
  "Complete Blood Count (CBC)",
  "Blood Sugar & HbA1c",
  "Lipid Profile",
  "Liver & Kidney Function Tests",
  "Thyroid Profile",
  "Vitamin & Hormone Tests",
  "Infection Screening"
];

const ServicesSection = () => {
  return (
    <section id="services" className={`section ${styles.servicesSection}`}>
      <div className="container">
        <h2 className="section-title">Our Complete Services</h2>
        
        <div className="grid grid-cols-3">
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className={styles.serviceCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={styles.iconWrapper}>
                <service.icon size={32} />
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>{service.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className={styles.specialSection}>
          <h3 className={styles.specialTitle}>Comprehensive Blood Test Services</h3>
          <div className="grid grid-cols-4">
            {bloodTests.map((test, index) => (
              <motion.div 
                key={index} 
                className={styles.bloodTestItem}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <FileCheck size={20} className={styles.checkIcon} />
                <span>{test}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
