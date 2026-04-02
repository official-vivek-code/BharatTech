import { useEffect } from 'react';
import { useVoice } from '../hooks/useVoice';
import Chatbot from '../components/Chatbot';

export default function Community() {
  const { speak } = useVoice();

  useEffect(() => {
    speak("Community Hub. Talk to the Voko Assistant or other users.");
  }, [speak]);

  return (
    <div className="py-6">
      <h1 className="text-4xl font-bold text-white mb-8" tabIndex="0" onFocus={() => speak("Community Hub")}>
        Community Hub
      </h1>
      
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-4" tabIndex="0" onFocus={() => speak("Voko Assistant Chat")}>
          Voko Assistant
        </h2>
        <Chatbot />
      </div>
    </div>
  );
}
