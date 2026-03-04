export interface Rating {
  Source: string;
  Value: string;
}

export interface MovieData {
  imdbID: string;
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Poster: string;
  Ratings: Rating[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  Type: string;
  BoxOffice?: string;
  Awards?: string;
}

export interface SentimentResult {
  summary: string;
  classification: "positive" | "mixed" | "negative";
  score: number; // 0-100
  highlights: string[];
  audienceQuote: string;
}

export interface MovieInsight {
  movie: MovieData;
  sentiment: SentimentResult;
}

export interface ApiError {
  error: string;
  details?: string;
}
