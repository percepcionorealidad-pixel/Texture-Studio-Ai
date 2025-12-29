
export type TextureID = 
  | 'pastel-spring' | 'shallow-sea' | 'freezing' | 'navy-nights' 
  | 'camo' | 'mermaid-punk' | 'royal-silk' | 'dusk' 
  | 'unicorn' | 'deep-forest' | 'riches' | 'primary' 
  | 'magic-flowers' | 'zest' | 'mute' | 'soft' 
  | 'shuffle-the-deck' | 'hamburger' | 'neon-club' 
  | 'rainbow-gray' | 'sunflower' | 'fading' 
  | 'monoscale' | 'palm-trees';

export type TextureEffectID = 'organic' | 'geometric' | 'grunge' | 'fabric' | '3d' | 'real';

export interface TextureEffectDef {
  id: TextureEffectID;
  name: string;
  description: string;
  icon: string;
}

export interface TextureDef {
  id: TextureID;
  name: string;
  description: string;
  colors: string[];
  gradientType?: 'gold' | 'silver' | 'custom';
}

export type ColorSchemeType = 'Monochromatic' | 'Analogous' | 'Complementary' | 'Triadic';

export interface GenerationRequest {
  type: 'text' | 'image';
  prompt: string;
  textureId: TextureID;
  effectId: TextureEffectID;
  colorScheme: ColorSchemeType;
  baseColor: string;
  referenceImage?: string; // base64
}

export interface GenerationResult {
  id: string;
  type: 'text' | 'image';
  content: string; // text or image URL
  timestamp: number;
  textureId: TextureID;
  effectId: TextureEffectID;
}
