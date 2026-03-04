import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function analyzeMovieSentiment(movie: any) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
You are a movie critic AI.

Analyze the audience sentiment for this movie.

Title: ${movie.Title}
Plot: ${movie.Plot}
IMDb Rating: ${movie.imdbRating}

Return ONLY JSON in this format:

{
  "classification": "positive | mixed | negative",
  "score": number between 0 and 100,
  "summary": "short audience sentiment summary",
  "highlights": ["key point 1", "key point 2"],
  "audienceQuote": "short audience style quote"
}
`;

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    const cleaned = text.replace(/```json|```/g, "").trim();

    return JSON.parse(cleaned);
  } catch (error) {
    console.error("Gemini AI error:", error);

    return {
      classification: "mixed",
      score: 60,
      summary: "AI sentiment analysis currently limited.",
      highlights: ["Movie has balanced audience reactions."],
      audienceQuote: "A visually impressive movie with mixed reactions."
    };
  }
}