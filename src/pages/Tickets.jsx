import React from 'react';
import BottomNav from '../components/BottomNav';
import '../App.css';

const Tickets = () => {
  return (
    <div className="app-container">
      <main className="main-content" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h1 className="section-title" style={{ fontSize: '24px' }}>Biletlerim</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '20px' }}>
          Satın alma biletleri burada mevcuttur.
        </p>
      </main>
      <BottomNav activeTab="tickets" />
    </div>
  );
};

export default Tickets;
