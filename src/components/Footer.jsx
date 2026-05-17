import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.grid}>
        <div>
          <h3 style={styles.title}>SafeCampus</h3>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
            Empowering schools and colleges with modern disaster preparedness and response solutions.
          </p>
        </div>
        
        <div>
          <h4 style={styles.subtitle}>Quick Links</h4>
          <ul style={styles.list}>
            <li><a href="/guidelines" style={styles.link}>Disaster Guidelines</a></li>
            <li><a href="/training" style={styles.link}>Training Modules</a></li>
            <li><a href="/report" style={styles.link}>Report a Hazard</a></li>
            <li><a href="/contacts" style={styles.link}>Emergency Contacts</a></li>
          </ul>
        </div>
        
        <div>
          <h4 style={styles.subtitle}>Contact Us</h4>
          <ul style={styles.list}>
            <li style={styles.contactItem}>
              <Phone size={16} /> 1-800-SAFE-CAMP
            </li>
            <li style={styles.contactItem}>
              <Mail size={16} /> safety@campus.edu
            </li>
            <li style={styles.contactItem}>
              <MapPin size={16} /> 123 University Blvd, Safety Building
            </li>
          </ul>
        </div>
      </div>
      <div style={styles.bottomBar}>
        <p>&copy; {new Date().getFullYear()} SafeCampus. All rights reserved.</p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-surface)',
    paddingTop: '4rem',
    marginTop: 'auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '3rem',
    marginBottom: '3rem',
  },
  title: {
    color: 'var(--color-surface)',
    marginBottom: '1rem',
  },
  subtitle: {
    color: 'var(--color-accent)',
    marginBottom: '1rem',
    fontSize: '1.2rem',
  },
  list: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  link: {
    color: 'rgba(255,255,255,0.8)',
    transition: 'color var(--transition-fast)',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'rgba(255,255,255,0.8)',
    fontSize: '0.9rem',
  },
  bottomBar: {
    backgroundColor: '#112238',
    padding: '1.5rem',
    textAlign: 'center',
    fontSize: '0.9rem',
    color: 'rgba(255,255,255,0.6)',
  }
};

export default Footer;
