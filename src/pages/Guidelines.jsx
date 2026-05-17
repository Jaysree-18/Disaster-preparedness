import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Waves, Wind, Search } from 'lucide-react';
import Card from '../components/Card';

// Earthquakes, Fires, Floods, Cyclones
const guidelinesData = [
  {
    id: 1,
    title: 'Earthquake Safety',
    icon: <Wind size={32} />, // Using Wind as a proxy for earthquake shaking
    color: '#8D6E63',
    shortDesc: 'Drop, Cover, and Hold On.',
    content: [
      'If indoors, stay there. Drop to the floor, take cover under a sturdy desk or table.',
      'Stay away from glass, windows, outside doors and walls.',
      'If outdoors, move away from buildings, streetlights, and utility wires.',
      'Wait for the shaking to stop before evacuating using designated routes.'
    ]
  },
  {
    id: 2,
    title: 'Fire Emergency',
    icon: <Flame size={32} />,
    color: 'var(--color-secondary)',
    shortDesc: 'RACE: Rescue, Alarm, Contain, Extinguish/Evacuate.',
    content: [
      'Activate the nearest fire alarm pull station.',
      'Evacuate the building immediately using the stairs. DO NOT use elevators.',
      'Feel doors before opening. If hot, do not open. Find an alternate route.',
      'If caught in smoke, drop to hands and knees and crawl to exit.'
    ]
  },
  {
    id: 3,
    title: 'Flood Warnings',
    icon: <Waves size={32} />,
    color: 'var(--color-primary-light)',
    shortDesc: 'Move to higher ground immediately.',
    content: [
      'Do not walk, swim, or drive through floodwaters. Turn Around, Don\'t Drown!',
      'Stay off bridges over fast-moving water.',
      'Move to higher floors if trapped in a building.',
      'Listen to the designated emergency alert system for updates.'
    ]
  }
];

const Guidelines = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeGuide, setActiveGuide] = useState(null);

  const filteredGuides = guidelinesData.filter(g => 
    g.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <div style={styles.header}>
        <h1>Disaster Guidelines</h1>
        <p>Comprehensive procedures for various emergency scenarios.</p>
        
        <div style={styles.searchBar}>
          <Search size={20} color="var(--color-text-muted)" />
          <input 
            type="text" 
            placeholder="Search guidelines (e.g. Fire, Earthquake)..." 
            style={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div style={styles.grid}>
        {filteredGuides.map(guide => (
          <Card 
            key={guide.id}
            title={guide.title}
            icon={guide.icon}
            iconColor={guide.color}
            onClick={() => setActiveGuide(activeGuide === guide.id ? null : guide.id)}
            className="guide-card"
          >
            <p style={{ marginBottom: '1rem', fontWeight: 500 }}>{guide.shortDesc}</p>
            
            <motion.div
              initial={false}
              animate={{ height: activeGuide === guide.id ? 'auto' : 0, opacity: activeGuide === guide.id ? 1 : 0 }}
              style={{ overflow: 'hidden' }}
            >
              <ul style={styles.guideList}>
                {guide.content.map((item, index) => (
                  <li key={index} style={styles.guideItem}>{item}</li>
                ))}
              </ul>
            </motion.div>
            
            <button style={styles.toggleBtn}>
              {activeGuide === guide.id ? 'Show Less' : 'Read Full Guide'}
            </button>
          </Card>
        ))}
      </div>
      
      {filteredGuides.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
          <p>No guidelines found matching your search.</p>
        </div>
      )}
    </div>
  );
};

const styles = {
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
    maxWidth: '600px',
    margin: '0 auto 3rem auto',
  },
  searchBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'white',
    padding: '0.75rem 1.5rem',
    borderRadius: 'var(--radius-xl)',
    boxShadow: 'var(--shadow-sm)',
    marginTop: '1.5rem',
    border: '1px solid #eee'
  },
  searchInput: {
    border: 'none',
    outline: 'none',
    width: '100%',
    fontSize: '1rem',
    fontFamily: 'inherit',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '2rem',
  },
  guideList: {
    paddingLeft: '1.2rem',
    marginTop: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  guideItem: {
    fontSize: '0.9rem',
    color: 'var(--color-text-main)',
  },
  toggleBtn: {
    marginTop: '1.5rem',
    color: 'var(--color-primary)',
    fontWeight: 600,
    fontSize: '0.9rem',
  }
};

export default Guidelines;
