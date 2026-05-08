import React, { useState, useEffect } from 'react';
import { Search, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const Navbar = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim().length > 2) {
      const timer = setTimeout(() => {
        fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&language=tr-TR`)
          .then(res => res.json())
          .then(data => {
            if (data.results) {
              const formattedResults = data.results.slice(0, 5).map(m => ({
                id: m.id,
                title: m.title,
                rating: m.vote_average ? m.vote_average.toFixed(1) : 'N/A',
                poster: m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : 'https://placehold.co/400x600/1a1a1a/00f0ff?text=Yok',
                description: m.overview
              }));
              setResults(formattedResults);
            }
          });
      }, 400); // 400ms bekleme süresi (debounce)
      return () => clearTimeout(timer);
    } else {
      setResults([]);
    }
  }, [query]);

  const handleMovieClick = (movie) => {
    setShowSearch(false);
    setQuery('');
    navigate(`/movie/${movie.id}`, { state: { movie } });
  };

  return (
    <nav className="navbar glass">
      <div className="navbar-brand">
        <span className="logo-neon">NEON</span>
      </div>
      <div className="navbar-actions">
        <div style={{ position: 'relative' }}>
          <button className="icon-btn" onClick={() => { setShowSearch(!showSearch); setShowNotifications(false); }}>
            <Search size={20} color="white" />
          </button>
          {showSearch && (
            <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '10px', background: 'var(--surface-color)', padding: '10px', borderRadius: '8px', border: '1px solid var(--primary-color)', width: '250px', zIndex: 1000, boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
              <input 
                type="text" 
                placeholder="Film Ara..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: 'none', outline: 'none', background: 'var(--surface-light)', color: 'var(--text-primary)' }} 
              />
              {results.length > 0 && (
                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '300px', overflowY: 'auto' }}>
                  {results.map(movie => (
                    <div 
                      key={movie.id} 
                      onClick={() => handleMovieClick(movie)}
                      style={{ display: 'flex', gap: '10px', padding: '8px', cursor: 'pointer', borderRadius: '4px', transition: 'background 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.background = 'var(--surface-light)'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <img src={movie.poster} alt={movie.title} style={{ width: '40px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
                      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <span style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--text-primary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{movie.title}</span>
                        <span style={{ fontSize: '11px', color: 'var(--primary-color)' }}>★ {movie.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        
        <div style={{ position: 'relative' }}>
          <button className="icon-btn" onClick={() => { setShowNotifications(!showNotifications); setShowSearch(false); }}>
            <Bell size={20} color="white" />
          </button>
          {showNotifications && (
            <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '10px', background: 'var(--surface-color)', padding: '15px', borderRadius: '8px', border: '1px solid var(--secondary-color)', width: '250px' }}>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Şu an yeni bildiriminiz yok.</p>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
