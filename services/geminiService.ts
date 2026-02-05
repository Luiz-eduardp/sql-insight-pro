
import { GoogleGenAI, Type } from "@google/genai";
import { SqlAnalysisResult, AnalysisMode } from "../types";

export const analyzeSql = async (sql: string, mode: AnalysisMode, customApiKey?: string): Promise<SqlAnalysisResult> => {
  const apiKey = customApiKey || process.env.API_KEY;
  
  if (!apiKey) {
    throw new Error("API Key não configurada.");
  }

  const ai = new GoogleGenAI({ apiKey: apiKey });

  let systemPrompt = "";
  
  switch (mode) {
    case 'best_practices':
      systemPrompt = `Analise o SQL em busca de boas práticas, legibilidade, complexidade (joins/subqueries) e anti-padrões. 
      Forneça um 'score' (0-100) baseado na qualidade do código. Sugira etapas de refatoração. OBRIGATÓRIO responder em Português do Brasil.`;
      break;
    case 'index_optimization':
      systemPrompt = `Analise o schema SQL e a estrutura da consulta. Identifique tabelas que se beneficiariam de novos índices ou que possuem índices redundantes. 
      Forneça 'improvements' específicos para indexação com o impacto de desempenho esperado. OBRIGATÓRIO responder em Português do Brasil.`;
      break;
    case 'workload_simulation':
      systemPrompt = `Simule uma carga de trabalho de alta concorrência para este SQL. Estime 'metrics' como CPU, IO e Memória sob carga. 
      Identifique gargalos e sugira estratégias de escala ou otimização em 'insights'. OBRIGATÓRIO responder em Português do Brasil.`;
      break;
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `${systemPrompt}
    
    SQL Input:
    ${sql}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "Pontuação específica do foco (0-100)" },
          complexityScore: { type: Type.NUMBER, description: "Complexidade lógica ou de performance (1-10)" },
          estimatedExecutionTime: { type: Type.NUMBER, description: "Tempo simulado em ms" },
          estimatedResourceCost: { type: Type.NUMBER, description: "Fator de custo relativo (0-100)" },
          insights: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Principais descobertas específicas para o modo selecionado"
          },
          improvements: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                description: { type: Type.STRING },
                originalSnippet: { type: Type.STRING },
                suggestedSnippet: { type: Type.STRING },
                benefit: { type: Type.STRING }
              },
              required: ["category", "description", "originalSnippet", "suggestedSnippet", "benefit"]
            }
          },
          bestPractices: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                status: { type: Type.STRING, description: "pass, fail, ou warning" },
                message: { type: Type.STRING }
              },
              required: ["title", "status", "message"]
            }
          },
          metrics: {
            type: Type.OBJECT,
            properties: {
              ioUsage: { type: Type.NUMBER },
              cpuLoad: { type: Type.NUMBER },
              memoryFootprint: { type: Type.NUMBER }
            },
            required: ["ioUsage", "cpuLoad", "memoryFootprint"]
          }
        },
        required: ["score", "complexityScore", "estimatedExecutionTime", "estimatedResourceCost", "insights", "improvements", "bestPractices", "metrics"]
      }
    }
  });

  const resultStr = response.text || '{}';
  return JSON.parse(resultStr) as SqlAnalysisResult;
};
