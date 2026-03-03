const BASE_URL = "http://localhost:5000/api/movie";

export const fetchMovie = async (imdbID) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ imdbID }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch movie");
  }

  return response.json();
};