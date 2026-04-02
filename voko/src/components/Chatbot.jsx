import { useState } from 'react';
import { useVoice } from '../hooks/useVoice';
import { Bot, Send, Mic } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function Chatbot() {
  const { speak, startListening } = useVoice();
  const location = useLocation();
  const [messages, setMessages] = useState([
    { text: "Hello! I am your Voko Assistant. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState("");

  const generateResponse = (userInput) => {
    const text = userInput.toLowerCase();
    
    if (text.includes("where am i") || text.includes("location") || text.includes("page")) {
      const pageName = location.pathname === '/' ? 'home' : location.pathname.replace('/', '');
      return `You are on the ${pageName} page. You can say 'Start Learning' to begin or 'Open Community' to connect with others.`;
    }
    
    if (text.includes("help") || text.includes("assist")) {
      return "Sure. I will guide you step by step. What would you like to do?";
    }
    
    if (text.includes("hi") || text.includes("hello")) {
      return "Hello there! I am here to assist you. Tell me what you need.";
    }

    // Default Error Handling as per guidelines
    return "Sorry, I didn’t understand. Please say that again in simple words.";
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMessage = input;
    setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
    setInput("");

    // Simulate AI thinking and replying
    setTimeout(() => {
      const reply = generateResponse(userMessage);
      setMessages(prev => [...prev, { text: reply, isBot: true }]);
      speak(reply);
    }, 800);
  };

  return (
    <div className="bg-slate-900 rounded-2xl flex flex-col h-[500px] border-2 border-slate-700 shadow-2xl" aria-label="Voko Assistant Chat Interface">
      <div className="bg-primary p-4 rounded-t-xl flex items-center gap-4">
        <div className="bg-white/20 p-2 rounded-full">
          <Bot size={32} color="#fff" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Voko AI Assistant</h2>
          <p className="text-blue-200 text-sm">Always here to guide you</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
            <div 
              className={`p-4 rounded-2xl max-w-[80%] text-lg ${msg.isBot ? 'bg-slate-800 text-white rounded-tl-sm' : 'bg-primary text-white rounded-tr-sm'}`}
              onFocus={() => speak(msg.text)}
              tabIndex="0"
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-slate-800 border-t border-slate-700 rounded-b-xl flex gap-3 items-center">
        <button 
          onClick={() => startListening((text) => setInput(text))}
          onFocus={() => speak("Voice Input Button. Press to speak.")}
          aria-label="Speak your message to the assistant"
          className="p-4 bg-slate-700 rounded-full hover:bg-slate-600 focus:ring-4 focus:ring-focus text-white active:scale-95 transition-transform"
        >
          <Mic size={28} />
        </button>
        
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask me anything..."
          className="flex-1 bg-slate-900 text-white text-lg p-4 rounded-full border border-slate-600 focus:outline-none focus:ring-4 focus:ring-focus"
          aria-label="Type your message here"
        />
        
        <button 
          onClick={handleSend}
          onFocus={() => speak("Send Message Button.")}
          aria-label="Send message"
          className="p-4 bg-secondary text-slate-900 rounded-full hover:bg-secondary-dark focus:ring-4 focus:ring-focus active:scale-95 transition-transform"
        >
          <Send size={28} />
        </button>
      </div>
    </div>
  );
}
