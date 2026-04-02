import { useVoice } from '../hooks/useVoice';
import { Mic, MicOff } from 'lucide-react';

export default function VoiceAssistant() {
  const { speak, startListening, isListening } = useVoice();

  const handleMicClick = () => {
    if (isListening) return;
    speak("Listening to your command");
    startListening((transcript) => {
      speak(`You said: ${transcript}. This feature will be implemented soon.`);
    });
  };

  return (
    <button
      onClick={handleMicClick}
      onFocus={() => speak("Voice Assistant Button. Press Enter to give a voice command")}
      onMouseEnter={() => speak("Voice Assistant")}
      aria-label="Voice Assistant"
      className={`fixed bottom-24 right-6 p-5 rounded-full shadow-2xl z-50 transition-transform 
                  focus:outline-none focus:ring-4 focus:ring-focus transform hover:scale-110 active:scale-95
                  ${isListening ? 'bg-red-600 animate-pulse-slow' : 'bg-primary'}`}
    >
      {isListening ? <MicOff size={36} color="#fff" /> : <Mic size={36} color="#fff" />}
    </button>
  );
}
