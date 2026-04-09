import React, { useState, useEffect } from 'react';
import { Upload, CheckCircle, AlertCircle, Lock, Trash2, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (isAuthenticated) {
      const storedMessages = JSON.parse(localStorage.getItem('contact_messages')) || [];
      setMessages(storedMessages);
    }
  }, [isAuthenticated]);

  const handleDeleteMessage = (id) => {
    const updatedMessages = messages.filter(msg => msg.id !== id);
    setMessages(updatedMessages);
    localStorage.setItem('contact_messages', JSON.stringify(updatedMessages));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      // Cryptographic hashing so password isn't visible in plain text source code
      const msgUint8 = new TextEncoder().encode(password);
      const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

      // Compare with SHA-256 hash of 'admin123'
      if (hashHex === '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa82b8c33f20d6f6e') {
        setIsAuthenticated(true);
        setStatus({ type: '', msg: '' });
      } else {
        setStatus({ type: 'error', msg: 'Incorrect password.' });
      }
    } catch (err) {
      setStatus({ type: 'error', msg: 'Authentication error.' });
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setStatus({ type: 'error', msg: 'Please select a file first.' });
      return;
    }

    if (file.type !== 'application/pdf') {
       setStatus({ type: 'error', msg: 'Please select a valid PDF file.' });
       return;
    }

    setLoading(true);
    setStatus({ type: '', msg: '' });

    try {
      const reader = new FileReader();

      reader.onload = (event) => {
        const base64String = event.target.result;
        
        try {
          localStorage.setItem('uploaded_cv_name', file.name);
          localStorage.setItem('uploaded_cv_data', base64String);
          setStatus({ type: 'success', msg: 'CV saved locally in your browser successfully!' });
          setFile(null);
        } catch (storageError) {
          console.error(storageError);
          if (storageError.name === 'QuotaExceededError') {
             setStatus({ type: 'error', msg: 'File too large for browser local storage. Try a smaller PDF.' });
          } else {
             setStatus({ type: 'error', msg: 'Failed to save CV.' });
          }
        } finally {
          setLoading(false);
        }
      };

      reader.onerror = () => {
        setStatus({ type: 'error', msg: 'Failed to read file.' });
        setLoading(false);
      };

      reader.readAsDataURL(file);
    } catch (error) {
      console.error(error);
      setStatus({ type: 'error', msg: 'Failed to process CV.' });
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <Link to="/" className="text-blue-400 mb-8 hover:underline">← Back to Portfolio</Link>
        <div className="glass-card w-full max-w-md p-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center flex items-center justify-center gap-2">
            <Lock className="w-6 h-6" /> Admin Login
          </h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="Enter password"
              />
            </div>
            {status.msg && (
              <div className={`flex items-center gap-2 p-3 rounded-lg text-sm ${status.type === 'error' ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'}`}>
                {status.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
                {status.msg}
              </div>
            )}
            <button 
              type="submit" 
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <Link to="/" className="text-blue-400 mb-8 hover:underline">← Back to Portfolio</Link>
      
      <div className="glass-card w-full max-w-md p-8">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Admin Panel</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-slate-300 mb-2">Upload CV (PDF)</h3>
            <p className="text-sm text-slate-500 mb-4">Upload your latest resume here. It will be saved locally in this browser for download.</p>

            <form onSubmit={handleUpload} className="space-y-4">
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-700 border-dashed rounded-lg cursor-pointer bg-slate-900/50 hover:bg-slate-800/50 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 text-slate-400 mb-2" />
                    <p className="mb-2 text-sm text-slate-400">
                      <span className="font-semibold">{file ? file.name : "Click to select"}</span> or drag and drop
                    </p>
                    <p className="text-xs text-slate-500">PDF only (Max ~5MB for LocalStorage)</p>
                  </div>
                  <input type="file" className="hidden" accept=".pdf" onChange={handleFileChange} />
                </label>
              </div>
              
              {status.msg && (
                <div className={`flex items-center gap-2 p-3 rounded-lg text-sm ${status.type === 'error' ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'}`}>
                  {status.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
                  {status.msg}
                </div>
              )}

              <button 
                type="submit" 
                disabled={loading || !file}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Saving...' : 'Save CV'}
              </button>
            </form>
          </div>

          <div className="pt-6 border-t border-slate-800">
            <h3 className="text-lg font-medium text-slate-300 mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-400" />
              Contact Inbox
            </h3>
            
            {messages.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-4">No messages yet.</p>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                {messages.map((msg) => (
                  <div key={msg.id} className="bg-slate-900/80 rounded-lg p-4 border border-slate-700/50">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium text-white">{msg.name}</h4>
                        <a href={`mailto:${msg.email}`} className="text-sm text-blue-400 hover:underline">{msg.email}</a>
                      </div>
                      <button 
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="text-slate-500 hover:text-red-400 transition-colors tooltip-trigger"
                        title="Delete Message"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-sm text-slate-300 mt-2 whitespace-pre-wrap">{msg.message}</p>
                    <p className="text-xs text-slate-500 mt-3 text-right">{msg.date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
