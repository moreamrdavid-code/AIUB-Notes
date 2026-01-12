
import React, { useState } from 'react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'Ridoy676' && password === 'Ridoy@125') {
      onLoginSuccess();
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <div className="bg-white p-10 rounded-3xl border shadow-2xl">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-blue-50 text-blue-700 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-4">
            <i className="fas fa-lock"></i>
          </div>
          <h2 className="text-3xl font-black text-slate-800">Admin Login</h2>
          <p className="text-slate-500">Only authorized access permitted.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700">Username</label>
            <input 
              required
              type="text"
              className="w-full px-4 py-3 rounded-xl border focus:border-blue-500 outline-none transition-all"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-bold text-slate-700">Password</label>
            <input 
              required
              type="password"
              className="w-full px-4 py-3 rounded-xl border focus:border-blue-500 outline-none transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-slate-800 hover:bg-black text-white py-4 rounded-xl font-bold transition-all"
          >
            Access Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
