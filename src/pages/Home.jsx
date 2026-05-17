import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, BookOpen, AlertTriangle, Users } from 'lucide-react';
import Card from '../components/Card';

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContent}>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            style={styles.heroTitle}
          >
            Safety First.<br/>Always Prepared.
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={styles.heroSubtitle}
          >
            The comprehensive disaster preparedness platform for modern educational institutions. Equip your students and staff with the knowledge and tools they need to stay safe.
          </motion.p>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={styles.heroActions}
          >
            <Link to="/guidelines" className="btn btn-primary">
              View Guidelines
            </Link>
            <Link to="/report" className="btn btn-danger">
              Report Hazard
            </Link>
          </motion.div>
        </div>
        <div style={styles.heroPattern}></div>
      </section>

      {/* Features Section */}
      <section className="container" style={{ padding: '4rem 2rem' }}>
        <div style={styles.sectionHeader}>
          <h2>Platform Features</h2>
          <p>Everything you need to manage campus safety in one place.</p>
        </div>

        <div style={styles.grid}>
          <Card 
            title="Disaster Guidelines" 
            icon={<BookOpen size={24} />} 
            iconColor="var(--color-primary)"
          >
            <p>Access comprehensive, easy-to-read guidelines for earthquakes, fires, floods, and other emergencies.</p>
          </Card>
          
          <Card 
            title="Training & Quizzes" 
            icon={<ShieldCheck size={24} />} 
            iconColor="var(--color-success)"
          >
            <p>Interactive training modules and quizzes to ensure all students and staff are fully prepared.</p>
          </Card>
          
          <Card 
            title="Hazard Reporting" 
            icon={<AlertTriangle size={24} />} 
            iconColor="var(--color-secondary)"
          >
            <p>Quickly report unsafe conditions around campus with location tags and photo uploads.</p>
          </Card>
          
          <Card 
            title="Emergency Coordination" 
            icon={<Users size={24} />} 
            iconColor="var(--color-accent)"
          >
            <p>Centralized communication hub for administrators to broadcast alerts and manage drills.</p>
          </Card>
        </div>
      </section>
      
      {/* Call to Action */}
      <section style={styles.cta}>
        <div className="container" style={styles.ctaContent}>
          <h2>Ready to secure your campus?</h2>
          <p>Access your dashboard and start your safety training today.</p>
          <Link to="/dashboard" className="btn" style={{ backgroundColor: 'white', color: 'var(--color-primary)', marginTop: '1.5rem' }}>
            Go to Dashboard
          </Link>
        </div>
      </section>
    </div>
  );
};

const styles = {
  hero: {
    position: 'relative',
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-surface)',
    padding: '6rem 0',
    overflow: 'hidden',
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '800px',
  },
  heroTitle: {
    color: 'var(--color-surface)',
    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
    marginBottom: '1.5rem',
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: '1.2rem',
    marginBottom: '2.5rem',
    maxWidth: '600px',
  },
  heroActions: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  heroPattern: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '50%',
    background: 'radial-gradient(circle at 100% 50%, rgba(255,255,255,0.05) 0%, transparent 50%)',
    zIndex: 1,
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
  },
  cta: {
    backgroundColor: 'var(--color-success)',
    color: 'white',
    padding: '5rem 0',
    marginTop: '4rem',
  },
  ctaContent: {
    textAlign: 'center',
  }
};

export default Home;
