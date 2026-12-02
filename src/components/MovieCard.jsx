import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className="movie-card"
      style={{ textDecoration: "none", color: "inherit" }}
    >
      {movie.Poster && movie.Poster !== "N/A" ? (
        <img
          className="movie-card__img"
          src={movie.Poster}
          alt={`${movie.Title} poster`}
          loading="lazy"
        />
      ) : null}

      <div
        className="movie-card__poster-placeholder"
        style={{
          display: !movie.Poster || movie.Poster === "N/A" ? "flex" : "none",
        }}
      >
        Movie Poster - Not Available
      </div>

      <h2 className="movie-card__title">{movie.Title}</h2>
      <p className="movie-card__year">{movie.Year}</p>
    </Link>
  );
}

export default MovieCard;