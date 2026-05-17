import React, { useState } from 'react';
import { Upload, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ReportHazard = () => {
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="container animate-fade-in" style={styles.successContainer}>
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={styles.successCard}
        >
          <CheckCircle size={64} color="var(--color-success)" style={{ marginBottom: '1rem' }} />
          <h2>Report Submitted Successfully</h2>
          <p>Thank you for keeping our campus safe. Our facilities team has been notified and will investigate the issue immediately.</p>
          <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={() => setSubmitted(false)}>
            Submit Another Report
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem', maxWidth: '800px' }}>
      <div style={styles.header}>
        <h1>Report a Hazard</h1>
        <p>Notice something unsafe? Let us know immediately so we can fix it.</p>
      </div>

      <div className="glass-card" style={styles.formCard}>
        <div style={styles.warningBanner}>
          <AlertCircle size={20} />
          <span>If this is an immediate life-threatening emergency, please call 911 or Campus Security instead of using this form.</span>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div className="input-group">
            <label className="input-label">Hazard Type</label>
            <select className="input-field" required>
              <option value="">Select a category...</option>
              <option value="fire">Fire Hazard (Blocked exit, faulty alarm)</option>
              <option value="electrical">Electrical Issue (Exposed wires)</option>
              <option value="structural">Structural Damage</option>
              <option value="water">Water Leak / Flooding</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Location on Campus</label>
            <input type="text" className="input-field" placeholder="e.g. Science Building, 3rd Floor near Stairwell B" required />
          </div>

          <div className="input-group">
            <label className="input-label">Description</label>
            <textarea className="input-field textarea-field" placeholder="Describe the hazard in detail..." required></textarea>
          </div>

          <div className="input-group">
            <label className="input-label">Upload Photo (Optional)</label>
            <div style={styles.uploadArea}>
              <Upload size={24} color="var(--color-text-muted)" />
              <p>Click to browse or drag and drop an image here</p>
              <input type="file" style={{ display: 'none' }} id="file-upload" accept="image/*" />
            </div>
          </div>

          <button type="submit" className="btn btn-danger" style={{ width: '100%', marginTop: '1rem' }}>
            Submit Hazard Report
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  formCard: {
    padding: '2rem',
  },
  warningBanner: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    backgroundColor: '#FFF4E5',
    color: '#D32F2F',
    padding: '1rem',
    borderRadius: 'var(--radius-sm)',
    marginBottom: '2rem',
    fontWeight: 500,
    fontSize: '0.9rem',
    border: '1px solid #FFCC80'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  uploadArea: {
    border: '2px dashed #ccc',
    borderRadius: 'var(--radius-md)',
    padding: '2rem',
    textAlign: 'center',
    color: 'var(--color-text-muted)',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: '#fafafa',
    transition: 'all var(--transition-fast)'
  },
  successContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '60vh',
  },
  successCard: {
    backgroundColor: 'white',
    padding: '4rem 2rem',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-lg)',
    textAlign: 'center',
    maxWidth: '500px',
  }
};

export default ReportHazard;
