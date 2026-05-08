import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Tickets from './pages/Tickets';
import Profile from './pages/Profile';
import Booking from './pages/Booking';
import MovieDetails from './pages/MovieDetails';
import Favorites from './pages/Favorites';
import SavedCards from './pages/SavedCards';
import Settings from './pages/Settings';
import Privacy from './pages/Privacy';
import HelpCenter from './pages/HelpCenter';
import './App.css';

function App() {
  // Apply saved theme on initial load
  useEffect(() => {
    const savedTheme = localStorage.getItem('cinema_theme') || 'dark';
    if (savedTheme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/tickets" element={<Tickets />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
      <Route path="/booking/:id" element={<Booking />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/saved-cards" element={<SavedCards />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/help" element={<HelpCenter />} />
    </Routes>
  );
}

export default App;
