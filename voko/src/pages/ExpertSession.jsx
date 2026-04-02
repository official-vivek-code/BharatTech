import { useEffect, useState } from 'react';
import { useVoice } from '../hooks/useVoice';
import { getExpertSessions } from '../services/api';

export default function ExpertSession() {
  const { speak } = useVoice();
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    speak("Expert Sessions. Connect with a VoCo Expert.");
    getExpertSessions().then(setSessions);
  }, [speak]);

  return (
    <div className="py-6">
      <h1 className="text-4xl font-bold text-white mb-8" tabIndex="0" onFocus={() => speak("Expert Sessions")}>
        Expert Sessions
      </h1>

      <div className="space-y-6">
        {sessions.map(session => (
          <div key={session.id} className="bg-surface border-2 border-slate-600 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-white mb-2">{session.expert}</h2>
            <p className="text-xl text-text-muted mb-4">{session.topic}</p>
            <div className="flex justify-between items-center">
              <span className="text-secondary font-bold text-lg">{session.time}</span>
              <button 
                onFocus={() => speak(`Join Session with ${session.expert}`)}
                className="bg-primary px-6 py-3 rounded-lg text-white font-bold hover:bg-primary-dark focus:ring-4 focus:ring-focus"
              >
                Join Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
