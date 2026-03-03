

const BASE_URL = process.env.REACT_APP_BASE_URL || "http://localhost:5000";

export const fetchMovie = async (imdbID) => {
  try {
    const response = await fetch(`${BASE_URL}/api/movie`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ imdbID }),
    });

    if (!response.ok) {
       
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to fetch movie");
    }

    return await response.json();
  } catch (error) {
    console.error("API Error:", error.message);
    throw error; 
  }
};