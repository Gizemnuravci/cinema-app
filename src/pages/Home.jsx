import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import MovieCarousel from '../components/MovieCarousel';
import BottomNav from '../components/BottomNav';
import '../App.css'; // Reusing the same styles

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const HERO_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState({ id: 'now_playing', name: 'Vizyondakiler' });
  const [genres, setGenres] = useState([]);
  const [movies, setMovies] = useState([]);
  const [heroMovie, setHeroMovie] = useState(null);

  // Fetch Genres
  useEffect(() => {
    fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=tr-TR`)
      .then(res => res.json())
      .then(data => {
        setGenres([{ id: 'now_playing', name: 'Vizyondakiler' }, ...data.genres]);
      })
      .catch(err => console.error("Error fetching genres:", err));
  }, []);

  // Fetch Movies based on category
  useEffect(() => {
    let url = `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=tr-TR`;
    
    if (activeCategory.id !== 'now_playing') {
      url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=tr-TR&with_genres=${activeCategory.id}`;
    }

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.results) {
          const formattedMovies = data.results.map(m => ({
            id: m.id,
            title: m.title,
            genre: '', // We could map genre ids, but keeping it simple for now
            duration: '', 
            rating: m.vote_average.toFixed(1),
            poster: m.poster_path ? `${IMAGE_BASE_URL}${m.poster_path}` : 'https://placehold.co/400x600/1a1a1a/00f0ff?text=Yok'
          }));
          setMovies(formattedMovies);
          
          // Set hero movie from the first result if it's the "Vizyondakiler" tab
          if (activeCategory.id === 'now_playing' && data.results.length > 0) {
            setHeroMovie({
              id: data.results[0].id,
              title: data.results[0].title,
              description: data.results[0].overview,
              image: data.results[0].backdrop_path ? `${HERO_IMAGE_BASE_URL}${data.results[0].backdrop_path}` : formattedMovies[0].poster
            });
          }
        }
      })
      .catch(err => console.error("Error fetching movies:", err));
  }, [activeCategory]);

  return (
    <div className="app-container">
      <Navbar />
      
      <main className="main-content">
        {heroMovie && <HeroSection movie={heroMovie} />}
        
        <section className="categories-section">
          <h2 className="section-title">Türler</h2>
          <div className="category-tabs no-scrollbar">
            {genres.map((cat) => (
              <button 
                key={cat.id} 
                className={`category-tab ${activeCategory.id === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </section>

        <MovieCarousel title={activeCategory.name} movies={movies} />
        
        {/* Padding for BottomNav */}
        <div style={{ height: '80px' }}></div>
      </main>

      <BottomNav activeTab="home" />
    </div>
  );
};

export default Home;
