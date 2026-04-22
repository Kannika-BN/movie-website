// src/components/Navbar.jsx
import React from 'react';
import { Search } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ searchQuery, setSearchQuery }) {
  return (
    <nav className="navbar glass-panel">
      <div className="container nav-content">
        <h1 className="logo">Kannika<span>Movies</span></h1>
        
        <div className="search-container">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Search for movies..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>
    </nav>
  );
}
