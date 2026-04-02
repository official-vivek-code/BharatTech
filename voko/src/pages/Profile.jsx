import { useAuth } from '../hooks/useAuth';
import { useVoice } from '../hooks/useVoice';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function Profile() {
  const { user, logout } = useAuth();
  const { speak } = useVoice();
  const navigate = useNavigate();

  useEffect(() => {
    speak("Your Profile");
  }, [speak]);

  const handleLogout = () => {
    speak("Logging out");
    logout();
    navigate('/');
  };

  return (
    <div className="py-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-white mb-8" tabIndex="0" onFocus={() => speak("Your Profile")}>
        Profile
      </h1>
      
      <div className="bg-surface border-2 border-slate-600 p-8 rounded-2xl w-full max-w-lg text-center">
        <div className="w-32 h-32 bg-slate-700 rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-primary">
          <span className="text-5xl font-bold text-white">{user?.name?.charAt(0) || 'U'}</span>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">{user?.name || 'Voko User'}</h2>
        <p className="text-xl text-text-muted mb-8">{user?.email || 'user@example.com'}</p>
        
        <button 
          onClick={handleLogout}
          onFocus={() => speak("Logout button")}
          className="bg-red-600 text-white text-xl font-bold py-4 px-10 rounded-xl hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-focus"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
