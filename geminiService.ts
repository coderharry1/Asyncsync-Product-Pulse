import { GoogleGenAI } from "@google/genai";
import { StandupUpdate, User, TeamSummary } from "../types";

const API_KEY = process.env.API_KEY || '';

// Initialize the client only if the key exists to prevent immediate errors on load if missing
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export const generateTeamSummary = async (
  updates: StandupUpdate[],
  users: User[]
): Promise<TeamSummary> => {
  if (!ai) {
    throw new Error("API Key is missing. Please configure process.env.API_KEY.");
  }

  // Format data for the model
  const updatesText = updates.map(u => {
    const user = users.find(usr => usr.id === u.userId);
    return `
    User: ${user?.name || 'Unknown'} (${user?.role})
    Category: ${u.category}
    Mood: ${u.mood}
    Yesterday: ${u.yesterday}
    Today: ${u.today}
    Blockers: ${u.blockers}
    --------------------------------
    `;
  }).join('\n');

  const prompt = `
    You are an AI Assistant for a distributed product team.
    Analyze the following daily standup updates.
    
    Pay attention to the 'Mood' and 'Category' fields.
    If anyone's mood is 'Struggling' or 'Okay', highlight that risk.
    Group your summary by the type of work (Dev, Design, etc.) if relevant.

    Output a JSON object with the following structure:
    {
      "summary": "A concise paragraph summarizing the team's overall progress, focus, and morale for today.",
      "blockersDetected": ["List of specific blockers mentions, if any"],
      "sentiment": "One of: 'On Track', 'At Risk', or 'Delayed'"
    }

    Updates:
    ${updatesText}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text);

    return {
      summary: data.summary,
      blockersDetected: data.blockersDetected || [],
      sentiment: data.sentiment || 'On Track',
      generatedAt: Date.now()
    };

  } catch (error) {
    console.error("Error generating summary:", error);
    throw error;
  }
};
