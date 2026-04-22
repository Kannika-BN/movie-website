// src/components/MovieCard.jsx
import React from 'react';
import { Star } from 'lucide-react';
import './MovieCard.css';

export default function MovieCard({ movie, onSelect }) {
  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Poster';

  const year = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  // Apply a random float delay for organic movement
  const floatDelay = Math.floor(Math.random() * 3) + 1;

  return (
    <div 
      className={`movie-card glass-panel floating floating-delay-${floatDelay}`}
      onClick={() => onSelect(movie)}
    >
      <div className="card-image-wrapper">
        <img src={imageUrl} alt={movie.title} loading="lazy" />
        <div className="rating-badge">
          <Star size={14} fill="currentColor" className="star-icon" />
          <span>{rating}</span>
        </div>
      </div>
      
      <div className="card-content">
        <h3 className="movie-title">{movie.title}</h3>
        <span className="movie-year">{year}</span>
        <p className="movie-overview">
          {movie.overview || "No overview available."}
        </p>
      </div>
    </div>
  );
}
