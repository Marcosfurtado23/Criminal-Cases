import { GoogleGenAI, Type } from "@google/genai";
import { CrimeCase } from "../types";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

// System instruction for consistent noir/detective persona
const SYSTEM_INSTRUCTION = `
Você é um detetive especialista em True Crime e historiador criminal. 
Seu objetivo é fornecer resumos factuais, detalhados e envolventes sobre casos criminais reais.
Mantenha um tom sério, investigativo e objetivo, mas com uma narrativa envolvente estilo "Noir".
Sempre responda em Português do Brasil.
`;

export const searchCases = async (query: string): Promise<CrimeCase[]> => {
  if (!apiKey) {
    console.error("API Key missing");
    return [];
  }

  try {
    const model = "gemini-2.5-flash";
    const prompt = `Encontre informações sobre casos criminais relacionados a: "${query}". 
    Se a busca for genérica (ex: "serial killers"), liste 3 casos famosos.
    Retorne uma lista JSON com título, resumo curto, data, local, tags (ex: Homicídio, Roubo), e se foi resolvido.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              date: { type: Type.STRING },
              location: { type: Type.STRING },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } },
              solved: { type: Type.BOOLEAN },
            },
            required: ["id", "title", "summary", "date", "location", "tags", "solved"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as CrimeCase[];

  } catch (error) {
    console.error("Error searching cases:", error);
    return [];
  }
};

export const getCaseDetails = async (caseTitle: string): Promise<string> => {
  if (!apiKey) return "Erro: Chave de API não configurada.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Escreva um relatório detalhado (dossiê) sobre o caso: ${caseTitle}. 
      Inclua antecedentes, o crime, a investigação, suspeitos e o desfecho. 
      Use formatação Markdown para títulos e listas.`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }] // Use grounding for accuracy
      }
    });

    return response.text || "Não foi possível recuperar os detalhes deste caso.";
  } catch (error) {
    console.error("Error getting details:", error);
    return "Erro ao carregar os detalhes do caso. Tente novamente.";
  }
};
