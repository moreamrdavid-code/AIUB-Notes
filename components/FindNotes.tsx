
import React, { useState, useEffect } from 'react';
import { Note } from '../types';

interface FindNotesProps {
  notes: Note[];
  aiSuggestions: string[];
  onAISearch: (query: string) => void;
  isAISearching: boolean;
}

const FindNotes: React.FC<FindNotesProps> = ({ notes, aiSuggestions, onAISearch, isAISearching }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // debounce AI search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.length > 2) {
        onAISearch(searchTerm);
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredNotes = notes.filter(n => 
    n.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    const aIsSuggested = aiSuggestions.includes(a.id);
    const bIsSuggested = aiSuggestions.includes(b.id);
    if (aIsSuggested && !bIsSuggested) return -1;
    if (!aIsSuggested && bIsSuggested) return 1;
    return 0;
  });

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      <div className="mb-12 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-4 text-slate-900 tracking-tight">Academic Explorer</h2>
        <p className="text-slate-500 mb-10 font-medium">Instantly locate slides, notes, and faculty resources with AI assistance.</p>
        
        <div className="relative group max-w-2xl mx-auto mb-6">
          <div className={`absolute left-5 top-1/2 -translate-y-1/2 text-xl transition-all duration-300 ${isAISearching ? 'text-blue-500' : 'text-slate-300'}`}>
            {isAISearching ? (
              <i className="fas fa-circle-notch animate-spin"></i>
            ) : (
              <i className="fas fa-search group-focus-within:text-blue-600"></i>
            )}
          </div>
          <input 
            type="text"
            placeholder="Search by Course Code, Teacher, or Subject..."
            className="w-full pl-14 pr-6 py-6 rounded-3xl border-2 border-slate-100 bg-white focus:border-blue-500 focus:ring-8 focus:ring-blue-50 focus:outline-none shadow-xl hover:shadow-2xl transition-all font-bold text-lg placeholder:text-slate-300 placeholder:font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {isAISearching && (
            <div className="absolute right-6 top-1/2 -translate-y-1/2">
              <span className="text-[9px] font-black text-blue-500 uppercase tracking-tighter bg-blue-50 px-2 py-1 rounded-md">Gemini AI Thinking...</span>
            </div>
          )}
        </div>
        <div className="flex justify-center items-center gap-3">
           <span className="h-px w-8 bg-slate-200"></span>
           <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">AIUB Global Academic Repository</p>
           <span className="h-px w-8 bg-slate-200"></span>
        </div>
      </div>

      <div className="grid gap-6">
        {sortedNotes.length > 0 ? (
          sortedNotes.map(note => {
            const isSuggested = aiSuggestions.includes(note.id);
            return (
              <div 
                key={note.id} 
                className={`bg-white border-2 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 group relative overflow-hidden ${isSuggested ? 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-50'}`}
              >
                {isSuggested && (
                  <div className="absolute top-0 right-0 px-5 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-bl-2xl shadow-lg">
                    AI Recommended
                  </div>
                )}
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-tight transition-colors ${isSuggested ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                      {note.courseCode}
                    </span>
                    <h3 className="text-2xl font-black text-slate-800 group-hover:text-blue-700 transition-colors">{note.courseName}</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 text-sm">
                    <div className="flex items-center gap-3 text-slate-500 font-bold">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-400">
                        <i className="fas fa-chalkboard-teacher"></i>
                      </div>
                      <span className="truncate">Faculty: <span className="text-slate-800">{note.teacherName}</span></span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 font-bold">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-400">
                        <i className="fas fa-user-edit"></i>
                      </div>
                      <span className="truncate">Shared by: <span className="text-slate-800">{note.submittedBy}</span></span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 font-bold">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500">
                        <i className="fas fa-university"></i>
                      </div>
                      <span className="truncate">Dept: <span className="text-slate-800">{note.department}</span></span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400 font-medium">
                      <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-300">
                        <i className="fas fa-calendar-alt"></i>
                      </div>
                      <span>{new Date(note.timestamp).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-4 w-full sm:w-auto">
                  <a 
                    href={note.fileUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-3 bg-slate-900 hover:bg-black text-white px-10 py-5 rounded-2xl font-black transition-all shadow-xl hover:-translate-y-1 active:scale-95 group/btn"
                  >
                    <i className="fas fa-cloud-download-alt text-lg group-hover/btn:animate-bounce"></i>
                    <span className="uppercase text-xs tracking-widest">Access File</span>
                  </a>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-40 bg-slate-50 rounded-[4rem] border-4 border-dashed border-slate-200">
            <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center text-5xl text-slate-100 mx-auto mb-8 shadow-inner border border-slate-100">
              <i className="fas fa-folder-open"></i>
            </div>
            <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-sm mb-2">No matching resources found</p>
            <p className="text-slate-300 text-xs font-bold px-4">Try refining your search or contribute the missing notes!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FindNotes;
