"use client";

import { useState, FormEvent } from "react";

interface SearchBarProps {
  onSearch: (imdbId: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const validate = (id: string): boolean => {
    if (!id.trim()) {
      setError("Please enter an IMDb ID");
      return false;
    }
    if (!/^tt\d{7,8}$/.test(id.trim())) {
      setError('Format: "tt" followed by 7-8 digits (e.g. tt0133093)');
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate(value)) {
      onSearch(value.trim());
    }
  };

  const handleChange = (v: string) => {
    setValue(v);
    if (error) setError(""); // clear error on new input
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative flex flex-col gap-2">
        {/* Input + Button Row */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            {/* Search icon */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg
                className="w-5 h-5 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                />
              </svg>
            </div>
            <input
              type="text"
              value={value}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="Enter IMDb ID (e.g. tt0133093)"
              disabled={isLoading}
              className={`
                search-input w-full pl-12 pr-4 py-4
                bg-[#0f0f1a] border rounded-xl
                text-white placeholder-gray-600 text-base
                transition-all duration-300
                disabled:opacity-50 disabled:cursor-not-allowed
                ${error ? "border-red-500/60" : "border-[#1e1e30] hover:border-cyan-900/60"}
              `}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !value}
            className={`
              px-6 py-4 rounded-xl font-semibold text-sm
              transition-all duration-300 whitespace-nowrap
              disabled:opacity-50 disabled:cursor-not-allowed
              ${
                isLoading
                  ? "bg-gray-800 text-gray-500"
                  : "bg-cyan-500 hover:bg-cyan-400 text-black glow-cyan"
              }
            `}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Analyzing...
              </span>
            ) : (
              "Get Insights"
            )}
          </button>
        </div>

        {/* Error message */}
        {error && (
          <p className="text-red-400 text-sm flex items-center gap-1.5 pl-1">
            <svg
              className="w-4 h-4 shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </p>
        )}

        {/* Quick examples */}
        <div className="flex items-center gap-2 pl-1 mt-1">
          <span className="text-gray-600 text-xs">Try:</span>
          {[
            { id: "tt0133093", label: "The Matrix" },
            { id: "tt0068646", label: "The Godfather" },
            { id: "tt0468569", label: "Dark Knight" },
          ].map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => {
                setValue(ex.id);
                setError("");
              }}
              disabled={isLoading}
              className="text-xs text-cyan-600 hover:text-cyan-400 transition-colors disabled:opacity-40 underline underline-offset-2"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}
