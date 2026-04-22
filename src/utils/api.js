// src/utils/api.js

const API_BASE = 'https://api.themoviedb.org/3';
// Public API key for demonstration purposes
const API_KEY = '3fd2be6f0c70a2a598f084ddfb75487c'; 

export const fetchPopularMovies = async () => {
  const url = `${API_BASE}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch movies');
  const data = await res.json();
  return data.results;
};

export const searchMovies = async (query) => {
  if (!query) return [];
  const url = `${API_BASE}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=1&include_adult=false`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to search movies');
  const data = await res.json();
  return data.results;
};
