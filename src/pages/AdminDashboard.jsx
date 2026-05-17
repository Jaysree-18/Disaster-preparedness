import React from 'react';
import { Users, AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import Card from '../components/Card';

const AdminDashboard = () => {
  const reports = [
    { id: 1, type: 'Fire Hazard', location: 'Science Bldg, Fl 3', status: 'Pending', date: 'Today, 09:30 AM' },
    { id: 2, type: 'Water Leak', location: 'Library Basement', status: 'In Progress', date: 'Yesterday, 14:15 PM' },
    { id: 3, type: 'Electrical', location: 'Dormitory A, Rm 102', status: 'Resolved', date: 'May 14, 2026' }
  ];

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <div style={styles.header}>
        <h1>Administrator Dashboard</h1>
        <p>System overview, hazard reports, and campus readiness metrics.</p>
      </div>

      {/* KPI Cards */}
      <div style={styles.kpiGrid}>
        <Card>
          <div style={styles.kpiContent}>
            <div style={styles.kpiText}>
              <h3>Active Reports</h3>
              <p style={styles.kpiValue}>12</p>
            </div>
            <div style={{ ...styles.kpiIcon, backgroundColor: 'rgba(230,57,70,0.1)', color: 'var(--color-secondary)' }}>
              <AlertTriangle size={32} />
            </div>
          </div>
        </Card>

        <Card>
          <div style={styles.kpiContent}>
            <div style={styles.kpiText}>
              <h3>Quiz Completion</h3>
              <p style={styles.kpiValue}>84%</p>
            </div>
            <div style={{ ...styles.kpiIcon, backgroundColor: 'rgba(42,157,143,0.1)', color: 'var(--color-success)' }}>
              <CheckCircle size={32} />
            </div>
          </div>
        </Card>

        <Card>
          <div style={styles.kpiContent}>
            <div style={styles.kpiText}>
              <h3>Active Users</h3>
              <p style={styles.kpiValue}>1,248</p>
            </div>
            <div style={{ ...styles.kpiIcon, backgroundColor: 'rgba(29,53,87,0.1)', color: 'var(--color-primary)' }}>
              <Users size={32} />
            </div>
          </div>
        </Card>

        <Card>
          <div style={styles.kpiContent}>
            <div style={styles.kpiText}>
              <h3>System Status</h3>
              <p style={styles.kpiValue}>Online</p>
            </div>
            <div style={{ ...styles.kpiIcon, backgroundColor: 'rgba(244,162,97,0.1)', color: 'var(--color-accent)' }}>
              <Activity size={32} />
            </div>
          </div>
        </Card>
      </div>

      <div style={styles.grid}>
        {/* Recent Hazard Reports */}
        <div className="glass-card" style={styles.tableCard}>
          <div style={styles.cardHeader}>
            <h2>Recent Hazard Reports</h2>
            <button className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>View All</button>
          </div>
          
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Location</th>
                  <th>Date Logged</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.map(report => (
                  <tr key={report.id}>
                    <td>#{report.id}</td>
                    <td style={{ fontWeight: 500 }}>{report.type}</td>
                    <td>{report.location}</td>
                    <td>{report.date}</td>
                    <td>
                      <span style={{
                        ...styles.statusBadge,
                        backgroundColor: report.status === 'Resolved' ? 'rgba(42,157,143,0.1)' : 
                                         report.status === 'Pending' ? 'rgba(230,57,70,0.1)' : 'rgba(244,162,97,0.1)',
                        color: report.status === 'Resolved' ? 'var(--color-success)' : 
                               report.status === 'Pending' ? 'var(--color-secondary)' : 'var(--color-accent)',
                      }}>
                        {report.status}
                      </span>
                    </td>
                    <td>
                      <button style={styles.actionBtn}>Review</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Admin Actions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'flex-start' }}>
                <AlertTriangle size={18} /> Trigger Campus Alert
              </button>
              <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'flex-start' }}>
                <CheckCircle size={18} /> Schedule Evacuation Drill
              </button>
              <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'flex-start' }}>
                <Users size={18} /> Manage User Roles
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  header: {
    marginBottom: '3rem',
  },
  kpiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '2rem',
    marginBottom: '3rem',
  },
  kpiContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  kpiText: {
    h3: { fontSize: '1rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }
  },
  kpiValue: {
    fontSize: '2.5rem',
    fontWeight: 700,
    color: 'var(--color-text-main)',
    margin: 0,
  },
  kpiIcon: {
    width: '64px',
    height: '64px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '3fr 1fr',
    gap: '2rem',
    '@media (maxWidth: 992px)': {
      gridTemplateColumns: '1fr',
    }
  },
  tableCard: {
    padding: '2rem',
    overflow: 'hidden',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  tableWrapper: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
  },
  statusBadge: {
    padding: '0.4rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: 600,
  },
  actionBtn: {
    color: 'var(--color-primary)',
    fontWeight: 600,
    textDecoration: 'underline',
  }
};

// Add basic table styling via DOM to keep React code clean
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  th, td {
    padding: 1rem;
    border-bottom: 1px solid #eee;
  }
  th {
    color: var(--color-text-muted);
    font-weight: 500;
    font-size: 0.9rem;
  }
`;
document.head.appendChild(styleSheet);

export default AdminDashboard;
