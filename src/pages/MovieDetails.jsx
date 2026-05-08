import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, Clock, Calendar, Heart } from 'lucide-react';
import './MovieDetails.css';

const MovieDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const movie = location.state?.movie;
  
  // Initialize favorite from localStorage
  const [isFavorite, setIsFavorite] = useState(() => {
    if (!movie) return false;
    const favs = JSON.parse(localStorage.getItem('cinema_favorites') || '[]');
    return favs.some(f => f.id === movie.id);
  });

  const toggleFavorite = () => {
    if (!movie) return;
    const favs = JSON.parse(localStorage.getItem('cinema_favorites') || '[]');
    if (isFavorite) {
      const newFavs = favs.filter(f => f.id !== movie.id);
      localStorage.setItem('cinema_favorites', JSON.stringify(newFavs));
    } else {
      favs.push(movie);
      localStorage.setItem('cinema_favorites', JSON.stringify(favs));
    }
    setIsFavorite(!isFavorite);
  };

  if (!movie) {
    return (
      <div className="app-container" style={{ padding: '40px', textAlign: 'center' }}>
        <p>Film bulunamadı.</p>
        <button className="btn-primary" onClick={() => navigate(-1)}>Geri Dön</button>
      </div>
    );
  }

  const handleBooking = () => {
    navigate(`/booking/${movie.id}`, { state: { movie } });
  };

  // Determine if it's a hero movie (has image instead of poster) or a carousel movie
  const backdropUrl = movie.image || movie.poster;

  return (
    <div className="movie-details-container">
      {/* Backdrop */}
      <div className="md-backdrop">
        <button className="icon-btn back-btn" onClick={() => navigate(-1)}>
          <ChevronLeft color="white" />
        </button>
        <div className="md-backdrop-overlay"></div>
        <img src={backdropUrl} alt={movie.title} className="md-backdrop-img" />
      </div>

      {/* Content */}
      <div className="md-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
          <h1 className="md-title">{movie.title}</h1>
          <button 
            onClick={toggleFavorite}
            style={{ 
              background: 'rgba(255, 255, 255, 0.05)', 
              borderRadius: '50%', 
              width: '48px', 
              height: '48px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              cursor: 'pointer',
              border: '1px solid rgba(255,255,255,0.1)',
              flexShrink: 0
            }}
          >
            <Heart 
              color={isFavorite ? "var(--secondary-color)" : "white"} 
              fill={isFavorite ? "var(--secondary-color)" : "none"} 
              size={24} 
              style={{ transition: 'all 0.3s ease' }}
            />
          </button>
        </div>
        
        <div className="md-meta">
          <span className="md-meta-item">
            <Star size={16} color="var(--primary-color)" /> {movie.rating || '8.5'}
          </span>
          <span className="md-meta-item">
            <Clock size={16} /> 120 dk
          </span>
          <span className="md-meta-item">
            <Calendar size={16} /> 2024
          </span>
        </div>

        <button className="btn-primary btn-booking" onClick={handleBooking}>
          🎫 Bilet Al
        </button>

        <div className="md-section">
          <h2 className="md-section-title">Hakkında</h2>
          <p className="md-overview">
            {movie.description || 
              "Bu film hakkında detaylı bilgi bulunmamaktadır. Ancak harika bir sinema deneyimi yaşayacağınızdan emin olabilirsiniz. Yıldızların ötesine uzanan bu hikayede yerinizi hemen alın."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
