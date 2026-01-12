import React, { useState } from 'react';
import { Note, AppSettings } from '../types';

interface AdminPanelProps {
  notes: Note[];
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => Promise<void>;
  onDeleteNote: (id: string) => Promise<void>;
  onEditNote: (note: Note) => Promise<void>;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  notes, 
  settings, 
  onUpdateSettings, 
  onDeleteNote,
  onEditNote 
}) => {
  const [activeTab, setActiveTab] = useState<'content' | 'settings' | 'status'>('content');
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleConfirmDelete = async () => {
    if (!confirmDeleteId) return;
    const id = confirmDeleteId;
    setConfirmDeleteId(null);
    setDeletingId(id);
    try {
      await onDeleteNote(id);
    } catch (error) {
      alert("Cloud Sync failed.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveSettings = async () => {
    setIsSyncing(true);
    try {
      await onUpdateSettings(settings);
      alert("Logo & Headline updated worldwide!");
    } catch (e) {
      alert("Sync failed.");
    } finally {
      setIsSyncing(false);
    }
  };

  const handleUpdateNote = async () => {
    if (!editingNote) return;
    setIsSyncing(true);
    try {
      await onEditNote(editingNote);
      setEditingNote(null);
    } catch (e) {
      alert("Edit failed.");
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-800 flex items-center gap-3">
            <i className="fas fa-shield-alt text-sky-600"></i>
            Control Center
          </h2>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1">Management Console • Cloud Sync Active</p>
        </div>
        <div className="bg-slate-100 p-2 rounded-2xl flex flex-wrap gap-1 shadow-inner">
          <button onClick={() => setActiveTab('content')} className={`px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'content' ? 'bg-white shadow-md text-sky-600' : 'text-slate-500 hover:text-slate-800'}`}>Repository</button>
          <button onClick={() => setActiveTab('settings')} className={`px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'settings' ? 'bg-white shadow-md text-sky-600' : 'text-slate-500 hover:text-slate-800'}`}>Branding</button>
          <button onClick={() => setActiveTab('status')} className={`px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${activeTab === 'status' ? 'bg-white shadow-md text-sky-600' : 'text-slate-500 hover:text-slate-800'}`}>Platform Status</button>
        </div>
      </div>

      {activeTab === 'content' && (
        <div className="space-y-6">
          <div className="grid gap-4">
            {notes.map((note) => (
              <div key={note.id} className="bg-white border-2 border-slate-50 rounded-[2rem] p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center hover:border-sky-200 transition-all group">
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-4 py-1.5 bg-sky-50 text-[10px] font-black text-sky-700 rounded-lg uppercase">{note.courseCode}</span>
                    <h3 className="font-black text-xl text-slate-800">{note.courseName}</h3>
                  </div>
                  <div className="text-xs text-slate-400 font-bold">Faculty: {note.teacherName}</div>
                </div>
                <div className="flex gap-3 mt-6 md:mt-0">
                  <button onClick={() => setEditingNote(note)} className="px-6 py-3 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl text-xs font-black uppercase">Edit</button>
                  <button 
                    disabled={deletingId === note.id} 
                    onClick={() => setConfirmDeleteId(note.id)} 
                    className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${deletingId === note.id ? 'bg-slate-100 text-slate-400 animate-pulse' : 'bg-red-50 hover:bg-red-500 hover:text-white text-red-600'}`}
                  >
                    {deletingId === note.id ? 'Removing...' : 'Remove'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="max-w-xl bg-white p-12 border-2 border-slate-50 rounded-[3.5rem] shadow-2xl mx-auto space-y-10">
          <div className="space-y-8">
             <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-600 uppercase tracking-widest">Headline</label>
                <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-sky-500 outline-none font-bold" value={settings.headline} onChange={(e) => onUpdateSettings({...settings, headline: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-600 uppercase tracking-widest">Logo URL (Worldwide)</label>
                <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-sky-500 outline-none font-bold" value={settings.logoUrl} onChange={(e) => onUpdateSettings({...settings, logoUrl: e.target.value})} />
              </div>
              <button 
                onClick={handleSaveSettings}
                disabled={isSyncing}
                className="w-full bg-sky-600 text-white py-6 rounded-2xl font-black uppercase text-sm shadow-xl hover:bg-sky-700 transition-all disabled:opacity-50"
              >
                {isSyncing ? 'Syncing Worldwide...' : 'Save All Changes Globally'}
              </button>
          </div>
        </div>
      )}

      {activeTab === 'status' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-10 rounded-[3rem] border-2 border-slate-50 shadow-xl text-center">
             <div className="text-4xl text-sky-600 font-black mb-2">{notes.length}</div>
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Resources</div>
          </div>
          <div className="bg-white p-10 rounded-[3rem] border-2 border-slate-50 shadow-xl text-center">
             <div className="text-4xl text-green-500 font-black mb-2">ONLINE</div>
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Database Sync</div>
          </div>
        </div>
      )}

      {editingNote && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-[3.5rem] max-w-lg w-full p-12 shadow-2xl animate-fadeIn">
            <h3 className="text-3xl font-black mb-10 text-slate-800 text-center">Update Resource</h3>
            <div className="space-y-6">
              <input className="w-full p-5 bg-slate-50 rounded-2xl outline-none font-black" value={editingNote.courseCode} onChange={(e) => setEditingNote({...editingNote, courseCode: e.target.value})} placeholder="Course Code" />
              <input className="w-full p-5 bg-slate-50 rounded-2xl outline-none font-black" value={editingNote.courseName} onChange={(e) => setEditingNote({...editingNote, courseName: e.target.value})} placeholder="Course Name" />
            </div>
            <div className="flex gap-4 mt-12">
              <button onClick={() => setEditingNote(null)} className="flex-1 py-5 bg-slate-100 rounded-2xl font-black text-xs text-slate-400">Discard</button>
              <button disabled={isSyncing} onClick={handleUpdateNote} className="flex-1 py-5 bg-sky-600 text-white rounded-2xl font-black text-xs">
                {isSyncing ? 'Syncing...' : 'Update'}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDeleteId && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[110] flex items-center justify-center p-6">
          <div className="bg-white rounded-[3rem] max-w-md w-full p-10 shadow-2xl animate-fadeIn text-center">
            <h3 className="text-2xl font-black text-slate-800 mb-4">Confirm Worldwide Deletion</h3>
            <p className="text-slate-500 font-medium mb-8">This will permanently remove the file for everyone at AIUB.</p>
            <div className="flex gap-4">
              <button onClick={() => setConfirmDeleteId(null)} className="flex-1 py-4 bg-slate-100 rounded-2xl font-black text-[10px]">Cancel</button>
              <button onClick={handleConfirmDelete} className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-black text-[10px]">Delete Everywhere</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;