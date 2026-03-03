const { getMovieDetails } = require("../services/omdbService");
const { analyzeSentiment } = require("../utils/sentimentHelper");

const fetchMovie = async (req, res) => {
  try {
    const { imdbID } = req.body;

    if (!imdbID) {
      return res.status(400).json({ error: "IMDb ID is required" });
    }

    const movie = await getMovieDetails(imdbID);

     
    const reviews = [
      "Amazing movie with brilliant acting.",
      "The action scenes were awesome and fantastic.",
      "A masterpiece of sci-fi cinema.",
      "Some parts were slow but overall great experience."
    ];

    const sentiment = analyzeSentiment(reviews);

    const summary = `
Most viewers describe the movie as engaging and visually impressive.
Many appreciated the performances and storyline.
However, a few felt certain scenes were slightly slow.
Overall audience sentiment is ${sentiment.overall}.
`;

    res.json({
      title: movie.Title,
      year: movie.Year,
      rating: movie.imdbRating,
      plot: movie.Plot,
      poster: movie.Poster,
      cast: movie.Actors,
      aiSummary: summary,
      sentiment: sentiment.overall
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { fetchMovie };