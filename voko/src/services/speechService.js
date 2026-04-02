// Wrapper around SpeechSynthesis API

class SpeechService {
  constructor() {
    this.synth = window.speechSynthesis;
    this.voice = null;
  }

  // Load available voices and prefer standard English
  initVoice() {
    return new Promise((resolve) => {
      let voices = this.synth.getVoices();
      if (voices.length) {
        this.voice = voices.find(v => v.lang.includes('en')) || voices[0];
        resolve(this.voice);
      } else {
        this.synth.onvoiceschanged = () => {
          voices = this.synth.getVoices();
          this.voice = voices.find(v => v.lang.includes('en')) || voices[0];
          resolve(this.voice);
        };
      }
    });
  }

  speak(text) {
    if (this.synth.speaking) {
      this.synth.cancel();
    }
    
    if (text !== '') {
      const utterThis = new SpeechSynthesisUtterance(text);
      if (this.voice) {
        utterThis.voice = this.voice;
      }
      utterThis.rate = 1; // Normal speed
      utterThis.pitch = 1;

      // Provide visual feedback or callbacks if necessary
      utterThis.onend = () => {};
      utterThis.onerror = (e) => {
        console.error('SpeechSynthesis error', e);
      };

      this.synth.speak(utterThis);
    }
  }

  cancel() {
    this.synth.cancel();
  }
}

const speechService = new SpeechService();
// Initialize eagerly
speechService.initVoice();

export default speechService;
