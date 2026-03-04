const API_URL = "http://www.omdbapi.com/";

export async function fetchMovieFromOMDB(imdbId: string) {
  const apiKey = process.env.OMDB_API_KEY;

  if (!apiKey) {
    throw new Error("OMDB_API_KEY missing");
  }

  const res = await fetch(`${API_URL}?i=${imdbId}&apikey=${apiKey}`);

  const data = await res.json();

  if (!data || data.Response === "False") {
    throw new Error("Movie not found");
  }

  return data;
}

export function validateImdbId(id: string) {
  return /^tt\d{7,8}$/.test(id);
}