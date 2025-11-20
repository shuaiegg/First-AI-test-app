'use server'

import { GoogleGenAI, Tool } from "@google/genai";
import { SearchResult, GroundingChunk } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchSongStats = async (query: string): Promise<SearchResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const modelId = "gemini-2.5-flash";
  
  const prompt = `
    Perform a deep search for the song "${query}" on Spotify.
    
    I need you to find the following specific details from public databases (like Spotify Charts, Kworb, Tunebat, Chartmetric):
    1. Total Streams (Approximate count)
    2. Release Date
    3. Popularity Score (Estimate 0-100 based on charts)
    4. Highest Chart Position (Billboard or Spotify Global)
    5. Genre
    6. Audio Features (Danceability, Energy, Valence, Acousticness, Instrumentalness, Liveness) - These are usually values between 0.0 and 1.0 found on sites like Tunebat or Chosic.
    
    First, write a concise, engaging summary of the song's performance, cultural impact, and "vibe". Mention its chart history and any records broken.
    
    CRITICAL: After your text summary, you MUST provide a JSON code block containing the structured data. The JSON must strictly follow this schema:
    
    \`\`\`json
    {
      "stats": {
        "trackName": "Exact Track Name",
        "artistName": "Artist Name",
        "albumName": "Album Name",
        "releaseDate": "YYYY-MM-DD",
        "totalStreams": "e.g. 1.4 Billion",
        "popularityScore": 85,
        "chartPeak": "#1 Global",
        "genre": "Pop"
      },
      "features": {
        "danceability": 0.8,
        "energy": 0.7,
        "valence": 0.6,
        "acousticness": 0.1,
        "instrumentalness": 0.0,
        "liveness": 0.1
      }
    }
    \`\`\`
    
    If you cannot find exact audio features, estimate them based on the song's style (e.g., a sad ballad has low valence and energy, a club hit has high danceability).
  `;

  const tools: Tool[] = [{ googleSearch: {} }];

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: tools,
      },
    });

    const text = response.text || "No information found.";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] || [];

    // Extract JSON block
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/);
    let structuredData = undefined;

    if (jsonMatch && jsonMatch[1]) {
      try {
        structuredData = JSON.parse(jsonMatch[1]);
      } catch (e) {
        console.error("Failed to parse JSON from Gemini response", e);
      }
    }

    // Clean up text to remove the JSON block for display purposes
    const cleanText = text.replace(/```json[\s\S]*?```/, '').trim();

    return {
      textAnalysis: cleanText,
      structuredData,
      groundingChunks
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};