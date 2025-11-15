
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

// The API key is assumed to be in process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });


export const getSqlAndData = async (prompt: string): Promise<Partial<ChatMessage>> => {
  console.log("Calling Gemini with prompt:", prompt);
  
  // FIX: Replaced mock implementation with a real Gemini API call.
  // The original function returned static, hardcoded data. This now makes a live
  // request to the Gemini API to generate SQL and data dynamically.
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro', // Using a more powerful model for complex SQL generation.
        contents: `You are a SQL expert. Given a database schema for financial invoices (tables might include invoices, vendors, line_items), generate a SQL query for the following request: "${prompt}". 
        Additionally, provide a realistic sample JSON data response that the query would produce. 
        Return ONLY a single JSON object with "sql" and "data" keys. The "data" key should be an array of objects. Do not include any markdown formatting like \`\`\`json.`,
    });

    const resultText = response.text.trim();
    // In case the model still returns markdown, we clean it up.
    const sanitizedText = resultText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    
    const result = JSON.parse(sanitizedText);
    return result;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    return { text: "Sorry, I couldn't process that request. The AI model might be busy or an error occurred." };
  }
};
