import { validateImdbId } from "@/lib/omdb";

// ─── IMDb ID Validation Tests ──────────────────────────────────────────────

describe("validateImdbId", () => {
  it("accepts valid 7-digit IMDb IDs", () => {
    expect(validateImdbId("tt0133093")).toBe(true); // The Matrix
    expect(validateImdbId("tt0068646")).toBe(true); // The Godfather
    expect(validateImdbId("tt0468569")).toBe(true); // The Dark Knight
  });

  it("accepts valid 8-digit IMDb IDs", () => {
    expect(validateImdbId("tt12345678")).toBe(true);
  });

  it("rejects IDs without 'tt' prefix", () => {
    expect(validateImdbId("0133093")).toBe(false);
    expect(validateImdbId("ab0133093")).toBe(false);
  });

  it("rejects IDs with too few digits", () => {
    expect(validateImdbId("tt01330")).toBe(false); // only 5 digits
    expect(validateImdbId("tt123456")).toBe(false); // only 6 digits
  });

  it("rejects IDs with too many digits", () => {
    expect(validateImdbId("tt123456789")).toBe(false); // 9 digits
  });

  it("rejects empty strings", () => {
    expect(validateImdbId("")).toBe(false);
  });

  it("rejects strings with spaces", () => {
    expect(validateImdbId("tt 0133093")).toBe(false);
  });

  it("rejects non-numeric characters after tt", () => {
    expect(validateImdbId("tt013309a")).toBe(false);
    expect(validateImdbId("ttabcdefg")).toBe(false);
  });

  it("trims whitespace before validating", () => {
    expect(validateImdbId("  tt0133093  ")).toBe(true);
  });
});

// ─── Sentiment Classification Logic Tests ──────────────────────────────────

describe("Sentiment classification", () => {
  // This mirrors the logic embedded in the Claude prompt:
  // IMDb 7+ = positive, 5-7 = mixed, below 5 = negative

  function classifyByRating(rating: number): string {
    if (rating >= 7) return "positive";
    if (rating >= 5) return "mixed";
    return "negative";
  }

  it("classifies high-rated movies as positive", () => {
    expect(classifyByRating(9.0)).toBe("positive");
    expect(classifyByRating(7.5)).toBe("positive");
    expect(classifyByRating(7.0)).toBe("positive");
  });

  it("classifies mid-rated movies as mixed", () => {
    expect(classifyByRating(6.5)).toBe("mixed");
    expect(classifyByRating(5.0)).toBe("mixed");
  });

  it("classifies low-rated movies as negative", () => {
    expect(classifyByRating(4.9)).toBe("negative");
    expect(classifyByRating(2.0)).toBe("negative");
  });
});
