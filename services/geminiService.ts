
import { GoogleGenAI, Type } from "@google/genai";
import { Patient, RiskLevel, AlertLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const assessmentSchema = {
  type: Type.OBJECT,
  properties: {
    predictions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          horizon: { type: Type.STRING, description: "6h, 12h, or 24h" },
          score: { type: Type.NUMBER, description: "Risk score from 0-100" },
          level: { type: Type.STRING, description: "Low Risk, Medium Risk, or High Risk" },
          alert: { type: Type.STRING, description: "Info, Warning, or Critical" }
        },
        required: ["horizon", "score", "level", "alert"]
      }
    },
    explanation: {
      type: Type.OBJECT,
      properties: {
        contributingVitals: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              vital: { type: Type.STRING },
              impact: { type: Type.NUMBER },
              reason: { type: Type.STRING }
            },
            required: ["vital", "impact", "reason"]
          }
        },
        nlpInsights: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              phrase: { type: Type.STRING },
              sentiment: { type: Type.STRING },
              relevance: { type: Type.STRING }
            },
            required: ["phrase", "sentiment", "relevance"]
          }
        },
        recommendedActions: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      },
      required: ["contributingVitals", "nlpInsights", "recommendedActions"]
    }
  },
  required: ["predictions", "explanation"]
};

export const assessPatientRisk = async (patient: Patient) => {
  const prompt = `
    You are a Critical Care Specialist AI. Analyze the following patient data to predict clinical deterioration.
    
    Patient Info:
    Name: ${patient.name}, Age: ${patient.age}, Ward: ${patient.ward}
    
    Vitals History (Last 24h):
    ${JSON.stringify(patient.vitals)}
    
    Clinical Notes:
    ${patient.notes.map(n => `[${n.timestamp}] ${n.role}: ${n.content}`).join('\n')}
    
    Tasks:
    1. Calculate risk scores (0-100) for clinical deterioration over 6h, 12h, and 24h horizons.
    2. Categorize risk: 0-30=Low, 31-70=Medium, 71-100=High.
    3. Map to Alert levels: Low=Info, Medium=Warning, High=Critical.
    4. Identify specific vitals that are trending poorly (e.g. rising HR + falling SpO2).
    5. Extract key phrases from notes that indicate instability (e.g. "increasing oxygen requirement", "lethargic").
    6. Provide actionable clinical recommendations.
    
    Note: For Indian healthcare context, pay extra attention to SpO2/Respiratory Rate and Temperature as indicators of sepsis or tropical fever complications.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: assessmentSchema,
      }
    });

    const result = JSON.parse(response.text.trim());
    return result;
  } catch (error) {
    console.error("AI Assessment Error:", error);
    throw error;
  }
};
