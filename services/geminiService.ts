import { GoogleGenAI } from "@google/genai";
import type { MoonPhaseData, GroundingSource } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMoonPhase = async (location: string): Promise<MoonPhaseData> => {
  try {
    const prompt = `Using Google Search to find the most accurate and up-to-date information, what is the current moon phase for the location: "${location}"?
Your response MUST be a single, clean JSON object with no surrounding text or markdown formatting.
The JSON object must have the following structure: { "phaseName": "string", "illumination": number, "phaseKey": "string" }.
The 'illumination' should be a number between 0 and 100.
The 'phaseKey' must be one of the following exact string values: "new-moon", "waxing-crescent", "first-quarter", "waxing-gibbous", "full-moon", "waning-gibbous", "third-quarter", "waning-crescent".`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{googleSearch: {}}],
      },
    });
    
    const responseText = response.text.trim();
    let cleanedJson = responseText;
    if (cleanedJson.startsWith('```json')) {
      cleanedJson = cleanedJson.substring(7, cleanedJson.length - 3).trim();
    } else if (cleanedJson.startsWith('```')) {
      cleanedJson = cleanedJson.substring(3, cleanedJson.length - 3).trim();
    }

    const parsedData = JSON.parse(cleanedJson);

    // Basic validation
    if (
      !parsedData.phaseName ||
      typeof parsedData.illumination !== 'number' ||
      !parsedData.phaseKey
    ) {
      throw new Error("Invalid data structure received from API.");
    }
    
    const moonData = parsedData as MoonPhaseData;

    const sources: GroundingSource[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => {
        if (chunk.web) {
          return {
            uri: chunk.web.uri,
            title: chunk.web.title,
          };
        }
        return null;
      })
      .filter((source): source is GroundingSource => source !== null) || [];

    moonData.sources = sources;
    
    return moonData;

  } catch (error) {
    console.error("Error fetching moon phase from Gemini:", error);
    if (error instanceof SyntaxError) {
        throw new Error("Failed to parse the moon phase data from the AI. The format was unexpected.");
    }
    throw new Error("Could not fetch moon phase data. The location might be invalid or the service is unavailable.");
  }
};
