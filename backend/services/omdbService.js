const axios = require("axios");

const getMovieDetails = async (imdbID) => {
  try {
    const response = await axios.get(
      `http://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${imdbID}`
    );

    if (response.data.Response === "False") {
      throw new Error("Movie not found");
    }

    return response.data;
  } catch (error) {
    throw error;
  }
};

module.exports = { getMovieDetails };