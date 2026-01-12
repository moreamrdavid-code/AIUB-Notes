
import React from 'react';
import { AppSettings } from '../types';

interface HeroProps {
  settings: AppSettings;
  onFindClick: () => void;
  onSubmitClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ settings, onFindClick, onSubmitClick }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fadeIn">
      <img 
        src={settings.logoUrl} 
        alt="Logo" 
        className="w-24 h-24 mb-6 rounded-2xl shadow-lg border-2 border-blue-50"
      />
      <h1 className="text-4xl md:text-6xl font-black text-slate-800 mb-4 tracking-tight">
        {settings.headline}
      </h1>
      <p className="text-slate-500 mb-12 max-w-lg text-lg">
        The ultimate sharing platform for AIUBians to find notes, slides, and academic resources.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl px-4">
        <button 
          onClick={onFindClick}
          className="flex-1 bg-blue-700 hover:bg-blue-800 text-white py-8 px-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all flex flex-col items-center justify-center gap-4 group"
        >
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
            <i className="fas fa-search"></i>
          </div>
          <span className="text-2xl font-bold uppercase tracking-wide">Find Notes</span>
        </button>
        
        <button 
          onClick={onSubmitClick}
          className="flex-1 bg-white border-4 border-blue-700 hover:bg-blue-50 text-blue-700 py-8 px-8 rounded-3xl shadow-lg hover:shadow-xl transition-all flex flex-col items-center justify-center gap-4 group"
        >
          <div className="w-16 h-16 bg-blue-700/10 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
            <i className="fas fa-file-upload"></i>
          </div>
          <span className="text-2xl font-bold uppercase tracking-wide">Submit Notes</span>
        </button>
      </div>
    </div>
  );
};

export default Hero;
