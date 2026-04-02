import { useState } from 'react';
import { useVoice } from '../hooks/useVoice';
import { PlayCircle, PauseCircle, SkipForward, SkipBack } from 'lucide-react';

export default function AudioPlayer({ title, src }) {
  const { speak } = useVoice();
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    speak(isPlaying ? "Paused" : `Playing ${title}`);
    // Real implementation would interact with an <audio> ref
  };

  return (
    <div className="bg-surface border-2 border-slate-600 p-6 rounded-xl shadow-lg mt-6" aria-label={`Audio Player for ${title}`}>
      <h3 className="text-2xl font-bold text-white mb-6 text-center">{title}</h3>
      
      {/* Mock progress bar */}
      <div className="w-full bg-slate-700 h-4 rounded-full mb-6 mt-4 relative">
        <div className="bg-secondary h-4 rounded-full w-1/3 absolute top-0 left-0"></div>
      </div>

      <div className="flex justify-center items-center gap-8">
        <button 
          aria-label="Rewind 10 seconds" 
          onFocus={() => speak("Rewind 10 seconds")}
          className="text-white hover:text-secondary focus:ring-4 focus:ring-focus rounded-full p-2"
        >
          <SkipBack size={48} />
        </button>
        <button 
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"} 
          onFocus={() => speak(isPlaying ? "Pause Button" : "Play Button")}
          className="text-primary hover:text-primary-dark active:text-blue-900 focus:ring-4 focus:ring-focus rounded-full p-2"
        >
          {isPlaying ? <PauseCircle size={80} /> : <PlayCircle size={80} />}
        </button>
        <button 
          aria-label="Fast forward 10 seconds" 
          onFocus={() => speak("Fast forward 10 seconds")}
          className="text-white hover:text-secondary focus:ring-4 focus:ring-focus rounded-full p-2"
        >
          <SkipForward size={48} />
        </button>
      </div>
    </div>
  );
}
