import React from "react";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  return (
    <div className="card">
      <img src={movie.poster} alt={movie.title} />
      <h2>{movie.title} ({movie.year})</h2>
      <p><strong>Rating:</strong> {movie.rating}</p>
      <p><strong>Cast:</strong> {movie.cast}</p>
      <p>{movie.plot}</p>

      <div className="summary">
        <h3>AI Summary</h3>
        <p>{movie.aiSummary}</p>
        <span className={`sentiment ${movie.sentiment}`}>
          {movie.sentiment}
        </span>
      </div>
    </div>
  );
};

export default MovieCard;