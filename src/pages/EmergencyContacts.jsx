import React from 'react';
import { Phone, Ambulance, Shield, Activity } from 'lucide-react';
import Card from '../components/Card';

const contacts = [
  {
    category: 'Campus Security',
    icon: <Shield size={24} />,
    color: 'var(--color-primary)',
    numbers: [
      { name: 'Main Gate (24/7)', phone: '1-800-555-0101' },
      { name: 'Security Office', phone: '1-800-555-0102' }
    ]
  },
  {
    category: 'Medical Emergency',
    icon: <Ambulance size={24} />,
    color: 'var(--color-secondary)',
    numbers: [
      { name: 'Campus Health Center', phone: '1-800-555-0201' },
      { name: 'City Ambulance', phone: '911' }
    ]
  },
  {
    category: 'Facilities & Maintenance',
    icon: <Activity size={24} />,
    color: 'var(--color-accent)',
    numbers: [
      { name: 'Hazard Reporting Hotline', phone: '1-800-555-0301' },
      { name: 'Maintenance Dept.', phone: '1-800-555-0302' }
    ]
  }
];

const EmergencyContacts = () => {
  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <div style={styles.header}>
        <h1>Emergency Contacts</h1>
        <p>Immediate access to critical numbers across the campus and city.</p>
      </div>

      <div style={styles.grid}>
        {contacts.map((contact, idx) => (
          <Card 
            key={idx}
            title={contact.category}
            icon={contact.icon}
            iconColor={contact.color}
          >
            <div style={styles.numberList}>
              {contact.numbers.map((num, nIdx) => (
                <div key={nIdx} style={styles.numberItem}>
                  <span style={styles.name}>{num.name}</span>
                  <a href={`tel:${num.phone}`} style={styles.phoneLink}>
                    <Phone size={14} />
                    {num.phone}
                  </a>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
      
      {/* City Services Banner */}
      <div style={styles.banner}>
        <h3>National Emergency Number</h3>
        <p>For life-threatening emergencies, immediately dial the national emergency line.</p>
        <div style={styles.bigNumber}>911</div>
      </div>
    </div>
  );
};

const styles = {
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  numberList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  numberItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem',
    backgroundColor: 'rgba(0,0,0,0.02)',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid #eee'
  },
  name: {
    fontWeight: 500,
    color: 'var(--color-text-main)',
  },
  phoneLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--color-primary)',
    fontWeight: 600,
    backgroundColor: 'rgba(29, 53, 87, 0.1)',
    padding: '0.4rem 0.8rem',
    borderRadius: '20px',
    transition: 'all var(--transition-fast)'
  },
  banner: {
    marginTop: '4rem',
    padding: '3rem',
    backgroundColor: 'var(--color-secondary)',
    color: 'white',
    borderRadius: 'var(--radius-lg)',
    textAlign: 'center',
    boxShadow: 'var(--shadow-lg)'
  },
  bigNumber: {
    fontSize: '4rem',
    fontWeight: 800,
    letterSpacing: '5px',
    marginTop: '1rem',
    textShadow: '0 4px 10px rgba(0,0,0,0.2)'
  }
};

export default EmergencyContacts;
