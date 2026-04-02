import { useState, useCallback, useEffect } from 'react';
import speechService from '../services/speechService';

export const useVoice = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Poll speech synthesis state since it's hard to track perfectly
  useEffect(() => {
    const interval = setInterval(() => {
      setIsSpeaking(window.speechSynthesis.speaking);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const speak = useCallback((text) => {
    speechService.speak(text);
  }, []);

  const stop = useCallback(() => {
    speechService.cancel();
  }, []);

  // Expose mock recognition for Voice commands
  const [isListening, setIsListening] = useState(false);

  const startListening = useCallback((onResult) => {
    setIsListening(true);
    // Real implementation would use SpeechRecognition (webkitSpeechRecognition)
    // For now, this is simulated.
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (onResult) onResult(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    } else {
      console.warn("Speech Recognition API not supported in this browser.");
      setIsListening(false);
    }
  }, []);

  return {
    speak,
    stop,
    isSpeaking,
    startListening,
    isListening
  };
};
