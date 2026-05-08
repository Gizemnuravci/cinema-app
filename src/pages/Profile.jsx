import React from 'react';
import BottomNav from '../components/BottomNav';
import { User, Settings, CreditCard, Heart, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const Profile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("Başarıyla çıkış yapıldı.");
    navigate('/');
  };

  return (
    <div className="app-container">
      <main className="main-content" style={{ padding: '40px 20px', paddingBottom: '100px' }}>
        <h1 className="section-title" style={{ fontSize: '28px', marginBottom: '30px' }}>Profilim</h1>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px', backgroundColor: 'var(--surface-light)', padding: '20px', borderRadius: 'var(--border-radius-lg)' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <User size={40} color="var(--bg-color)" />
          </div>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold' }}>Sinema Tutkunu</h2>
            <p style={{ color: 'var(--text-muted)' }}>misafir@cinemapp.com</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div 
            className="profile-item" 
            style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: 'var(--surface-color)', borderRadius: 'var(--border-radius-md)', border: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}
            onClick={() => navigate('/saved-cards')}
          >
            <CreditCard color="var(--primary-color)" />
            <span style={{ flex: 1 }}>Kayıtlı Kartlarım</span>
          </div>
          <div 
            className="profile-item" 
            style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: 'var(--surface-color)', borderRadius: 'var(--border-radius-md)', border: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}
            onClick={() => navigate('/favorites')}
          >
            <Heart color="var(--secondary-color)" />
            <span style={{ flex: 1 }}>Favori Filmlerim</span>
          </div>
          <div 
            className="profile-item" 
            style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: 'var(--surface-color)', borderRadius: 'var(--border-radius-md)', border: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}
            onClick={() => navigate('/settings')}
          >
            <Settings color="var(--text-muted)" />
            <span style={{ flex: 1 }}>Ayarlar</span>
          </div>
          <div 
            className="profile-item" 
            style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: 'rgba(255, 0, 122, 0.1)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--secondary-color)', marginTop: '20px', cursor: 'pointer' }}
            onClick={handleLogout}
          >
            <LogOut color="var(--secondary-color)" />
            <span style={{ flex: 1, color: 'var(--secondary-color)', fontWeight: 'bold' }}>Çıkış Yap</span>
          </div>
        </div>
      </main>
      <BottomNav activeTab="profile" />
    </div>
  );
};

export default Profile;
