import { useState } from "react";
import "./MovieApp.css";

function MovieApp() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "9dae07f7"; // Apni OMDb API key

  const searchMovies = async () => {
    if (!query.trim()) return;

    try {
      setLoading(true);
      setError("");
      setMovies([]);

      const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.Response === "False") {
        setError(data.Error || "No movies found");
        setLoading(false);
        return;
      }

      setMovies(data.Search || []);
      setLoading(false);
    } catch {
      setError("Something went wrong");
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") searchMovies();
  };
  

  return (
    <div className="movie-app">
      <h1 className="title">🎬 Movie Explorer</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={searchMovies}>Search</button>
      </div>

      {loading && <p className="info">Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="movies-grid">
  {movies.map((movie) => (
    <a
      key={movie.imdbID}
      href={`https://www.imdb.com/title/${movie.imdbID}`}
      target="_blank"
      rel="noopener noreferrer"
      className="movie-card"
    >
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year || "Unknown Year"}</p>
        <span className="tag">{movie.Type?.toUpperCase()}</span>
      </div>
    </a>
  ))}
</div>


      {!loading && !error && movies.length === 0 && (
        <p className="info tip">Try searching for “Inception”, “Avengers”, etc.</p>
      )}
    </div>
  );
}

export default MovieApp;
