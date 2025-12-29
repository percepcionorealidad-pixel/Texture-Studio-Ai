
import React, { useState, useRef } from 'react';
import { TextureDef } from '../types';

interface TexturePreviewProps {
  texture: TextureDef;
}

const TexturePreview: React.FC<TexturePreviewProps> = ({ texture }) => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y });
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-40 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50 group cursor-crosshair mb-6"
    >
      {/* Base Colors Grid */}
      <div className="absolute inset-0 flex">
        {texture.colors.map((color, idx) => (
          <div 
            key={idx} 
            className="flex-1 h-full transition-all duration-700 ease-in-out" 
            style={{ backgroundColor: color }} 
          />
        ))}
      </div>

      {/* Metallic Gradients Overlay */}
      {texture.gradientType === 'gold' && (
        <div className="absolute inset-0 gradient-gold opacity-40 mix-blend-overlay" />
      )}
      {texture.gradientType === 'silver' && (
        <div className="absolute inset-0 gradient-silver opacity-40 mix-blend-soft-light" />
      )}

      {/* Interactive Shine Layer */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${coords.x}% ${coords.y}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
        }}
      />

      {/* Grain / Texture Noise */}
      <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay texture-noise" />

      {/* Info Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
        <h3 className="text-white font-display text-xl italic font-bold tracking-tight">
          {texture.name}
        </h3>
        <p className="text-slate-300 text-[10px] uppercase tracking-[0.2em] font-medium leading-none mt-1">
          Active Texture Profile
        </p>
      </div>
    </div>
  );
};

export default TexturePreview;
