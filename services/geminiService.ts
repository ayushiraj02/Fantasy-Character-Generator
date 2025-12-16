
import { GoogleGenAI, Type } from "@google/genai";
import type { Character } from '../types';

export const generateCharacter = async (race: string): Promise<Character> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const characterSchema = {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description: "A unique and fitting fantasy name for the character."
      },
      class: {
        type: Type.STRING,
        description: "A classic fantasy class for the character (e.g., Warrior, Mage, Rogue, Cleric, Ranger, Paladin, Bard)."
      },
      race: {
        type: Type.STRING,
        description: "The character's fantasy race (e.g., Human, Elf, Dwarf, Orc)."
      },
      backstory: {
        type: Type.STRING,
        description: "A brief, one-sentence backstory for the character."
      },
      health: {
          type: Type.INTEGER,
          description: "A random health value for the character, between 50 and 150."
      },
      mana: {
          type: Type.INTEGER,
          description: "A random mana or energy value for the character, between 20 and 100."
      },
      strength: {
          type: Type.INTEGER,
          description: "A random strength or power value for the character, between 10 and 30."
      },
      intelligence: {
          type: Type.INTEGER,
          description: "A random intelligence value for the character, between 10 and 30."
      },
      charisma: {
          type: Type.INTEGER,
          description: "A random charisma value for the character, between 10 and 30."
      }
    },
    required: ['name', 'class', 'race', 'backstory', 'health', 'mana', 'strength', 'intelligence', 'charisma'],
  };

  const racePrompt = race === 'Any' ? 'a random fantasy race' : `the ${race} race`;
  const statGuidance = `
    - If Elf: high intelligence and charisma.
    - If Dwarf: high health and strength.
    - If Orc: very high strength, but lower charisma.
    - If Human: balanced stats.
    - If Tiefling: high charisma and intelligence, average health.
    - If Dragonkin: high strength and health, slightly lower mana.
    - If Cyborg: high strength and intelligence, but low charisma.
    - If Vampire: high charisma and intelligence, but lower health.
    - If Halfling: high charisma, lower strength.
    - If Ninja: high intelligence, average strength and health.
    - If Samurai: high strength and health, average charisma.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a single random fantasy character. The character must be of ${racePrompt}. Include a unique name, class, a brief one-sentence backstory, and random stats for health, mana, strength, intelligence, and charisma. The name should sound epic and memorable. Adhere to the following stat guidance: ${statGuidance}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: characterSchema,
        temperature: 1,
      },
    });

    if (!response.text) {
        throw new Error("Received an empty response from the API.");
    }
    
    const characterData = JSON.parse(response.text);
    
    if (!characterData.name || !characterData.class || !characterData.race || !characterData.backstory || characterData.health === undefined || characterData.mana === undefined || characterData.strength === undefined || characterData.intelligence === undefined || characterData.charisma === undefined) {
      throw new Error("Invalid data structure received from API.");
    }

    return characterData as Character;

  } catch (error) {
    console.error("Error generating character:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
};

export const generatePortrait = async (character: Character): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `A vibrant, cartoon-style video game portrait of a fantasy character. 
  Name: ${character.name}. 
  Race: ${character.race}.
  Class: ${character.class}. 
  Details: ${character.backstory}. 
  The character should be the main focus, centered, on a simple, slightly blurred fantasy background. High-quality digital art.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64EncodeString: string = part.inlineData.data;
        return `data:image/png;base64,${base64EncodeString}`;
      }
    }
    throw new Error("No image data found in API response.");

  } catch (error) {
    console.error("Error generating portrait:", error);
    throw new Error("Failed to generate portrait with the Gemini API.");
  }
};

export const generateNewBackstory = async (character: Omit<Character, 'backstory' | 'health' | 'mana' | 'strength' | 'intelligence' | 'charisma' | 'race'>): Promise<string> => {
    if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Generate a new, unique, one-to-two-sentence origin story for the following fantasy character: 
  Name: ${character.name}, Class: ${character.class}. 
  Make it compelling and intriguing, suitable as a replacement for a previous backstory.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    if (!response.text) {
      throw new Error("Received an empty backstory response from the API.");
    }

    return response.text.trim().replace(/^"/, '').replace(/"$/, '');

  } catch (error) {
    console.error("Error generating new backstory:", error);
    throw new Error("Failed to generate a new backstory with the Gemini API.");
  }
};

export const generateQuestHook = async (character: Character): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Based on the following fantasy character, create a short, compelling quest hook or adventure premise (2-3 sentences). The quest should feel personal and directly related to their backstory.
  
  Character Details:
  - Name: ${character.name}
  - Race: ${character.race}
  - Class: ${character.class}
  - Backstory: "${character.backstory}"
  
  Generate the quest hook now.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    if (!response.text) {
      throw new Error("Received an empty quest hook response from the API.");
    }

    return response.text.trim();

  } catch (error) {
    console.error("Error generating quest hook:", error);
    throw new Error("Failed to generate a quest hook with the Gemini API.");
  }
};
