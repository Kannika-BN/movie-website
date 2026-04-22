// src/components/SortControls.jsx
import React from 'react';
import './SortControls.css';

export default function SortControls({ sortBy, setSortBy }) {
  return (
    <div className="sort-controls container">
      <div className="glass-panel sort-panel">
        <label htmlFor="sort">Sort By: </label>
        <select 
          id="sort" 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="popularity.desc">Popularity (High &rarr; Low)</option>
          <option value="primary_release_date.desc">Year (Newest &rarr; Oldest)</option>
          <option value="vote_average.desc">Rating (High &rarr; Low)</option>
          <option value="title.asc">Alphabetical (A &rarr; Z)</option>
        </select>
      </div>
    </div>
  );
}
