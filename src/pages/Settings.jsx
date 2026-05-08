import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, Moon, Shield, CircleHelp, ChevronRight } from 'lucide-react';
import '../App.css';

const Settings = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  
  // Initialize from localStorage (default is dark)
  const [darkMode, setDarkMode] = useState(() => {
    return (localStorage.getItem('cinema_theme') || 'dark') === 'dark';
  });

  // Apply dark/light mode class to body when changed
  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light-mode');
      localStorage.setItem('cinema_theme', 'dark');
    } else {
      document.body.classList.add('light-mode');
      localStorage.setItem('cinema_theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="app-container">
      <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <button onClick={() => navigate(-1)} style={{ color: 'var(--text-primary)' }}><ChevronLeft /></button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)' }}>Ayarlar</h1>
      </div>

      <main className="main-content" style={{ padding: '20px', paddingBottom: '100px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Notifications Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'var(--surface-light)', borderRadius: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Bell color="var(--primary-color)" size={20} />
              <span style={{ color: 'var(--text-primary)' }}>Bildirimler</span>
            </div>
            <div 
              onClick={() => setNotifications(!notifications)}
              style={{ width: '48px', height: '28px', background: notifications ? 'var(--primary-color)' : '#555', borderRadius: '14px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}
            >
              <div style={{ width: '24px', height: '24px', background: 'white', borderRadius: '50%', position: 'absolute', right: notifications ? '2px' : '22px', top: '2px', transition: 'right 0.3s' }}></div>
            </div>
          </div>

          {/* Dark Mode Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'var(--surface-light)', borderRadius: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Moon color="var(--primary-color)" size={20} />
              <span style={{ color: 'var(--text-primary)' }}>Karanlık Mod</span>
            </div>
            <div 
              onClick={() => setDarkMode(!darkMode)}
              style={{ width: '48px', height: '28px', background: darkMode ? 'var(--primary-color)' : '#555', borderRadius: '14px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}
            >
              <div style={{ width: '24px', height: '24px', background: 'white', borderRadius: '50%', position: 'absolute', right: darkMode ? '2px' : '22px', top: '2px', transition: 'right 0.3s' }}></div>
            </div>
          </div>

          {/* Privacy Link */}
          <div 
            onClick={() => navigate('/privacy')}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'var(--surface-light)', borderRadius: '12px', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Shield color="var(--text-muted)" size={20} />
              <span style={{ color: 'var(--text-primary)' }}>Gizlilik ve Güvenlik</span>
            </div>
            <ChevronRight color="var(--text-muted)" size={20} />
          </div>

          {/* Help Link */}
          <div 
            onClick={() => navigate('/help')}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'var(--surface-light)', borderRadius: '12px', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <CircleHelp color="var(--text-muted)" size={20} />
              <span style={{ color: 'var(--text-primary)' }}>Yardım Merkezi</span>
            </div>
            <ChevronRight color="var(--text-muted)" size={20} />
          </div>

        </div>
      </main>
    </div>
  );
};

export default Settings;
