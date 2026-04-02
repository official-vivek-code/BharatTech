import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useVoice } from '../hooks/useVoice';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const { speak } = useVoice();

  const handleLogin = (e) => {
    e.preventDefault();
    speak("Logging in");
    login(email, password);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="bg-surface border-2 border-slate-600 p-8 sm:p-12 rounded-2xl shadow-2xl w-full max-w-md">
        <h1 className="text-4xl font-bold text-white mb-8 text-center" tabIndex="0" onFocus={() => speak("Login to Voko")}>
          Login to Voko
        </h1>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xl text-white mb-2" htmlFor="email">Email</label>
            <input 
              id="email"
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => speak("Enter your email address")}
              className="w-full bg-slate-800 text-white text-xl p-4 rounded-xl border border-slate-600 focus:outline-none focus:ring-4 focus:ring-focus"
              required
            />
          </div>
          
          <div>
            <label className="block text-xl text-white mb-2" htmlFor="password">Password</label>
            <input 
              id="password"
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => speak("Enter your password")}
              className="w-full bg-slate-800 text-white text-xl p-4 rounded-xl border border-slate-600 focus:outline-none focus:ring-4 focus:ring-focus"
              required
            />
          </div>

          <button 
            type="submit"
            onFocus={() => speak("Login Button")}
            className="w-full bg-primary text-white text-2xl font-bold py-4 rounded-xl mt-4 hover:bg-primary-dark focus:outline-none focus:ring-4 focus:ring-focus"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
