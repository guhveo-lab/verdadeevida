import { GoogleGenAI, Type } from "@google/genai";
import { Devotional } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDailyDevotional = async (dateContext?: string): Promise<Devotional> => {
  try {
    const model = "gemini-2.5-flash";
    
    let datePrompt = "";
    if (dateContext) {
        datePrompt = ` para a data de ${dateContext}`;
    }

    const prompt = `Escreva um devocional cristão curto, inspirador e edificante em português do Brasil${datePrompt}. 
    Utilize a versão da Bíblia Almeida Revista e Atualizada (ARA). 
    
    O devocional deve ser temático e único.
    
    O campo 'verse' deve conter o texto completo do versículo seguido da referência bíblica entre parênteses.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            verse: { type: Type.STRING, description: "Texto do versículo na versão ARA seguido da referência" },
            content: { type: Type.STRING }
          },
          required: ["title", "verse", "content"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No content generated");
    
    return JSON.parse(text) as Devotional;
  } catch (error) {
    console.error("Error generating devotional:", error);
    // Fallback in case of API error or quota limits - Updated to ARA text
    return {
      title: "A Paz que Excede Todo Entendimento",
      verse: "E a paz de Deus, que excede todo o entendimento, guardará o vosso coração e a vossa mente em Cristo Jesus. - Filipenses 4:7",
      content: "Mesmo em meio às tempestades da vida, podemos encontrar refúgio na paz de Deus. Não se inquiete com o dia de amanhã, pois o Pai cuida de vós."
    };
  }
};