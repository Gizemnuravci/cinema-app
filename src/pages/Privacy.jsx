import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import '../App.css';

const Privacy = () => {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <button onClick={() => navigate(-1)} style={{ color: 'var(--text-primary)' }}><ChevronLeft /></button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: 'var(--text-primary)' }}>Gizlilik ve Güvenlik</h1>
      </div>

      <main className="main-content" style={{ padding: '20px', paddingBottom: '100px', color: 'var(--text-secondary)' }}>
        <div style={{ background: 'var(--surface-light)', padding: '20px', borderRadius: '12px', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', color: 'var(--text-primary)', marginBottom: '10px' }}>Veri Politikamız</h2>
          <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
            Uygulamamızdaki tüm verileriniz tamamen yerel tarayıcınızda (Local Storage) saklanmaktadır. Kredi kartı bilgileriniz ve favori filmleriniz hiçbir uzak sunucuya iletilmez.
          </p>
        </div>

        <div style={{ background: 'var(--surface-light)', padding: '20px', borderRadius: '12px' }}>
          <h2 style={{ fontSize: '18px', color: 'var(--text-primary)', marginBottom: '10px' }}>Güvenlik İpuçları</h2>
          <ul style={{ fontSize: '14px', lineHeight: '1.6', paddingLeft: '20px' }}>
            <li style={{ marginBottom: '8px' }}>Şifrenizi kimseyle paylaşmayın.</li>
            <li style={{ marginBottom: '8px' }}>Halka açık ağlarda işlem yapmaktan kaçının.</li>
            <li>Hesabınızdan her zaman güvenli çıkış yapın.</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default Privacy;
