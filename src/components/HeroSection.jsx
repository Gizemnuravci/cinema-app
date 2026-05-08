import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Info } from 'lucide-react';
import './HeroSection.css';

const HeroSection = ({ movie }) => {
  const navigate = useNavigate();

  if (!movie) return null;

  const handlePlayClick = () => {
    navigate(`/movie/${movie.id}`, { state: { movie } });
  };

  const handleInfoClick = () => {
    navigate(`/movie/${movie.id}`, { state: { movie } });
  };

  return (
    <div className="hero-container">
      <div className="hero-image-overlay"></div>
      <img 
        src={movie.image} 
        alt={movie.title} 
        className="hero-image"
      />
      <div className="hero-content">
        <span className="hero-badge">YENİ ÇIKIŞ</span>
        <h1 className="hero-title">{movie.title}</h1>
        <p className="hero-description">{movie.description}</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={handlePlayClick}>
            <Play fill="currentColor" size={18} />
            <span>Şimdi İzle</span>
          </button>
          <button className="btn-secondary glass" onClick={handleInfoClick}>
            <Info size={18} />
            <span>Detaylar</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
