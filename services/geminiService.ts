
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GenerationRequest, TextureID, TextureEffectID } from "../types";
import { TEXTURES, TEXTURE_EFFECTS } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  private getTexturePrompt(textureId: TextureID, effectId: TextureEffectID): string {
    const texture = TEXTURES.find(t => t.id === textureId);
    const effect = TEXTURE_EFFECTS.find(e => e.id === effectId);
    if (!texture) return "";
    
    let effectModifier = "";
    if (effect) {
      effectModifier = ` The surface must embody a ${effect.name} quality: ${effect.description}.`;
    }

    let metallicContext = "";
    if (texture.gradientType === 'gold') {
      metallicContext = " Apply Luxurious Gold Gradient: provide a sense of sophistication, exclusivity, and premium quality. Use high contrast against dark elements.";
    } else if (texture.gradientType === 'silver') {
      metallicContext = " Apply Sleek Silver Gradient: provide a modern, polished, and technological look. Refined details that highlight specific parts without dominating.";
    }

    return `Texture Base: ${texture.name} (${texture.description}). 
    Palette: ${texture.colors.join(', ')}.${effectModifier}
    ${metallicContext}
    Design Guidance: Ensure a balanced color intensity. Use high contrast for text legibility. 
    Maintain professional hierarchy. Avoid clashing colors with similar brightness.`;
  }

  async generateText(request: GenerationRequest): Promise<string> {
    const texturePrompt = this.getTexturePrompt(request.textureId, request.effectId);
    const systemPrompt = `You are a world-class graphic designer specializing in textures and typography. 
    Design a stylized text description. Format the response as Markdown.
    FOLLOW DESIGN THEORY:
    1. Base Color Influence: The base ${request.baseColor} should anchor the mood.
    2. Scheme Harmony: Use ${request.colorScheme} logic for accent colors.
    3. Contrast: Ensure extreme legibility.
    4. Accessibility: Consider visibility and clear hierarchy.
    In the response, describe the layers of texture, lighting, and how the metallic gradients (if any) add depth.`;

    const response: GenerateContentResponse = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User Prompt: ${request.prompt}\n\nTechnical Texture System: ${texturePrompt}`,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    return response.text || "Failed to generate text description.";
  }

  async generateImage(request: GenerationRequest): Promise<string> {
    const texturePrompt = this.getTexturePrompt(request.textureId, request.effectId);
    const fullPrompt = `Ultra-high-end graphic design render: ${request.prompt}. 
    Artistic Direction: ${texturePrompt}. 
    Color Strategy: ${request.colorScheme} harmony with ${request.baseColor} as primary. 
    Focus on tactile details: if organic (show wood/grain), if 3D (show shadows/depth), if metallic (show realistic specular reflections). 
    Symmetry, balanced composition, studio lighting, macro photography aesthetic, 8k resolution.`;

    const contents: any = {
      parts: [{ text: fullPrompt }]
    };

    if (request.referenceImage) {
      contents.parts.push({
        inlineData: {
          mimeType: 'image/png',
          data: request.referenceImage.split(',')[1]
        }
      });
      contents.parts[0].text = `Re-interpret this source image through the following advanced texture system: ${fullPrompt}`;
    }

    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: contents,
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image was generated.");
  }
}

export const geminiService = new GeminiService();
