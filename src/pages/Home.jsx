import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import MovieCard from "../components/MovieCard.jsx";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function getYear(year) {
  const match = String(year).match(/\d{4}/);
  return match ? Number(match[0]) : 0;
}

function Home() {
  const [searchParams] = useSearchParams();

  const searchTerm = searchParams.get("search") || "Marvel";

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastSearch, setLastSearch] = useState("Marvel");
  const [sortValue, setSortValue] = useState("default");

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      setError("");
      setMovies([]);

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&type=movie&page=1`
        );

        const data = await response.json();

        if (data.Response === "False") {
          setError(data.Error || "No movies found.");
          return;
        }

        setMovies(data.Search || []);
        setLastSearch(searchTerm);
      } catch (error) {
        console.error("Error fetching movies:", error);
        setError(
          "Something went wrong. Please check your internet connection and try again."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [searchTerm]);

  const sortedMovies = [...movies].sort((a, b) => {
    if (sortValue === "a-z") {
      return a.Title.localeCompare(b.Title);
    }

    if (sortValue === "z-a") {
      return b.Title.localeCompare(a.Title);
    }

    if (sortValue === "newest") {
      return getYear(b.Year) - getYear(a.Year);
    }

    if (sortValue === "oldest") {
      return getYear(a.Year) - getYear(b.Year);
    }

    return 0;
  });

  return (
    <main className="main">
      <div className="controls">
        <p id="resultsInfo">
          {loading
            ? "Loading movies..."
            : error
              ? error
              : `Showing: ${lastSearch}`}
        </p>

        <div className="sort__container">
          <label htmlFor="sortSelect">Sort by:</label>
          <select
            id="sortSelect"
            value={sortValue}
            onChange={(event) => setSortValue(event.target.value)}
          >
            <option value="default">Default</option>
            <option value="a-z">A-Z</option>
            <option value="z-a">Z-A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      <div className="movies-grid">
        {loading &&
          Array.from({ length: 10 }).map((_, index) => (
            <div className="movie-card--skeleton" key={index}>
              <div className="movie-card__img--skeleton"></div>
              <div className="movie-card__title--skeleton"></div>
              <div className="movie-card__year--skeleton"></div>
            </div>
          ))}

        {!loading &&
          !error &&
          sortedMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
      </div>
    </main>
  );
}

export default Home;