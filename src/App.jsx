import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Guidelines from './pages/Guidelines';
import EmergencyContacts from './pages/EmergencyContacts';
import UserDashboard from './pages/UserDashboard';
import TrainingQuizzes from './pages/TrainingQuizzes';
import ReportHazard from './pages/ReportHazard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1, padding: '2rem 0' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/guidelines" element={<Guidelines />} />
            <Route path="/contacts" element={<EmergencyContacts />} />
            
            {/* User Portal */}
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/training" element={<TrainingQuizzes />} />
            <Route path="/report" element={<ReportHazard />} />
            
            {/* Admin Portal */}
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
