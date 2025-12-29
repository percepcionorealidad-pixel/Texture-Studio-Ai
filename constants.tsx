
import { TextureDef, TextureEffectDef } from './types';

export const TEXTURE_EFFECTS: TextureEffectDef[] = [
  { 
    id: 'real', 
    name: 'Real (Táctil)', 
    description: 'Textura física simulada. Rugosidad de una pared de hormigón o la suavidad del vidrio.',
    icon: '🖐️'
  },
  { 
    id: 'organic', 
    name: 'Orgánica', 
    description: 'Replica patrones naturales como grano de madera, mármol o follaje.',
    icon: '🌿'
  },
  { 
    id: 'geometric', 
    name: 'Geométrica', 
    description: 'Patrones repetitivos de formas, como hexágonos o círculos.',
    icon: '⬢'
  },
  { 
    id: 'grunge', 
    name: 'Grunge', 
    description: 'Aspecto desgastado y angustiado para un efecto vintage o nervioso.',
    icon: '🎨'
  },
  { 
    id: 'fabric', 
    name: 'Tela', 
    description: 'Imita materiales como lino, cuero o vaqueros, añadiendo riqueza.',
    icon: '🧵'
  },
  { 
    id: '3d', 
    name: '3D', 
    description: 'Sensación de profundidad con sombras, resaltados y gradientes volumétricos.',
    icon: '🧊'
  }
];

export const DESIGN_TIPS = [
  { title: "Propósito y Audiencia", content: "El diseño juguetón usa colores brillantes; el corporativo requiere tonos silenciados." },
  { title: "Color Base", content: "El azul evoca confianza; el rojo es audaz y energizante." },
  { title: "Esquemas", content: "Monocromático (cohesivo), Análogo (armonioso), Complementario (alto contraste), Tríádico (dinámico)." },
  { title: "Contraste", content: "Esencial para legibilidad. Texto oscuro sobre fondo claro o viceversa." },
  { title: "Accesibilidad", content: "Considerar usuarios daltónicos y el contexto (web vs impresión)." }
];

export const TEXTURES: TextureDef[] = [
  { id: 'pastel-spring', name: 'Pastel Spring', description: 'Soft, light floral tones with dewy textures.', colors: ['#FFD1DC', '#E0BBE4', '#957DAD', '#D2E7D6'] },
  { id: 'shallow-sea', name: 'Shallow Sea', description: 'Crystalline ripples, teal gradients, and sandy beige.', colors: ['#00CED1', '#20B2AA', '#AFEEEE', '#F5F5DC'] },
  { id: 'freezing', name: 'Freezing', description: 'Icy fractals, sharp blue tones, and frosty whites.', colors: ['#F0F8FF', '#B0E0E6', '#ADD8E6', '#87CEEB'] },
  { id: 'navy-nights', name: 'Navy Nights', description: 'Deep velvet blues with glowing neon stellar accents.', colors: ['#000080', '#191970', '#4169E1', '#FFD700'] },
  { id: 'camo', name: 'Camo', description: 'Earthbound organic textures in olive, brown, and tan.', colors: ['#4B5320', '#6B8E23', '#556B2F', '#BC8F8F'] },
  { id: 'mermaid-punk', name: 'Mermaid Punk', description: 'Iridescent scales, chrome accents, and toxic pinks.', colors: ['#FF00FF', '#7FFFD4', '#9370DB', '#00FFFF'] },
  { id: 'royal-silk', name: 'Royal Silk', description: 'Rich flowing fabrics in deep purple and woven gold.', colors: ['#5D3FD3', '#800080', '#D4AF37', '#FFD700'], gradientType: 'gold' },
  { id: 'dusk', name: 'Dusk', description: 'Silhouetted gradients of orange, violet, and dark ember.', colors: ['#FD5E53', '#B03060', '#483D8B', '#2F4F4F'] },
  { id: 'unicorn', name: 'Unicorn', description: 'Holographic pearlescence with cotton candy clouds.', colors: ['#F7E7CE', '#FFC0CB', '#E6E6FA', '#FFF0F5'] },
  { id: 'deep-forest', name: 'Deep Forest', description: 'Ancient moss, towering pines, and damp earth.', colors: ['#013220', '#228B22', '#006400', '#8B4513'] },
  { id: 'riches', name: 'Riches', description: 'Extravagant metallic textures and precious jewel tones.', colors: ['#FFD700', '#C0C0C0', '#E5E4E2', '#50C878'], gradientType: 'gold' },
  { id: 'primary', name: 'Primary', description: 'Bold, Bauhaus-inspired red, yellow, and blue solids.', colors: ['#FF0000', '#FFFF00', '#0000FF', '#FFFFFF'] },
  { id: 'magic-flowers', name: 'Magic Flowers', description: 'Psychedelic blooms with glowing pollen trails.', colors: ['#FF69B4', '#BA55D3', '#00FF00', '#FF4500'] },
  { id: 'zest', name: 'Zest', description: 'Energetic citrus textures with vibrant acid yellows.', colors: ['#FFA500', '#FFFF00', '#32CD32', '#FFD700'] },
  { id: 'mute', name: 'Mute', description: 'Understated grays and soft desaturated earthy hues.', colors: ['#808080', '#A9A9A9', '#C0C0C0', '#778899'] },
  { id: 'soft', name: 'Soft', description: 'Dreamy, low-contrast diffuse textures like cashmere.', colors: ['#F5F5DC', '#FFFACD', '#FFE4E1', '#FDF5E6'] },
  { id: 'shuffle-the-deck', name: 'Shuffle the deck', description: 'Eclectic mix of patterns and high-contrast solids.', colors: ['#000000', '#FF0000', '#FFFFFF', '#D3D3D3'] },
  { id: 'hamburger', name: 'Hamburger', description: 'Pop-art textures: sesame buns, lettuce greens, tomato red.', colors: ['#D2691E', '#32CD32', '#FF6347', '#FFD700'] },
  { id: 'neon-club', name: 'Neon Club', description: 'Vibrant laser lines against pitch black abyss.', colors: ['#39FF14', '#FF007F', '#00FFFF', '#000000'] },
  { id: 'rainbow-gray', name: 'Rainbow gray', description: 'Prismatic highlights bleeding through slate gray.', colors: ['#708090', '#FF0000', '#00FF00', '#0000FF'] },
  { id: 'sunflower', name: 'Sunflower', description: 'Radiant yellow petals with deep seed-pod browns.', colors: ['#FFD700', '#FFA500', '#8B4513', '#556B2F'] },
  { id: 'fading', name: 'Fading', description: 'Soft ombre transitions into misty horizons.', colors: ['#DCDCDC', '#B0C4DE', '#F8F8FF', '#FFFFFF'] },
  { id: 'monoscale', name: 'Monoscale', description: 'High-fidelity technical gray and industrial textures.', colors: ['#2F4F4F', '#696969', '#A9A9A9', '#D3D3D3'], gradientType: 'silver' },
  { id: 'palm-trees', name: 'Palm Trees', description: 'Tropical fronds, sunset oranges, and beach glass.', colors: ['#2E8B57', '#FF8C00', '#40E0D0', '#FFDAB9'] },
];
