
import { GoogleGenAI } from "@google/genai";
import { Shelter, DisasterType, UserLocation } from "../types";

export async function getAIRecomeendation(
  shelters: Shelter[], 
  userLocation: UserLocation | null, 
  disasterType: DisasterType
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const shelterContext = shelters.map(s => ({
    name: s.name,
    status: s.status,
    occupancy: `${s.currentOccupancy}/${s.totalCapacity}`,
    supplies: s.supplies,
    safety: s.safetyScore,
    suitable: s.suitableFor.join(', '),
    distance: userLocation ? calculateDistance(userLocation.lat, userLocation.lng, s.lat, s.lng).toFixed(2) + 'km' : 'Unknown'
  }));

  const prompt = `
    Context: A user is facing a ${disasterType} disaster.
    User Location: ${userLocation ? `Lat ${userLocation.lat}, Lng ${userLocation.lng}` : 'Unknown'}.
    
    Shelter Data:
    ${JSON.stringify(shelterContext, null, 2)}
    
    Task:
    Provide a concise, urgent, and helpful recommendation for the user. 
    1. Identify the BEST shelter based on proximity, safety score, and suitability for ${disasterType}.
    2. Mention if the shelter is reaching capacity.
    3. Briefly mention essential supplies availability.
    4. Provide one clear instruction for the user to stay safe during a ${disasterType}.
    
    Keep the response professional yet empathetic. Max 150 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      }
    });

    return response.text || "I'm unable to provide a recommendation right now. Please head to the nearest open shelter marked on your map.";
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "AI recommendation engine is currently offline. Please prioritize the nearest 'Open' shelter with high safety scores.";
  }
}

// Haversine formula for distance
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
