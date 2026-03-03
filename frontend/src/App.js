import React, { useState } from "react";
import MovieForm from "./components/MovieForm/MovieForm";
import MovieCard from "./components/MovieCard/MovieCard";
import Loader from "./components/Loader/Loader";
import { fetchMovie } from "./services/api";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (imdbID) => {
    try {
      setError("");
      setMovie(null);
      setLoading(true);

      const data = await fetchMovie(imdbID);
      setMovie(data);

    } catch (err) {
      setError("Movie not found or server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>AI Movie Insight Builder 🎬</h1>

      <MovieForm onSearch={handleSearch} />

      {loading && <Loader />}
      {error && <p className="error">{error}</p>}
      {movie && <MovieCard movie={movie} />}

      <Footer />
    </div>
  );
}

export default App;