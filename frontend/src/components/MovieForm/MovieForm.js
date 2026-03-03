import React, { useState } from "react";
import "./MovieForm.css";

const MovieForm = ({ onSearch }) => {
  const [imdbID, setImdbID] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!imdbID.trim()) {
      alert("Please enter IMDb ID");
      return;
    }

    onSearch(imdbID);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter IMDb ID (e.g. tt0133093)"
        value={imdbID}
        onChange={(e) => setImdbID(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
};

export default MovieForm;