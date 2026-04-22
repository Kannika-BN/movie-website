// src/App.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SortControls from './components/SortControls';
import MovieCard from './components/MovieCard';
import MovieDetailsModal from './components/MovieDetailsModal';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';

import { fetchPopularMovies, searchMovies } from './utils/api';
import { useDebounce } from './hooks/useDebounce';

import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popularity.desc');
  const [selectedMovie, setSelectedMovie] = useState(null);

  const debouncedSearch = useDebounce(searchQuery, 500);

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        let results;
        if (debouncedSearch.trim()) {
          results = await searchMovies(debouncedSearch);
        } else {
          results = await fetchPopularMovies();
        }
        setMovies(results || []);
      } catch (err) {
        setError(err.message || 'Something went wrong fetching movies.');
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [debouncedSearch]);

  // Local Sorting (since TMDB search doesn't natively support all arbitrary sorting beautifully without discover endpoints)
  const sortedMovies = [...movies].sort((a, b) => {
    if (sortBy === 'popularity.desc') {
      return (b.popularity || 0) - (a.popularity || 0);
    }
    if (sortBy === 'primary_release_date.desc') {
      const dateA = new Date(a.release_date || '1970-01-01');
      const dateB = new Date(b.release_date || '1970-01-01');
      return dateB - dateA;
    }
    if (sortBy === 'vote_average.desc') {
      return (b.vote_average || 0) - (a.vote_average || 0);
    }
    if (sortBy === 'title.asc') {
      return (a.title || '').localeCompare(b.title || '');
    }
    return 0;
  });

  return (
    <>
      <div className="particle-bg"></div>
      
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      {!debouncedSearch && <Hero />}
      
      <main className="container" style={{ paddingBottom: '60px' }}>
        {sortedMovies.length > 0 && (
          <SortControls sortBy={sortBy} setSortBy={setSortBy} />
        )}

        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : sortedMovies.length === 0 ? (
          <div className="empty-state glass-panel">
            <h3>No movies found in this sector.</h3>
            <p>Try redefining your search coordinates.</p>
          </div>
        ) : (
          <div className="movie-grid">
            {sortedMovies.map(movie => (
              <MovieCard 
                key={movie.id} 
                movie={movie} 
                onSelect={setSelectedMovie} 
              />
            ))}
          </div>
        )}
      </main>

      {selectedMovie && (
        <MovieDetailsModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </>
  );
}

export default App;
