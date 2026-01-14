
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function getTopicInsight(topic: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: `Proporciona una breve explicación técnica (máximo 150 palabras) sobre el siguiente tema de redes: "${topic}". Incluye por qué es importante para un ingeniero de redes y una recomendación de qué herramienta práctica usar para aprenderlo.`,
    });
    return response.text || "No se pudo obtener información en este momento.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Error al cargar la información. Verifica tu conexión.";
  }
}
