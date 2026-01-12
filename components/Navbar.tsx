
import React from 'react';
import { ViewMode } from '../types';

interface NavbarProps {
  setView: (view: ViewMode) => void;
}

const Navbar: React.FC<NavbarProps> = ({ setView }) => {
  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="text-2xl font-bold text-blue-800 cursor-pointer flex items-center gap-2"
          onClick={() => setView(ViewMode.HOME)}
        >
          <i className="fas fa-graduation-cap"></i>
          <span>AIUB Notes</span>
        </div>
        
        <div className="flex gap-4 md:gap-8">
          <button 
            onClick={() => setView(ViewMode.DEVELOPER)}
            className="text-slate-600 hover:text-blue-700 transition-colors flex items-center gap-1 text-sm font-medium"
          >
            <i className="fas fa-code"></i>
            <span className="hidden sm:inline">Developer</span>
          </button>
          
          <button 
            onClick={() => setView(ViewMode.ADMIN_LOGIN)}
            className="text-slate-600 hover:text-blue-700 transition-colors flex items-center gap-1 text-sm font-medium"
          >
            <i className="fas fa-user-shield"></i>
            <span className="hidden sm:inline">Admin Login</span>
          </button>
          
          <button 
            onClick={() => setView(ViewMode.CONTRIBUTORS)}
            className="text-slate-600 hover:text-blue-700 transition-colors flex items-center gap-1 text-sm font-medium"
          >
            <i className="fas fa-award"></i>
            <span className="hidden sm:inline">Top Contributor</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
