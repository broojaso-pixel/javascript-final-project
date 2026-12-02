import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function MovieDetails() {
  const { imdbID } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMovieDetails() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`,
        );

        const data = await response.json();

        if (data.Response === "False") {
          setError(data.Error || "Movie not found.");
          return;
        }

        setMovie(data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchMovieDetails();
  }, [imdbID]);

  if (loading) {
    return <main className="main">Loading movie information...</main>;
  }

  if (error) {
    return <main className="main">{error}</main>;
  }

  if (!movie) {
    return <main className="main">Movie not found.</main>;
  }

  return (
    <main className="movie-details__container">
      <Link to="/" className="movie-details__back-link">
        ← Back to Movies
      </Link>

      <div className="movie-details__content">
        <div className="movie-details__poster--wrapper">
          {movie.Poster !== "N/A" ? (
            <img
              src={movie.Poster}
              alt={`${movie.Title} poster`}
              className="movie-details__poster"
            />
          ) : (
            <div className="movie-card__poster-placeholder">
              Movie Poster - Not Available
            </div>
          )}
        </div>

        <div className="movie-details__info">
          <h1 className="movie-details__title">{movie.Title}</h1>

          <p className="movie-details__year">{movie.Year}</p>
          <p className="movie-details__rating">Rated: {movie.Rated}</p>
          <p className="movie-details__released">Released: {movie.Released}</p>

          <p className="movie-details__detail">Runtime: {movie.Runtime}</p>
          <p className="movie-details__detail">Genre: {movie.Genre}</p>
          <p className="movie-details__detail">Director: {movie.Director}</p>
          <p className="movie-details__detail">Actors: {movie.Actors}</p>

          <div className="movie-details__text--wrapper">
            <h2>Plot</h2>
            <p>{movie.Plot}</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default MovieDetails;
