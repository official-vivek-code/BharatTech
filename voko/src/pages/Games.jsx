import { useEffect } from 'react';
import { useVoice } from '../hooks/useVoice';

export default function Games() {
  const { speak } = useVoice();

  useEffect(() => {
    speak("Games and mental exercises");
  }, [speak]);

  return (
    <div className="py-6 text-center">
      <h1 className="text-4xl font-bold text-white mb-8" tabIndex="0" onFocus={() => speak("Interactive Games")}>
        Interactive Games
      </h1>
      
      <div className="bg-surface border-2 border-slate-600 p-8 rounded-2xl max-w-lg mx-auto">
        <h2 className="text-3xl font-bold text-white mb-4">Memory Match</h2>
        <p className="text-xl text-text-muted mb-8">Train your memory through audio patterns.</p>
        <button 
          onFocus={() => speak("Play Memory Match. Press Enter to start.")}
          className="bg-primary text-white text-2xl font-bold py-4 px-8 rounded-xl shadow-lg focus:outline-none focus:ring-4 focus:ring-focus"
        >
          Play Game
        </button>
      </div>
    </div>
  );
}
