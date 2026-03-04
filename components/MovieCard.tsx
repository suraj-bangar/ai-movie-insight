"use client";

import Image from "next/image";
import type { MovieData } from "@/types";

interface MovieCardProps {
  movie: MovieData;
}

function RatingBadge({ source, value }: { source: string; value: string }) {
  const shortSource = source.replace("Rotten Tomatoes", "🍅 RT").replace("Internet Movie Database", "⭐ IMDb").replace("Metacritic", "🎯 MC");

  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm">
      <span className="text-gray-400 text-xs">{shortSource}</span>
      <span className="font-bold text-white">{value}</span>
    </div>
  );
}

function StarRating({ rating }: { rating: string }) {
  const score = parseFloat(rating);
  if (isNaN(score)) return null;
  const stars = Math.round(score / 2);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i <= stars ? "text-yellow-400" : "text-gray-700"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function MovieCard({ movie }: MovieCardProps) {
  const castList = movie.Actors
    ? movie.Actors.split(",").map((a) => a.trim()).filter(Boolean)
    : [];

  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <div className="w-full max-w-5xl mx-auto mt-10 space-y-5">
      {/* Main Movie Info Card */}
      <div className="glass-card p-6 animate-fade-in-up animation-delay-100">
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Poster */}
          <div className="poster-container shrink-0 mx-auto sm:mx-0">
            {hasPoster ? (
              <div className="relative w-44 h-64 rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src={movie.Poster}
                  alt={`${movie.Title} poster`}
                  fill
                  className="object-cover"
                  sizes="176px"
                  priority
                />
              </div>
            ) : (
              <div className="w-44 h-64 rounded-xl bg-[#1a1a2e] border border-[#1e1e30] flex flex-col items-center justify-center gap-2">
                <svg className="w-12 h-12 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
                <span className="text-gray-600 text-xs">No Poster</span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            {/* Title + Year */}
            <div className="flex flex-wrap items-start gap-3 mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                {movie.Title}
              </h1>
              <span className="px-2 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-sm font-medium shrink-0 mt-1">
                {movie.Year}
              </span>
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-400 mb-3">
              {movie.Runtime !== "N/A" && (
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {movie.Runtime}
                </span>
              )}
              {movie.Rated !== "N/A" && (
                <span className="px-1.5 py-0 border border-gray-600 rounded text-xs text-gray-400">
                  {movie.Rated}
                </span>
              )}
              {movie.Released !== "N/A" && (
                <span>{movie.Released}</span>
              )}
            </div>

            {/* Genre Tags */}
            {movie.Genre && movie.Genre !== "N/A" && (
              <div className="flex flex-wrap gap-2 mb-4">
                {movie.Genre.split(",").map((g) => (
                  <span
                    key={g}
                    className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-gray-300"
                  >
                    {g.trim()}
                  </span>
                ))}
              </div>
            )}

            {/* IMDb Rating + Stars */}
            {movie.imdbRating && movie.imdbRating !== "N/A" && (
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-black text-yellow-400">
                    {movie.imdbRating}
                  </span>
                  <div>
                    <StarRating rating={movie.imdbRating} />
                    <p className="text-xs text-gray-500 mt-0.5">
                      {movie.imdbVotes !== "N/A"
                        ? `${movie.imdbVotes} IMDb votes`
                        : "IMDb rating"}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* All Ratings */}
            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {movie.Ratings.map((r) => (
                  <RatingBadge key={r.Source} source={r.Source} value={r.Value} />
                ))}
              </div>
            )}

            {/* Director */}
            {movie.Director && movie.Director !== "N/A" && (
              <p className="text-sm text-gray-400 mb-1">
                <span className="text-gray-600">Director: </span>
                <span className="text-gray-300">{movie.Director}</span>
              </p>
            )}

            {/* Awards */}
            {movie.Awards && movie.Awards !== "N/A" && (
              <p className="text-sm text-yellow-500/80 flex items-center gap-1.5 mt-2">
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 2a2 2 0 00-2 2v14l3.5-2 3.5 2 3.5-2 3.5 2V4a2 2 0 00-2-2H5zm4.707 3.707a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L8.414 9H10a3 3 0 013 3v1a1 1 0 102 0v-1a5 5 0 00-5-5H8.414l1.293-1.293z" clipRule="evenodd" />
                </svg>
                {movie.Awards}
              </p>
            )}
          </div>
        </div>

        {/* Plot */}
        {movie.Plot && movie.Plot !== "N/A" && (
          <div className="mt-5 pt-5 border-t border-white/[0.06]">
            <h3 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-2">Plot</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{movie.Plot}</p>
          </div>
        )}
      </div>

      {/* Cast Card */}
      {castList.length > 0 && (
        <div className="glass-card p-6 animate-fade-in-up animation-delay-200">
          <h3 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-4">
            Cast
          </h3>
          <div className="flex flex-wrap gap-2">
            {castList.map((actor) => (
              <div
                key={actor}
                className="cast-pill flex items-center gap-2 px-3 py-1.5 rounded-full"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-600 to-blue-700 flex items-center justify-center text-xs font-bold text-white shrink-0">
                  {actor.charAt(0)}
                </div>
                <span className="text-sm text-gray-300">{actor}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
