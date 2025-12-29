
import React, { useState, useRef } from 'react';
import Layout from './components/Layout';
import TextureCard from './components/TextureCard';
import TexturePreview from './components/TexturePreview';
import { TEXTURES, TEXTURE_EFFECTS, DESIGN_TIPS } from './constants';
import { TextureID, TextureEffectID, ColorSchemeType, GenerationRequest, GenerationResult } from './types';
import { geminiService } from './services/geminiService';

const COLOR_SCHEMES: ColorSchemeType[] = ['Monochromatic', 'Analogous', 'Complementary', 'Triadic'];

const App: React.FC = () => {
  const [selectedTextureId, setSelectedTextureId] = useState<TextureID>(TEXTURES[0].id);
  const [selectedEffectId, setSelectedEffectId] = useState<TextureEffectID>('organic');
  const [colorScheme, setColorScheme] = useState<ColorSchemeType>('Analogous');
  const [baseColor, setBaseColor] = useState('#4f46e5');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<GenerationResult[]>([]);
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const [showTips, setShowTips] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeTexture = TEXTURES.find(t => t.id === selectedTextureId) || TEXTURES[0];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReferenceImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExport = (res: GenerationResult, format: 'png' | 'jpg') => {
    const texture = TEXTURES.find(t => t.id === res.textureId) || TEXTURES[0];
    
    if (res.type === 'image') {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          if (format === 'jpg') {
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          }
          ctx.drawImage(img, 0, 0);
          const dataUrl = canvas.toDataURL(format === 'png' ? 'image/png' : 'image/jpeg', 0.95);
          const link = document.createElement('a');
          link.download = `texture-studio-${res.id}.${format}`;
          link.href = dataUrl;
          link.click();
        }
      };
      img.src = res.content;
    } else {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 1024;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        texture.colors.forEach((c, i) => {
          grad.addColorStop(i / (texture.colors.length - 1), c);
        });
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.fillRect(40, 40, canvas.width - 80, canvas.height - 80);

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 32px Playfair Display, serif';
        ctx.textAlign = 'center';
        ctx.fillText("TEXTURE STUDIO AI", canvas.width / 2, 120);
        
        ctx.font = '24px Inter, sans-serif';
        ctx.textAlign = 'left';
        
        const maxWidth = canvas.width - 160;
        const lineHeight = 34;
        const x = 80;
        let y = 180;
        
        const words = res.content.split(/\s+/);
        let line = '';

        for (let n = 0; n < words.length; n++) {
          const testLine = line + words[n] + ' ';
          const metrics = ctx.measureText(testLine);
          if (metrics.width > maxWidth && n > 0) {
            ctx.fillText(line, x, y);
            line = words[n] + ' ';
            y += lineHeight;
          } else {
            line = testLine;
          }
        }
        ctx.fillText(line, x, y);

        const dataUrl = canvas.toDataURL(format === 'png' ? 'image/png' : 'image/jpeg', 0.95);
        const link = document.createElement('a');
        link.download = `texture-text-${res.id}.${format}`;
        link.href = dataUrl;
        link.click();
      }
    }
  };

  const generate = async (type: 'text' | 'image') => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    
    try {
      const request: GenerationRequest = {
        type,
        prompt,
        textureId: selectedTextureId,
        effectId: selectedEffectId,
        colorScheme,
        baseColor,
        referenceImage: referenceImage || undefined
      };

      let content = '';
      if (type === 'text') {
        content = await geminiService.generateText(request);
      } else {
        content = await geminiService.generateImage(request);
      }

      const newResult: GenerationResult = {
        id: Math.random().toString(36).substr(2, 9),
        type,
        content,
        timestamp: Date.now(),
        textureId: selectedTextureId,
        effectId: selectedEffectId
      };

      setResults(prev => [newResult, ...prev]);
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Something went wrong during generation.");
    } finally {
      setIsGenerating(false);
    }
  };

  const sidebarContent = (
    <div className="space-y-6 pb-20">
      <section>
        <label className="block text-xs font-semibold uppercase text-slate-400 mb-3 tracking-wider">
          Style Preview
        </label>
        <TexturePreview texture={activeTexture} />
      </section>

      <section>
        <label className="block text-xs font-semibold uppercase text-slate-400 mb-3 tracking-wider flex justify-between">
          1. Perfil de Textura
          <span className="text-[10px] text-blue-400 font-normal normal-case">24 Variantes</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {TEXTURES.map(texture => (
            <TextureCard
              key={texture.id}
              texture={texture}
              isSelected={selectedTextureId === texture.id}
              onSelect={(id) => setSelectedTextureId(id as TextureID)}
            />
          ))}
        </div>
      </section>

      <section>
        <label className="block text-xs font-semibold uppercase text-slate-400 mb-3 tracking-wider">
          2. Tipo de Efecto
        </label>
        <div className="grid grid-cols-3 gap-2">
          {TEXTURE_EFFECTS.map(effect => (
            <button
              key={effect.id}
              onClick={() => setSelectedEffectId(effect.id)}
              className={`p-2 rounded-lg border transition-all flex flex-col items-center justify-center gap-1 group ${
                selectedEffectId === effect.id 
                ? 'bg-blue-600/20 border-blue-500/50 ring-1 ring-blue-500' 
                : 'bg-slate-800/40 border-slate-700/50 hover:border-slate-600'
              }`}
            >
              <span className="text-xl">{effect.icon}</span>
              <span className={`text-[9px] font-bold uppercase tracking-tight ${selectedEffectId === effect.id ? 'text-blue-400' : 'text-slate-400'}`}>
                {effect.name}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-slate-500 italic leading-tight">
          {TEXTURE_EFFECTS.find(e => e.id === selectedEffectId)?.description}
        </p>
      </section>

      <section className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/30">
        <label className="block text-xs font-semibold uppercase text-slate-400 mb-3 tracking-wider flex items-center gap-2">
          <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM16.364 16.364a1 1 0 01-1.414 0l-.707-.707a1 1 0 011.414-1.414l.707.707a1 1 0 010 1.414zM4.343 16.364a1 1 0 001.414 0l.707-.707a1 1 0 00-1.414-1.414l-.707.707a1 1 0 000 1.414z"/></svg>
          Inteligencia de Diseño
        </label>
        <button 
          onClick={() => setShowTips(!showTips)}
          className="text-[10px] text-blue-400 hover:underline mb-2 block"
        >
          {showTips ? 'Ocultar Teoría' : 'Ver Teoría Aplicada'}
        </button>
        {showTips && (
          <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
            {DESIGN_TIPS.map((tip, i) => (
              <div key={i}>
                <p className="text-[10px] font-bold text-slate-300 uppercase">{tip.title}</p>
                <p className="text-[10px] text-slate-500 leading-tight">{tip.content}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <label className="block text-xs font-semibold uppercase text-slate-400 mb-3 tracking-wider">
          3. Teoría del Color
        </label>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <input 
              type="color" 
              value={baseColor}
              onChange={(e) => setBaseColor(e.target.value)}
              className="w-10 h-10 rounded bg-transparent cursor-pointer border-none"
            />
            <div className="flex flex-col">
              <span className="text-sm text-slate-300 font-mono uppercase leading-none">{baseColor}</span>
              <span className="text-[9px] text-slate-500 uppercase mt-1">Color Base / Ancla</span>
            </div>
          </div>
          <select
            value={colorScheme}
            onChange={(e) => setColorScheme(e.target.value as ColorSchemeType)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 outline-none focus:ring-1 focus:ring-blue-500"
          >
            {COLOR_SCHEMES.map(scheme => (
              <option key={scheme} value={scheme}>{scheme}</option>
            ))}
          </select>
        </div>
      </section>

      <section>
        <label className="block text-xs font-semibold uppercase text-slate-400 mb-3 tracking-wider">
          4. Mensaje y Modelo
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ej: Una ciudad futurista, un logotipo de café..."
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 h-24 resize-none outline-none focus:ring-1 focus:ring-blue-500 mb-3"
        />
        
        <div className="space-y-2">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="w-full bg-slate-700 hover:bg-slate-600 text-xs text-slate-300 py-2 rounded border border-dashed border-slate-500 flex items-center justify-center gap-2 transition-all hover:border-slate-400"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {referenceImage ? 'Modelo Cargado' : 'Subir Imagen / Modelo'}
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          {referenceImage && (
            <div className="relative group">
              <img src={referenceImage} alt="Ref" className="w-full h-24 object-cover rounded-lg border border-slate-700 shadow-lg" />
              <button 
                onClick={() => setReferenceImage(null)}
                className="absolute top-1 right-1 bg-red-500/90 hover:bg-red-500 rounded-full p-1 text-white shadow-lg transition-colors"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="flex gap-2 sticky bottom-0 pt-4 bg-[#1e293b] border-t border-slate-800">
        <button
          disabled={isGenerating || !prompt}
          onClick={() => generate('text')}
          className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:text-indigo-300 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-indigo-900/20 text-xs uppercase tracking-widest"
        >
          {isGenerating ? '...' : 'Generar Texto'}
        </button>
        <button
          disabled={isGenerating || !prompt}
          onClick={() => generate('image')}
          className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:text-blue-300 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-blue-900/20 text-xs uppercase tracking-widest"
        >
          {isGenerating ? '...' : 'Generar Imagen'}
        </button>
      </div>
    </div>
  );

  return (
    <Layout sidebarContent={sidebarContent}>
      {results.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-6">
          <div className="w-32 h-32 rounded-3xl bg-slate-800/40 flex items-center justify-center border border-slate-700/50 shadow-inner group">
            <svg className="w-16 h-16 text-slate-700 group-hover:text-blue-500/50 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div className="text-center max-w-md space-y-3 px-6">
            <h2 className="font-display italic text-3xl text-slate-200">The Texture Studio AI</h2>
            <p className="text-sm leading-relaxed text-slate-400">
              Desarrolla textos e imágenes con texturas avanzadas. Utiliza teoría del color profesional, gradientes metálicos y modelos de referencia para crear piezas de diseño únicas.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-16 pb-32 max-w-5xl mx-auto">
          {results.map((res) => (
            <div key={res.id} className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="flex items-center justify-between mb-6 px-4">
                <div className="flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-slate-800 rounded-lg text-[11px] font-bold uppercase tracking-widest text-slate-300 border border-slate-700">
                      {res.type === 'text' ? 'Conceptual Typography' : 'Advanced Digital Art'}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">ID: {res.id}</span>
                  </div>
                  <p className="text-[10px] text-blue-400 mt-2 font-bold uppercase tracking-widest">
                    {res.effectId} × {res.textureId.replace('-', ' ')}
                  </p>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => handleExport(res, 'png')} className="group flex flex-col items-center gap-1">
                    <div className="p-2 bg-slate-800/50 rounded-lg border border-slate-700 group-hover:border-blue-500/50 transition-colors">
                      <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                    </div>
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest group-hover:text-slate-300">PNG</span>
                  </button>
                  <button onClick={() => handleExport(res, 'jpg')} className="group flex flex-col items-center gap-1">
                    <div className="p-2 bg-slate-800/50 rounded-lg border border-slate-700 group-hover:border-indigo-500/50 transition-colors">
                      <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                    </div>
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest group-hover:text-slate-300">JPG</span>
                  </button>
                </div>
              </div>

              <div className="bg-slate-800/20 rounded-3xl border border-slate-700/30 overflow-hidden backdrop-blur-md shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] group">
                {res.type === 'image' ? (
                  <div className="relative">
                    <img src={res.content} alt="Generated creation" className="w-full aspect-square object-contain bg-black/40 transition-transform duration-700 group-hover:scale-[1.01]" />
                    <div className="absolute inset-0 pointer-events-none border-[1px] border-white/5 rounded-3xl"></div>
                  </div>
                ) : (
                  <div className="p-12 prose prose-invert max-w-none">
                    <div className="text-xl text-slate-100 leading-relaxed font-light tracking-wide first-letter:text-5xl first-letter:font-display first-letter:italic first-letter:mr-3 first-letter:float-left first-letter:text-blue-400">
                      {res.content}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default App;
