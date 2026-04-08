import React from 'react';
import { Scroll } from '@react-three/drei';
import { Activity, Shield, Sparkles, ChevronDown, MapPin, Clock, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Instagram = ({ size = 24, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const UIOverlay = () => {
  return (
    <Scroll html style={{ width: '100vw' }}>
      <div className="ui-layer">
        {/* PAGE 1: Hero */}
        <section className="section" style={{ pointerEvents: 'none' }}>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="hero-content" 
            style={{ pointerEvents: 'auto', maxWidth: '600px' }}
          >
            <h1 className="hero-title">Dental Care<br/>by Dr. Saba</h1>
            <p className="hero-subtitle">
              Dental Studio And Implant Center. Transforming smiles with expertise and care.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Transform Your Smile
            </motion.button>
          </motion.div>
          
          <div className="scroll-indicator">
            <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Scroll to explore</span>
            <ChevronDown size={20} />
          </div>
        </section>

        {/* PAGE 2: Services */}
        <section id="services" className="section" style={{ pointerEvents: 'none' }}>
          <div className="section-container">
            <h2 className="section-title">Our Services</h2>
            <p className="hero-subtitle">Comprehensive dental care for your family.</p>
            
            <div className="services-grid">
              <motion.div 
                whileHover={{ y: -10, scale: 1.02 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="service-card glass-panel"
              >
                <div className="service-icon">
                  <Sparkles size={24} />
                </div>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Cosmetic Dentistry</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Enhance your smile beautifully with our advanced whitening and cosmetic procedures.</p>
              </motion.div>

              <motion.div 
                whileHover={{ y: -10, scale: 1.02 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="service-card glass-panel"
              >
                <div className="service-icon">
                  <Shield size={24} />
                </div>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Implants & Root Canals</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Exceptional restorations, implants and painless treatments.</p>
              </motion.div>

              <motion.div 
                whileHover={{ y: -10, scale: 1.02 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="service-card glass-panel"
              >
                <div className="service-icon">
                  <Activity size={24} />
                </div>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Preventative Care</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Routine checkups, cleanings, and specialized pediatric care.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* PAGE 3: About Dr Saba */}
        <section id="about" className="section" style={{ pointerEvents: 'none', justifyContent: 'center' }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-panel about-panel"
          >
            <div className="about-header">
              <div className="star-icon-wrapper">
                <Star color="white" />
              </div>
              <h2 className="section-title">Meet Dr. Saba</h2>
            </div>
            <h3 className="dr-name">Dr. Saba Shaikh Bilakhia</h3>
            <p style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '1rem' }}>
              "A Dentist Mom"
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1.1rem', marginBottom: '2rem' }}>
              Welcome to our family-friendly clinic where we believe in transforming smiles with expertise and a mother's care. With extensive experience in modern dentistry, Dr. Saba provides a comforting environment tailored to ease dental anxiety for patients of all ages.
            </p>
            <motion.a 
              whileHover={{ scale: 1.05, color: '#c2185b' }}
              href="https://instagram.com/dentalcareby_drsaba" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#e91e63', textDecoration: 'none', fontWeight: 600 }}
            >
              <Instagram size={20} />
              @dentalcareby_drsaba
            </motion.a>
          </motion.div>
        </section>

        {/* PAGE 4: Location & Timings */}
        <section id="location" className="section" style={{ pointerEvents: 'none' }}>
           <div className="section-container">
            <h2 className="section-title">Visit Our Clinic</h2>
            
            <div className="services-grid location-grid">
              <div className="service-card glass-panel location-card">
                <MapPin size={32} color="#e91e63" className="location-icon" />
                <h3 className="location-title">Our Location</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  Subhashchandra Bose Co-op Housing Society, AA1<br/>
                  Sion-Bandra Link Rd, opp. New ONGC Tower<br/>
                  Mukund Nagar, Dharavi, Mumbai<br/>
                  Maharashtra 400017
                </p>
              </div>

              <div className="service-card glass-panel location-card">
                <Clock size={32} color="#e91e63" className="location-icon" />
                <h3 className="location-title">Clinic Timings</h3>
                <p className="timings-text">
                  Monday to Saturday<br/>
                  <br/>
                  <span style={{ color: '#e91e63', fontSize: '1.2rem', fontWeight: 700 }}>11:00 AM - 08:00 PM</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PAGE 5: CTA */}
        <section id="contact" className="section cta-section">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-panel cta-panel"
          >
            <h2 className="section-title">Ready for a perfect smile?</h2>
            <p className="hero-subtitle" style={{ textAlign: 'center' }}>
              Call or walk in today to experience exceptional dental care in Mumbai.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary" style={{ padding: '15px 40px', fontSize: '1.2rem' }}
            >
              Schedule Your Visit
            </motion.button>
          </motion.div>
        </section>

      </div>
    </Scroll>
  );
};

export default UIOverlay;
