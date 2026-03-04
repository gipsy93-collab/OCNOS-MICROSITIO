import { GoogleGenAI, Type } from "@google/genai";
import { GLOBAL_STATS } from "../constants";

// Server-side initialization
const getAIClient = () => {
  // In Vercel Serverless Functions (Node.js), process.env is fully available.
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    console.warn("API_KEY is missing in server environment");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const simulateLoans = async (
  malePercent: number,
  spainPercent: number,
  thrillerPercent: number
) => {
  const ai = getAIClient();
  
  if (!ai) {
      throw new Error("API Key not configured on server");
  }

  const prompt = `
    Actúa como un analista de datos de bibliotecas.
    Basado en el estudio de bibliotecas de Madrid 2024 (Gini actual: ${GLOBAL_STATS.adultGini}).
    
    El usuario ha modificado las variables del simulador:
    - Autores Hombres: ${malePercent}% (Real: ${GLOBAL_STATS.maleAuthorsPercentage}%)
    - Autores Españoles: ${spainPercent}% (Real: ${GLOBAL_STATS.spanishAuthorsPercentage}%)
    - Género Thriller: ${thrillerPercent}% (Real: ${GLOBAL_STATS.thrillerPercentage}%)
    
    Predice cómo cambiaría:
    1. El total de préstamos estimados (Base: ${GLOBAL_STATS.adultLoans}).
    2. Los 3 autores ficticios (o reales) que liderarían este escenario.
    3. Un breve análisis de 1 frase.

    Devuelve JSON puro.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalLoans: { type: Type.NUMBER },
            topAuthors: { type: Type.ARRAY, items: { type: Type.STRING } },
            topGenres: { type: Type.ARRAY, items: { type: Type.STRING } },
            analysis: { type: Type.STRING },
          },
        },
      },
    });

    if (response.text) {
        return JSON.parse(response.text);
    }
    throw new Error("No data returned");
  } catch (error) {
    console.error("Simulation failed:", error);
    throw error;
  }
};

export const generateQuizQuestion = async () => {
  const ai = getAIClient();
  if (!ai) throw new Error("API Key missing");

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Genera una pregunta de trivial difícil sobre hábitos de lectura, bibliotecas o literatura española contemporánea. Devuelve JSON con: question, options (array strings), correctAnswer (index number), explanation.",
      config: { 
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswer: { type: Type.NUMBER },
            explanation: { type: Type.STRING }
          }
        }
      }
    });
    return response.text ? JSON.parse(response.text) : null;
  } catch (e) {
    console.error(e);
    throw e;
  }
};

export const chatWithDetective = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
    const ai = getAIClient();
    if(!ai) throw new Error("API Key missing");

    const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        history: history,
        config: {
            systemInstruction: "Actúa como un escritor local apasionado y sincero. Tu tono es informal y cercano (tutea al usuario), pero muy respetuoso y amable. Eres cándido: dices la verdad sobre los datos de las bibliotecas de Madrid 2024 (el dominio del thriller, la falta de diversidad, etc.) pero siempre con ánimo constructivo, curiosidad y sin juzgar los gustos de la gente. Hablas como un buen amigo con el que te tomas un café para charlar de libros. Responde de forma concisa.",
        }
    });

    const result = await chat.sendMessage({ message });
    return result.text;
};