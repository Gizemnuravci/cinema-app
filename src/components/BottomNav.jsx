import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Compass, Ticket, User } from 'lucide-react';
import './BottomNav.css';

const BottomNav = ({ activeTab }) => {
  const navigate = useNavigate();

  return (
    <div className="bottom-nav glass">
      <button className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => navigate('/')}>
        <Home size={24} />
        <span>Ana Sayfa</span>
      </button>
      <button className={`nav-item ${activeTab === 'explore' ? 'active' : ''}`} onClick={() => navigate('/explore')}>
        <Compass size={24} />
        <span>Keşfet</span>
      </button>
      <button className={`nav-item ${activeTab === 'tickets' ? 'active' : ''}`} onClick={() => navigate('/tickets')}>
        <Ticket size={24} />
        <span>Biletlerim</span>
      </button>
      <button className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => navigate('/profile')}>
        <User size={24} />
        <span>Profil</span>
      </button>
    </div>
  );
};

export default BottomNav;
