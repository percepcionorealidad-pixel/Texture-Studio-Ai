
import React from 'react';
import { TextureDef } from '../types';

interface TextureCardProps {
  texture: TextureDef;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const TextureCard: React.FC<TextureCardProps> = ({ texture, isSelected, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(texture.id)}
      className={`relative texture-card overflow-hidden rounded-xl h-24 transition-all duration-300 transform ${
        isSelected ? 'ring-2 ring-blue-500 scale-105' : 'hover:scale-102 bg-slate-800'
      }`}
    >
      <div className="absolute inset-0 flex flex-wrap">
        {texture.colors.map((color, idx) => (
          <div key={idx} className="flex-1 h-full" style={{ backgroundColor: color }} />
        ))}
        {texture.gradientType === 'gold' && <div className="absolute inset-0 gradient-gold opacity-30" />}
        {texture.gradientType === 'silver' && <div className="absolute inset-0 gradient-silver opacity-30" />}
      </div>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] texture-overlay opacity-60 transition-opacity flex items-center justify-center">
        <span className="text-white text-xs font-bold uppercase tracking-widest text-center px-2">
          {texture.name}
        </span>
      </div>
      {isSelected && (
        <div className="absolute top-1 right-1 bg-blue-500 rounded-full p-1">
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </button>
  );
};

export default TextureCard;
