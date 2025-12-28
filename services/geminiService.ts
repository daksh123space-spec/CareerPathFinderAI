
import { GoogleGenAI, Type, GenerateContentResponse, Chat } from "@google/genai";
import { UserGrade, CareerRecommendation } from "../types";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const getCareerRecommendations = async (grades: UserGrade[]): Promise<CareerRecommendation[]> => {
  const ai = getAIClient();
  const subjectList = grades.map(g => `${g.subject}: ${g.grade}`).join(', ');
  
  const prompt = `As a world-class career counselor, analyze the following high school subjects and grades: ${subjectList}. 
  Identify patterns in their academic performance and interests. 
  Recommend 5 diverse and promising career paths that align with their strengths. 
  Be specific and encouraging.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            careerTitle: { type: Type.STRING, description: 'The official name of the career' },
            description: { type: Type.STRING, description: 'A brief overview of what this career entails' },
            whyFit: { type: Type.STRING, description: 'Why this student would excel here based on their specific grades' },
            nextSteps: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: 'Actionable steps for the student to take now (college majors, skills to learn)' 
            },
            salaryExpectation: { type: Type.STRING, description: 'Typical entry-level or mid-career salary range' },
            requiredEducation: { type: Type.STRING, description: 'The typical degree or certification needed' }
          },
          required: ['careerTitle', 'description', 'whyFit', 'nextSteps', 'salaryExpectation', 'requiredEducation']
        }
      }
    }
  });

  try {
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Failed to parse career recommendations:", error);
    throw new Error("Could not process your career recommendations. Please try again.");
  }
};

export const createChatSession = (systemContext: string): Chat => {
  const ai = getAIClient();
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: systemContext,
    }
  });
};
