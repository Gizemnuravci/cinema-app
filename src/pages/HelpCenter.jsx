import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Mail, Phone } from 'lucide-react';
import '../App.css';

const HelpCenter = () => {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <button onClick={() => navigate(-1)} style={{ color: 'var(--text-primary)' }}><ChevronLeft /></button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)' }}>Yardım Merkezi</h1>
      </div>

      <main className="main-content" style={{ padding: '20px', paddingBottom: '100px', color: 'var(--text-secondary)' }}>
        <div style={{ background: 'var(--surface-light)', padding: '20px', borderRadius: '12px', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', color: 'var(--text-primary)', marginBottom: '10px' }}>Sıkça Sorulan Sorular</h2>
          
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '15px', color: 'var(--primary-color)', marginBottom: '4px' }}>Bilet iptali yapabilir miyim?</h3>
            <p style={{ fontSize: '13px' }}>Seans saatinden 1 saat öncesine kadar bilet iptali gerçekleştirebilirsiniz.</p>
          </div>

          <div>
            <h3 style={{ fontSize: '15px', color: 'var(--primary-color)', marginBottom: '4px' }}>Biletlerimi nerede görebilirim?</h3>
            <p style={{ fontSize: '13px' }}>Alt menüdeki 'Biletlerim' sekmesinden geçmiş ve gelecek biletlerinizi görüntüleyebilirsiniz.</p>
          </div>
        </div>

        <div style={{ background: 'var(--surface-light)', padding: '20px', borderRadius: '12px' }}>
          <h2 style={{ fontSize: '18px', color: 'var(--text-primary)', marginBottom: '16px' }}>Bize Ulaşın</h2>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <Mail color="var(--primary-color)" size={20} />
            <span style={{ fontSize: '14px' }}>destek@cinemapp.com</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Phone color="var(--primary-color)" size={20} />
            <span style={{ fontSize: '14px' }}>0850 123 45 67</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HelpCenter;
