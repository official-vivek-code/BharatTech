import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useVoice } from '../hooks/useVoice';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const { speak } = useVoice();
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    const timeGreeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    setGreeting(timeGreeting);
    // Announce dashboard when loaded
    speak(`${timeGreeting}, ${user?.name || 'User'}. You are on the Dashboard.`);
  }, [user, speak]);

  return (
    <div className="py-6">
      <h1 className="text-4xl font-bold text-white mb-8" tabIndex="0" onFocus={() => speak(`${greeting}, ${user?.name || 'User'}`)}>
        {greeting}, {user?.name || 'User'}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <button 
          onClick={() => navigate('/courses')}
          onFocus={() => speak("My Courses. Continue learning.")}
          className="bg-surface border-2 border-slate-600 p-8 rounded-2xl flex flex-col items-center justify-center hover:border-primary focus:outline-none focus:ring-4 focus:ring-focus"
        >
          <span className="text-3xl font-bold text-white mb-2">My Courses</span>
          <span className="text-text-muted">Continue learning</span>
        </button>
        
        <button 
          onClick={() => navigate('/expert-session')}
          onFocus={() => speak("Expert Sessions. Connect with guides.")}
          className="bg-surface border-2 border-slate-600 p-8 rounded-2xl flex flex-col items-center justify-center hover:border-primary focus:outline-none focus:ring-4 focus:ring-focus"
        >
          <span className="text-3xl font-bold text-white mb-2">Expert Sessions</span>
          <span className="text-text-muted">Connect with guides</span>
        </button>

        <button 
          onClick={() => navigate('/games')}
          onFocus={() => speak("Games & Exercises. Train your mind.")}
          className="bg-surface border-2 border-slate-600 p-8 rounded-2xl flex flex-col items-center justify-center hover:border-primary focus:outline-none focus:ring-4 focus:ring-focus"
        >
          <span className="text-3xl font-bold text-white mb-2">Games & Exercises</span>
          <span className="text-text-muted">Train your mind</span>
        </button>
      </div>
    </div>
  );
}
