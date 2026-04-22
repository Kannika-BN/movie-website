// src/components/MovieDetailsModal.jsx
import React from 'react';
import { X, Star, Calendar } from 'lucide-react';
import './MovieDetailsModal.css';

export default function MovieDetailsModal({ movie, onClose }) {
  if (!movie) return null;

  const backdropUrl = movie.backdrop_path 
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : '';
  
  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Poster';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content glass-panel" 
        onClick={e => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>

        {backdropUrl && (
          <div 
            className="modal-backdrop" 
            style={{ backgroundImage: `url(${backdropUrl})` }}
          />
        )}

        <div className="modal-body">
          <div className="modal-poster">
            <img src={posterUrl} alt={movie.title} />
          </div>
          
          <div className="modal-info">
            <h2 className="modal-title">{movie.title}</h2>
            
            <div className="modal-meta">
              <span className="meta-item">
                <Star size={16} color="#ffb703" />
                {movie.vote_average ? movie.vote_average.toFixed(1) : 'NR'} / 10
              </span>
              <span className="meta-item">
                <Calendar size={16} />
                {movie.release_date || 'Unknown Date'}
              </span>
            </div>

            <h3 className="overview-heading">Overview</h3>
            <p className="modal-overview">{movie.overview || 'No overview available.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
