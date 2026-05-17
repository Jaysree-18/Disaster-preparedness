import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ title, children, icon, iconColor, onClick, className = '' }) => {
  return (
    <motion.div 
      whileHover={{ y: -5, boxShadow: 'var(--shadow-lg)' }}
      transition={{ duration: 0.2 }}
      className={`glass-card ${className}`}
      style={styles.card}
      onClick={onClick}
    >
      {icon && (
        <div style={{ ...styles.iconWrapper, backgroundColor: `${iconColor}15`, color: iconColor }}>
          {icon}
        </div>
      )}
      {title && <h3 style={styles.title}>{title}</h3>}
      <div style={styles.content}>
        {children}
      </div>
    </motion.div>
  );
};

const styles = {
  card: {
    padding: '1.5rem',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  iconWrapper: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '1.25rem',
    marginBottom: '0.75rem',
  },
  content: {
    flex: 1,
    color: 'var(--color-text-muted)',
    fontSize: '0.95rem',
  }
};

export default Card;
