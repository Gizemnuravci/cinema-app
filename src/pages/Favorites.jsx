import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Trash2 } from 'lucide-react';
import '../App.css';

const Favorites = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('cinema_favorites') || '[]');
    setFavorites(favs);
  }, []);

  const removeFavorite = (id) => {
    const newFavs = favorites.filter(f => f.id !== id);
    setFavorites(newFavs);
    localStorage.setItem('cinema_favorites', JSON.stringify(newFavs));
  };

  return (
    <div className="app-container">
      <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <button onClick={() => navigate(-1)} style={{ color: 'white' }}><ChevronLeft /></button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Favori Filmlerim</h1>
      </div>

      <main className="main-content" style={{ padding: '20px', paddingBottom: '100px' }}>
        {favorites.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: '100px', color: 'var(--text-muted)' }}>
            <p>Henüz favori filminiz bulunmamaktadır.</p>
            <button className="btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/explore')}>Film Keşfet</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {favorites.map(movie => (
              <div key={movie.id} style={{ display: 'flex', gap: '16px', background: 'var(--surface-light)', padding: '12px', borderRadius: 'var(--border-radius-md)' }}>
                <img src={movie.poster || movie.image} alt={movie.title} style={{ width: '80px', height: '120px', objectFit: 'cover', borderRadius: '8px' }} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 'bold' }}>{movie.title}</h3>
                  <p style={{ color: 'var(--primary-color)', fontSize: '14px', marginTop: '4px' }}>★ {movie.rating}</p>
                </div>
                <button onClick={() => removeFavorite(movie.id)} style={{ alignSelf: 'center', padding: '12px', color: 'var(--secondary-color)' }}>
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorites;
