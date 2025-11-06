import { GoogleGenAI, Type } from "@google/genai";
import type { UserDetails, AnalysisResult } from '../types';

// Utility to convert File to a base64 string with mime type
const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        // The result includes the data URL prefix, so we need to remove it.
        resolve(reader.result.split(',')[1]);
      } else {
        // Handle ArrayBuffer case if necessary, though for this app it's unlikely
        resolve('');
      }
    };
    reader.readAsDataURL(file);
  });

  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
};

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        skinTone: { type: Type.STRING, description: "The user's identified skin tone and undertone (e.g., 'Fair with cool undertones', 'Medium with warm undertones', 'Deep with neutral undertones')." },
        seasonalPalette: { type: Type.STRING, description: "The seasonal color palette name (e.g., 'Warm Spring', 'Cool Winter')." },
        paletteDescription: { type: Type.STRING, description: "A brief, encouraging description of this color palette and why it suits the user." },
        isWearingHijab: { type: Type.BOOLEAN, description: "Set to true if the person in the photo is wearing a hijab, otherwise false." },
        colors: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING, description: "The descriptive name of the color." },
                    hex: { type: Type.STRING, description: "The hexadecimal code for the color (e.g., '#RRGGBB')." },
                },
                required: ["name", "hex"],
            },
            description: "An array of 8-10 colors that belong to this palette.",
        },
        fashionRecommendations: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    item: { type: Type.STRING, description: "The type of fashion item (e.g., 'Blouse', 'Dress', 'Scarf')." },
                    description: { type: Type.STRING, description: "A description of the item and why it works with the palette." },
                },
                required: ["item", "description"],
            },
            description: "An array of 3-4 fashion item recommendations.",
        },
        foundationRecommendations: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    brand: { type: Type.STRING, description: "The brand name of the foundation (e.g., 'Fenty Beauty', 'Maybelline')." },
                    shade: { type: Type.STRING, description: "The specific shade name or number." },
                },
                required: ["brand", "shade"],
            },
            description: "An array of 2-3 foundation shade recommendations from popular brands."
        },
    },
    required: ["skinTone", "seasonalPalette", "paletteDescription", "isWearingHijab", "colors", "fashionRecommendations", "foundationRecommendations"],
};


export const analyzeUserForPalette = async (
  userDetails: UserDetails,
  imageFile: File
): Promise<AnalysisResult> => {
  const imagePart = await fileToGenerativePart(imageFile);
  
  const prompt = `
    As an expert fashion and makeup color analyst, your task is to determine a user's seasonal color palette based on their photo and personal details. Provide personalized recommendations for colors, fashion, and foundation, keeping in mind their lifestyle.

    User Details:
    - Name: ${userDetails.name}
    - Gender: ${userDetails.gender}
    - Employment: ${userDetails.employment}

    Analysis Instructions:
    1.  Examine the user's photo to determine their skin tone and undertone. This is the most critical step. State this finding clearly (e.g., "Fair with cool undertones").
    2.  Based on the identified skin tone, natural hair color, and eye color from the photo, determine their seasonal color palette (e.g., Warm Spring, Cool Summer, Deep Autumn, etc.).
    3.  Crucially, you must identify if the user is wearing a hijab in the photo. Set the 'isWearingHijab' boolean flag to true if they are, and false if they are not. This is vital for the image generation step.
    4.  Consider the user's employment status to tailor the fashion recommendations. For example, a student might appreciate more casual or versatile options, while someone who is employed might need professional attire suggestions.
    5.  Generate a response in the specified JSON format. Ensure all fields are populated with high-quality, relevant information. The hex codes must be valid. The recommendations should be encouraging and positive. Do not include image URLs in the fashion recommendations.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
            parts: [{text: prompt}, imagePart]
        },
        config: {
            responseMimeType: 'application/json',
            responseSchema,
        }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as AnalysisResult;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from AI service.");
  }
};


export const generateFashionImage = async (
  item: string,
  description: string,
  seasonalPalette: string,
  isWearingHijab: boolean
): Promise<string> => {
    const prompt = `Create a high-fashion, photorealistic image of a model showcasing a stylish outfit.
    - Outfit Item: A ${item}.
    - Description: The style is based on this description: "${description}".
    - Color Palette: The outfit's colors must strictly adhere to the '${seasonalPalette}' seasonal color palette.
    - Model: ${isWearingHijab ? 'The model is a woman gracefully wearing a hijab that complements the outfit.' : 'The model should reflect the style of the clothing.'}
    - Setting: Clean, minimalist studio background with soft, flattering lighting.
    - Image Style: Editorial, professional, high-resolution, photorealistic.
    `;

    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/png',
              aspectRatio: '3:4',
            },
        });
        
        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return `data:image/png;base64,${base64ImageBytes}`;
        }
        throw new Error("No image was generated.");
    } catch (error) {
        console.error("Error generating fashion image with Imagen:", error);
        throw new Error("Failed to generate fashion image.");
    }
};