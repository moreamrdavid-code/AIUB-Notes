
import React from 'react';
import { AppSettings } from '../types';

interface DeveloperInfoProps {
  settings: AppSettings;
}

const DeveloperInfo: React.FC<DeveloperInfoProps> = ({ settings }) => {
  return (
    <div className="max-w-2xl mx-auto py-12 text-center animate-fadeIn">
      <div className="bg-white p-12 rounded-[3.5rem] border-2 border-slate-50 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-blue-700 to-sky-500"></div>
        
        <div className="relative mb-8">
          <div className="w-32 h-32 bg-slate-100 rounded-[2.5rem] flex items-center justify-center text-5xl mx-auto shadow-xl border-4 border-white overflow-hidden">
            {settings.developerProfilePicUrl ? (
              <img src={settings.developerProfilePicUrl} alt={settings.developerName} className="w-full h-full object-cover" />
            ) : (
              <i className="fas fa-user-graduate text-blue-700"></i>
            )}
          </div>
          <div className="absolute bottom-0 right-1/2 translate-x-12 translate-y-2 bg-green-500 w-6 h-6 rounded-full border-4 border-white shadow-sm"></div>
        </div>

        <h2 className="text-4xl font-black text-slate-800 mb-6">{settings.developerName}</h2>
        
        <div className="bg-blue-50/50 py-8 px-6 rounded-3xl border border-blue-100 inline-block w-full">
          <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Lead Developer</p>
          <p className="text-xl font-bold text-blue-800 mb-4">
            {settings.developerDept}
          </p>
          <div className="w-12 h-1 bg-blue-200 mx-auto mb-4 rounded-full"></div>
          <p className="text-slate-500 font-medium leading-relaxed">
            {settings.developerBio}
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-50 grid grid-cols-3 gap-4">
          <div className="p-4 bg-slate-50 rounded-2xl hover:bg-blue-50 transition-colors cursor-pointer group">
            <i className="fab fa-facebook text-xl text-slate-400 group-hover:text-blue-600"></i>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl hover:bg-blue-50 transition-colors cursor-pointer group">
            <i className="fab fa-linkedin text-xl text-slate-400 group-hover:text-blue-700"></i>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl hover:bg-blue-50 transition-colors cursor-pointer group">
            <i className="fas fa-envelope text-xl text-slate-400 group-hover:text-red-500"></i>
          </div>
        </div>

        <p className="mt-8 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Verified AIUB Developer Identity</p>
      </div>
    </div>
  );
};

export default DeveloperInfo;
