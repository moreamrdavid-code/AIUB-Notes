
import React, { useState } from 'react';
import { Note } from '../types';
import { SCRIPT_URL } from '../App';

interface SubmitNotesProps {
  onSubmit: (note: Note) => void;
}

const SubmitNotes: React.FC<SubmitNotesProps> = ({ onSubmit }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    courseCode: '',
    courseName: '',
    teacherName: '',
    submittedBy: '',
    department: 'BBA'
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = error => reject(error);
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      alert("Please attach a file first!");
      return;
    }

    setIsUploading(true);
    try {
      const base64Data = await toBase64(selectedFile);
      
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'upload',
          base64: base64Data,
          fileName: selectedFile.name,
          mimeType: selectedFile.type,
          ...formData
        }),
      });

      const result = await response.json();

      if (result.status === 'success') {
        const newNote: Note = {
          id: result.id,
          ...formData,
          fileName: selectedFile.name,
          fileType: selectedFile.type,
          fileUrl: result.url,
          timestamp: Date.now()
        };
        onSubmit(newNote);
        alert("Success! Your notes are now available to everyone at AIUB.");
      } else {
        throw new Error(result.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert("Something went wrong. Please check your internet connection and try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white border-2 border-slate-50 shadow-2xl rounded-[3rem] overflow-hidden animate-fadeIn mb-20">
      <div className="bg-slate-900 py-16 px-10 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-600/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 rounded-full border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-6">
          <i className="fas fa-cloud-upload-alt"></i>
          Secure Global Submission
        </div>
        <h2 className="text-4xl font-black mb-4">Share Academic Assets</h2>
        <p className="opacity-60 font-bold text-sm uppercase tracking-wider">Help your fellow students by providing high-quality resources.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Course Code</label>
            <input 
              required
              type="text"
              placeholder="e.g. CSC 1101"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-bold placeholder:text-slate-300"
              value={formData.courseCode}
              onChange={(e) => setFormData({...formData, courseCode: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Course Name</label>
            <input 
              required
              type="text"
              placeholder="e.g. Accounting 1"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-bold placeholder:text-slate-300"
              value={formData.courseName}
              onChange={(e) => setFormData({...formData, courseName: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Faculty Name</label>
          <input 
            required
            type="text"
            placeholder="Full Name of Teacher"
            className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-bold placeholder:text-slate-300"
            value={formData.teacherName}
            onChange={(e) => setFormData({...formData, teacherName: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Name</label>
            <input 
              required
              type="text"
              placeholder="Your Full Name"
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-bold placeholder:text-slate-300"
              value={formData.submittedBy}
              onChange={(e) => setFormData({...formData, submittedBy: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department</label>
            <select 
              className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-bold"
              value={formData.department}
              onChange={(e) => setFormData({...formData, department: e.target.value})}
            >
              <option value="BBA">BBA</option>
              <option value="CSE">CSE</option>
              <option value="EEE">EEE</option>
              <option value="Architecture">Architecture</option>
              <option value="English">English</option>
              <option value="Pharmacy">Pharmacy</option>
              <option value="LLB">LLB</option>
              <option value="Economics">Economics</option>
              <option value="IPE">IPE</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="p-12 bg-slate-50 rounded-[3rem] border-4 border-dotted border-slate-200 text-center group hover:bg-blue-50/50 hover:border-blue-200 transition-all cursor-pointer relative">
          <i className="fas fa-file-pdf text-5xl text-slate-300 mb-4 group-hover:text-blue-500 group-hover:scale-110 transition-all"></i>
          <p className="text-xs font-black text-slate-400 mb-8 uppercase tracking-[0.2em]">Select PDF, PPT or Image</p>
          <input 
            required
            type="file"
            onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          {selectedFile ? (
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-2xl font-black text-sm shadow-lg animate-fadeIn">
              <i className="fas fa-check-circle"></i>
              <span>{selectedFile.name} READY</span>
            </div>
          ) : (
            <div className="inline-block px-10 py-3 border-2 border-slate-300 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-widest group-hover:border-blue-500 group-hover:text-blue-500 transition-colors">
              Browse Files
            </div>
          )}
        </div>

        <button 
          type="submit"
          disabled={isUploading}
          className={`w-full py-6 rounded-2xl font-black text-lg shadow-2xl transition-all flex items-center justify-center gap-3 ${isUploading ? 'bg-slate-300 cursor-not-allowed text-slate-500' : 'bg-blue-700 hover:bg-blue-800 text-white shadow-blue-100 hover:-translate-y-1 active:scale-95'}`}
        >
          {isUploading ? (
            <><i className="fas fa-circle-notch animate-spin"></i> সাবমিট হচ্ছে</>
          ) : (
            <><i className="fas fa-paper-plane"></i> Submit</>
          )}
        </button>
      </form>
    </div>
  );
};

export default SubmitNotes;
