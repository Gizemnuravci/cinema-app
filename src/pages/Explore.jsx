import React, { useState, useEffect } from 'react';
import BottomNav from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const Explore = () => {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=tr-TR&page=1`)
      .then(res => res.json())
      .then(data => {
        if (data.results) {
          const formattedMovies = data.results.map(m => ({
            id: m.id,
            title: m.title,
            rating: m.vote_average.toFixed(1),
            poster: m.poster_path ? `${IMAGE_BASE_URL}${m.poster_path}` : 'https://placehold.co/400x600/1a1a1a/00f0ff?text=Yok'
          }));
          setMovies(formattedMovies);
        }
      })
      .catch(err => console.error("Error fetching movies:", err));
  }, []);

  return (
    <div className="app-container">
      <main className="main-content" style={{ padding: '20px', paddingBottom: '100px' }}>
        <h1 className="section-title" style={{ fontSize: '28px', textAlign: 'center', marginBottom: '20px' }}>Keşfet</h1>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '30px' }}>
          Tüm popüler filmler ve trendler
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '16px' }}>
          {movies.map(movie => (
            <div 
              key={movie.id} 
              style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '8px' }}
              onClick={() => navigate(`/movie/${movie.id}`, { state: { movie } })}
            >
              <img 
                src={movie.poster} 
                alt={movie.title} 
                style={{ width: '100%', borderRadius: '12px', aspectRatio: '2/3', objectFit: 'cover' }} 
              />
              <span style={{ fontWeight: '600', fontSize: '14px', lineHeight: '1.3' }}>{movie.title}</span>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                <span style={{ color: '#FFD700' }}>★</span> {movie.rating}
              </span>
            </div>
          ))}
        </div>
      </main>
      <BottomNav activeTab="explore" />
    </div>
  );
};

export default Explore;
