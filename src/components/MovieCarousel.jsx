import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MovieCarousel.css';

const MovieCarousel = ({ title, movies }) => {
  const navigate = useNavigate();

  return (
    <section className="carousel-section">
      <div className="carousel-header">
        <h2 className="carousel-title">{title}</h2>
        <button className="carousel-link" onClick={() => navigate('/explore')}>Tümünü Gör</button>
      </div>
      <div className="carousel-container no-scrollbar">
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            className="movie-card" 
            onClick={() => navigate(`/movie/${movie.id}`, { state: { movie } })} 
            style={{cursor: 'pointer'}}
          >
            <div className="movie-poster-wrapper">
              <img src={movie.poster} alt={movie.title} className="movie-poster" />
            </div>
            <div className="movie-info">
              <h3 className="movie-title">{movie.title}</h3>
              <p className="movie-meta">
                <span style={{ color: '#FFD700' }}>★</span> {movie.rating}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MovieCarousel;
