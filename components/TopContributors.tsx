
import React from 'react';
import { Contributor } from '../types';

interface TopContributorsProps {
  contributors: Contributor[];
}

const TopContributors: React.FC<TopContributorsProps> = ({ contributors }) => {
  return (
    <div className="max-w-2xl mx-auto py-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black text-slate-800 mb-2">Contributor</h2>
        <p className="text-slate-500">Top 10 Students who helped the most.</p>
      </div>

      <div className="bg-white rounded-3xl border shadow-xl overflow-hidden">
        {contributors.length > 0 ? (
          <div className="divide-y">
            {contributors.map((c, index) => (
              <div key={index} className="flex items-center p-6 hover:bg-slate-50 transition-colors">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm mr-6 ${
                  index === 0 ? 'bg-yellow-400 text-white' : 
                  index === 1 ? 'bg-slate-300 text-white' : 
                  index === 2 ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-lg text-slate-800">{c.name}</h3>
                  <p className="text-sm text-slate-500 uppercase tracking-widest">{c.department}</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-blue-700">{c.count}</span>
                  <span className="text-xs font-bold text-slate-400 ml-1">NOTES</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-20 text-center text-slate-400">
            <i className="fas fa-users text-4xl mb-4"></i>
            <p>No contributors yet. Be the first!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopContributors;
