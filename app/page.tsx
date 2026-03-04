"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import MovieCard from "@/components/MovieCard";
import SentimentCard from "@/components/SentimentCard";
import LoadingState from "@/components/LoadingState";
import type { MovieInsight, ApiError } from "@/types";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<MovieInsight | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (imdbId: string) => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch(`/api/movie?id=${imdbId}`);
      const json = await res.json();

      if (!res.ok) {
        const errData = json as ApiError;
        setError(errData.details || errData.error || "Something went wrong");
        return;
      }

      setData(json as MovieInsight);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen hero-bg dot-pattern">
      <div className="max-w-5xl mx-auto px-4 pb-20">
        {/* Hero Header */}
        <div className="pt-16 pb-12 text-center">
          {/* Logo / Brand */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg glow-cyan">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm3 2h6v4H7V5zm8 8v2h1v-2h-1zm-2-2H7v4h6v-4zm2 0h1V9h-1v2zm1-4V5h-1v2h1zM5 5H4v2h1V5zM4 9H3v2h1V9zm0 4H3v2h1v-2z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <span className="text-xl font-bold text-white tracking-wide">
              Brew <span className="text-cyan-400">AI</span>
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
            AI Movie{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Insight Builder
            </span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-10">
            Enter any IMDb movie ID to get AI-powered audience sentiment
            analysis, ratings, cast info, and more.
          </p>

          {/* Search */}
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Loading State */}
        {isLoading && <LoadingState />}

        {/* Error State */}
        {error && !isLoading && (
          <div className="max-w-2xl mx-auto mt-6">
            <div className="glass-card p-5 border-red-500/30 flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/25 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-red-400 mb-1">
                  Something went wrong
                </p>
                <p className="text-gray-400 text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {data && !isLoading && (
          <>
            <MovieCard movie={data.movie} />
            <div className="max-w-5xl mx-auto mt-5">
              <SentimentCard sentiment={data.sentiment} />
            </div>
          </>
        )}

        {/* Empty State (before search) */}
        {!data && !isLoading && !error && (
          <div className="text-center mt-10 py-16">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
              <svg className="w-10 h-10 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-gray-600 text-sm">
              Enter an IMDb ID above to discover movie insights
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/[0.05] py-6 mt-10">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-600 text-xs">
            Powered by OMDB API & Claude AI by Anthropic
          </p>
          <p className="text-gray-700 text-xs">
            Built for Brew Full-Stack Internship Assignment
          </p>
        </div>
      </footer>
    </main>
  );
}
