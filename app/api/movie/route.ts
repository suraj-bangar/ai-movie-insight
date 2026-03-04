import { NextRequest, NextResponse } from "next/server";
import { fetchMovieFromOMDB, validateImdbId } from "@/lib/omdb";
import { analyzeMovieSentiment } from "@/lib/claude";
import type { MovieInsight, ApiError } from "@/types";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const imdbId = searchParams.get("id");

  // --- Input Validation ---
  if (!imdbId) {
    return NextResponse.json<ApiError>(
      { error: "IMDb ID is required", details: "Provide ?id=tt1234567" },
      { status: 400 }
    );
  }

  if (!validateImdbId(imdbId)) {
    return NextResponse.json<ApiError>(
      {
        error: "Invalid IMDb ID format",
        details: 'IMDb IDs start with "tt" followed by 7-8 digits (e.g. tt0133093)',
      },
      { status: 400 }
    );
  }

  try {
const movie = await fetchMovieFromOMDB(imdbId);

let sentiment;

try {
  sentiment = await analyzeMovieSentiment(movie);
} catch (aiError) {
  console.error("AI sentiment failed:", aiError);

  sentiment = {
    summary: "AI sentiment temporarily unavailable.",
    sentiment: "Mixed"
  };
}

const result: MovieInsight = { movie, sentiment };

return NextResponse.json(result, { status: 200 });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";

    // Handle known error cases with appropriate status codes
    if (message.includes("not found") || message.includes("Movie not found")) {
      return NextResponse.json<ApiError>(
        { error: "Movie not found", details: "Check the IMDb ID and try again" },
        { status: 404 }
      );
    }

    if (message.includes("API_KEY")) {
      return NextResponse.json<ApiError>(
        { error: "Server configuration error", details: "API keys not configured" },
        { status: 500 }
      );
    }

    console.error("[Movie API Error]", message);
    return NextResponse.json<ApiError>(
      { error: "Failed to fetch movie insights", details: message },
      { status: 500 }
    );
  }
}
