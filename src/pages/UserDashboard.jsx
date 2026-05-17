import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Bell, Award, CheckCircle } from 'lucide-react';
import Card from '../components/Card';

const UserDashboard = () => {
  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <div style={styles.header}>
        <div>
          <h1>Welcome back, Student!</h1>
          <p>Your safety dashboard and training progress.</p>
        </div>
        <div style={styles.statusBadge}>
          <CheckCircle size={18} />
          Safety Status: Compliant
        </div>
      </div>

      <div style={styles.grid}>
        {/* Left Column - Main Tasks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="glass-card" style={styles.section}>
            <div style={styles.sectionHeader}>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem' }}>
                <Bell size={24} color="var(--color-secondary)" /> Pending Actions
              </h2>
            </div>
            
            <div style={styles.actionList}>
              <div style={styles.actionItem}>
                <div style={styles.actionText}>
                  <h4>Fire Drill Evacuation Review</h4>
                  <p>Due in 3 days</p>
                </div>
                <Link to="/training" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>Start</Link>
              </div>
              <div style={styles.actionItem}>
                <div style={styles.actionText}>
                  <h4>Update Emergency Contacts</h4>
                  <p>Last updated 6 months ago</p>
                </div>
                <button className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>Update</button>
              </div>
            </div>
          </div>

          <div className="glass-card" style={styles.section}>
            <div style={styles.sectionHeader}>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem' }}>
                <BookOpen size={24} color="var(--color-primary)" /> My Training
              </h2>
            </div>
            
            <div style={styles.progressContainer}>
              <div style={styles.progressHeader}>
                <span>Overall Completion</span>
                <span>80%</span>
              </div>
              <div style={styles.progressBarBg}>
                <div style={{ ...styles.progressBarFill, width: '80%' }}></div>
              </div>
            </div>

            <div style={styles.courseList}>
              <div style={styles.courseItem}>
                <CheckCircle size={20} color="var(--color-success)" />
                <span>Earthquake Preparedness 101</span>
              </div>
              <div style={styles.courseItem}>
                <CheckCircle size={20} color="var(--color-success)" />
                <span>Basic First Aid</span>
              </div>
              <div style={styles.courseItem}>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #ccc' }}></div>
                <span>Active Shooter Response Protocol</span>
              </div>
            </div>
          </div>
          
        </div>

        {/* Right Column - Stats & Quick Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <Card icon={<Award size={32} />} iconColor="var(--color-accent)" title="Safety Badges">
            <div style={styles.badgeGrid}>
              <div style={styles.badge}>🔥 Fire Safety</div>
              <div style={styles.badge}>🌍 Quake Ready</div>
              <div style={{ ...styles.badge, opacity: 0.5, borderStyle: 'dashed' }}>Locked</div>
            </div>
          </Card>

          <Card title="Quick Resources">
            <ul style={styles.resourceList}>
              <li><Link to="/guidelines">Campus Evacuation Map</Link></li>
              <li><Link to="/guidelines">Building Assembly Points</Link></li>
              <li><Link to="/contacts">Counseling Services</Link></li>
            </ul>
          </Card>
          
        </div>
      </div>
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '3rem',
    flexWrap: 'wrap',
    gap: '1rem'
  },
  statusBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'rgba(42, 157, 143, 0.1)',
    color: 'var(--color-success)',
    padding: '0.75rem 1.5rem',
    borderRadius: '20px',
    fontWeight: 600,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '2rem',
    '@media (maxWidth: 768px)': {
      gridTemplateColumns: '1fr',
    }
  },
  section: {
    padding: '2rem',
  },
  sectionHeader: {
    marginBottom: '1.5rem',
    borderBottom: '1px solid #eee',
    paddingBottom: '1rem',
  },
  actionList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  actionItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    backgroundColor: '#fafafa',
    borderRadius: 'var(--radius-md)',
    border: '1px solid #eee'
  },
  actionText: {
    h4: { marginBottom: '0.25rem' },
    p: { fontSize: '0.85rem', margin: 0 }
  },
  progressContainer: {
    marginBottom: '2rem',
  },
  progressHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.5rem',
    fontWeight: 500,
  },
  progressBarBg: {
    height: '10px',
    backgroundColor: '#eee',
    borderRadius: '5px',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: 'var(--color-primary)',
    borderRadius: '5px',
  },
  courseList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  courseItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    fontWeight: 500,
  },
  badgeGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  badge: {
    padding: '1rem',
    backgroundColor: 'rgba(244, 162, 97, 0.1)',
    color: 'var(--color-accent)',
    borderRadius: 'var(--radius-sm)',
    textAlign: 'center',
    fontWeight: 600,
    fontSize: '0.9rem',
    border: '1px solid rgba(244, 162, 97, 0.3)'
  },
  resourceList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    a: {
      color: 'var(--color-primary)',
      textDecoration: 'underline'
    }
  }
};

export default UserDashboard;
