
import { GoogleGenAI, Type } from "@google/genai";
import { MissingPerson } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeSighting(sightingPhotoBase64: string, missingPeople: MissingPerson[]) {
  // If no missing people, just describe the sighting
  if (missingPeople.length === 0) {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { text: "Analyze this photo of a person. Describe their appearance including age, clothing, and distinguishing features. Be objective and factual." },
        { inlineData: { mimeType: 'image/jpeg', data: sightingPhotoBase64.split(',')[1] } }
      ]
    });
    return { score: 0, analysis: response.text, matchId: null };
  }

  // Create prompts for matching
  const prompt = `You are a high-precision facial recognition and identity matching expert.
  You are looking at a "Sighting Photo" and a database of "Missing Persons".
  
  Task:
  1. Carefully compare the person in the Sighting Photo with each person in the Missing Persons list.
  2. Evaluate facial structure, ear shape, nose geometry, and distinguishing marks.
  3. Return a JSON object with:
     - matchId: The ID of the best match if similarity is > 70%, else null.
     - score: A confidence score from 0-100.
     - analysis: A brief explanation of why you think it is or isn't a match.

  Database of Missing Persons:
  ${missingPeople.map(p => `ID: ${p.id}, Name: ${p.name}, Age: ${p.age}, Desc: ${p.description}`).join('\n')}
  `;

  const contents: any[] = [
    { text: prompt },
    { inlineData: { mimeType: 'image/jpeg', data: sightingPhotoBase64.split(',')[1] } }
  ];

  // Also include the photos of the missing people for visual comparison
  // To stay within token limits, we only send the most relevant ones or first few if many
  missingPeople.slice(0, 5).forEach((p, idx) => {
    contents.push({ text: `Missing Person ${idx + 1} (ID: ${p.id}):` });
    contents.push({ inlineData: { mimeType: 'image/jpeg', data: p.photoBase64.split(',')[1] } });
  });

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { parts: contents },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          matchId: { type: Type.STRING, nullable: true },
          score: { type: Type.NUMBER },
          analysis: { type: Type.STRING }
        },
        required: ["score", "analysis"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return { score: 0, analysis: "AI analysis failed to generate structured data.", matchId: null };
  }
}

export async function extractFacialFeatures(photoBase64: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [
      { text: "Describe the facial features of the person in this photo in detail for a database registry. Focus on eye color, face shape, hair style, and any scars or tattoos." },
      { inlineData: { mimeType: 'image/jpeg', data: photoBase64.split(',')[1] } }
    ]
  });
  return response.text;
}
