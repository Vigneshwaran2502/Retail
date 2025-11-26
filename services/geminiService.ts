import { GoogleGenAI } from "@google/genai";
import { SQL_PROMPT_CONTEXT } from '../constants';
import { RetailTransaction } from '../types';

// Helper to get fresh API client
const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API Key not found");
  return new GoogleGenAI({ apiKey });
};

export const generateSql = async (userPrompt: string): Promise<string> => {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview', // Using Pro for better logic generation
    contents: `${SQL_PROMPT_CONTEXT}\n\nUser Request: ${userPrompt}\n\nSQL Query:`,
  });
  
  // Clean up markdown code blocks if present
  let text = response.text || "-- No query generated";
  text = text.replace(/```sql/g, '').replace(/```/g, '').trim();
  return text;
};

export const analyzeData = async (
  dataSummary: string, 
  question: string
): Promise<string> => {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `
      You are a Senior Retail Business Analyst.
      Here is a summary of the current dataset:
      ${dataSummary}

      User Question: ${question}

      Provide a concise, strategic answer. Focus on profitability, inventory, and actionable advice.
    `,
  });
  return response.text || "I couldn't generate an analysis at this time.";
};

export const generateReport = async (data: RetailTransaction[]): Promise<string> => {
  // Summarize data to avoid token limits with raw JSON
  const totalSales = data.reduce((acc, curr) => acc + curr.sales, 0);
  const totalProfit = data.reduce((acc, curr) => acc + curr.profit, 0);
  const categories = [...new Set(data.map(d => d.category))];
  
  const prompt = `
    Generate a comprehensive professional Executive Retail Report in Markdown format.
    
    Data Context:
    - Total Sales: $${totalSales.toFixed(2)}
    - Total Profit: $${totalProfit.toFixed(2)}
    - Categories: ${categories.join(', ')}
    - Transaction Count: ${data.length}
    - Date Range: 2023 Full Year
    
    The report should include:
    1. Executive Summary
    2. Profitability Analysis (identify potential high margin vs low margin areas)
    3. Seasonal Trends (assume typical retail seasonality if precise data is limited)
    4. Strategic Recommendations for Inventory Optimization
    
    Format nicely with headers, bullet points, and bold text.
  `;

  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
  });
  
  return response.text || "Report generation failed.";
};
