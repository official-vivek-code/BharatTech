import { useVoice } from '../hooks/useVoice';
import { useNavigate } from 'react-router-dom';
import { Mic, Headphones, MessageCircle, Bot, Puzzle, Users, Star, ArrowRight, CheckCircle, Shield } from 'lucide-react';

export default function Home() {
  const { speak } = useVoice();
  const navigate = useNavigate();

  const handleFocus = (text) => speak(text);

  return (
    <div className="min-h-screen text-text font-sans">
      
      {/* 1. HERO SECTION */}
      <section 
        className="relative bg-gradient-to-br from-blue-900 via-purple-900 to-slate-900 py-24 px-6 sm:px-12 text-center rounded-3xl mx-2 mt-4 shadow-2xl border border-slate-700 overflow-hidden"
        aria-label="Hero Section"
      >
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <div 
            className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(29,78,216,0.6)]"
            aria-hidden="true"
          >
            <Mic size={48} color="white" />
          </div>
          
          <h1 
            className="text-5xl sm:text-7xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight focus:outline-none focus:ring-4 focus:ring-focus rounded-lg p-2" 
            tabIndex="0" 
            onFocus={() => handleFocus("Empowering Vision Beyond Sight")}
            onMouseEnter={() => handleFocus("Empowering Vision Beyond Sight")}
          >
            Empowering Vision <br className="hidden sm:block"/> Beyond Sight
          </h1>
          
          <p 
            className="text-xl sm:text-3xl text-blue-100 mb-12 max-w-3xl focus:outline-none focus:ring-4 focus:ring-focus rounded-lg p-2" 
            tabIndex="0" 
            onFocus={() => handleFocus("Learn, Communicate, and Grow with Voice-Assisted Training")}
            onMouseEnter={() => handleFocus("Learn, Communicate, and Grow with Voice-Assisted Training")}
          >
            Learn, Communicate, and Grow with Voice-Assisted Training
          </p>

          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto justify-center">
            <button 
              onClick={() => {
                speak("Opening Dashboard to start learning");
                navigate('/dashboard');
              }}
              onFocus={() => handleFocus("Start Learning Button")}
              onMouseEnter={() => handleFocus("Start Learning Button")}
              className="group flex items-center justify-center gap-3 bg-secondary text-slate-900 text-2xl font-bold py-5 px-10 rounded-2xl shadow-xl transition-all active:scale-95 hover:bg-secondary-dark focus:outline-none focus:ring-8 focus:ring-focus"
              aria-label="Start Learning"
            >
              Start Learning
              <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform" />
            </button>
            <button 
              onFocus={() => handleFocus("Try Voice Guide Button")}
              onMouseEnter={() => handleFocus("Try Voice Guide Button")}
              className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white text-2xl font-bold py-5 px-10 rounded-2xl transition-all hover:bg-white/20 active:scale-95 focus:outline-none focus:ring-8 focus:ring-focus"
              aria-label="Try Voice Guide"
            >
              <Mic size={28} />
              Try Voice Guide
            </button>
          </div>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section className="py-20 px-4 sm:px-8 max-w-6xl mx-auto" aria-labelledby="features-heading">
        <h2 
          id="features-heading" 
          className="text-4xl sm:text-5xl font-bold text-center mb-16 text-white focus:outline-none focus:ring-4 focus:ring-focus p-2 rounded-lg" 
          tabIndex="0" 
          onFocus={() => handleFocus("Key Features")}
          onMouseEnter={() => handleFocus("Key Features")}
        >
          Key Features
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Voice Navigation", icon: <Mic size={40}/>, desc: "Navigate the entire platform easily using simple voice commands." },
            { title: "Audio Courses", icon: <Headphones size={40}/>, desc: "High-quality vocational training delivered completely in audio." },
            { title: "Live Interaction", icon: <MessageCircle size={40}/>, desc: "Talk with peers in real-time voice chat rooms." },
            { title: "AI Chatbot Support", icon: <Bot size={40}/>, desc: "A 24/7 intelligent assistant ready to answer your queries." },
            { title: "Fun Brain Games", icon: <Puzzle size={40}/>, desc: "Train your memory and cognitive skills through interactive audio games." },
            { title: "Expert Sessions", icon: <Star size={40}/>, desc: "Connect directly with industry experts for career guidance." },
          ].map((feature, idx) => (
            <div 
              key={idx} 
              className="bg-surface border border-slate-700/50 p-8 rounded-3xl shadow-xl hover:border-primary transition-colors focus-within:ring-4 focus-within:ring-focus"
            >
              <div className="w-16 h-16 bg-blue-900/50 text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 
                className="text-2xl font-bold text-white mb-3" 
                tabIndex="0" 
                onFocus={() => handleFocus(`${feature.title}. ${feature.desc}`)}
                onMouseEnter={() => handleFocus(`${feature.title}. ${feature.desc}`)}
              >
                {feature.title}
              </h3>
              <p className="text-lg text-text-muted">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="bg-slate-900 border-y border-slate-800 py-24 px-4 sm:px-8" aria-labelledby="how-it-works-heading">
        <div className="max-w-6xl mx-auto text-center">
          <h2 
            id="how-it-works-heading" 
            className="text-4xl sm:text-5xl font-bold mb-16 text-white focus:outline-none focus:ring-4 focus:ring-focus p-2 rounded-lg inline-block" 
            tabIndex="0" 
            onFocus={() => handleFocus("How It Works in 3 easy steps")}
            onMouseEnter={() => handleFocus("How It Works in 3 easy steps")}
          >
            How It Works
          </h2>
          
          <div className="flex flex-col sm:flex-row justify-center gap-10">
            {[
              { step: 1, title: "Sign Up", desc: "Create an account quickly using voice or screen reader." },
              { step: 2, title: "Choose Course", desc: "Select a vocational track tailored to your interests." },
              { step: 3, title: "Learn & Interact", desc: "Absorb content via audio and speak with peers." }
            ].map((item) => (
              <div 
                key={item.step} 
                className="flex-1 rounded-3xl bg-surface/50 border border-slate-700 p-8 focus:outline-none focus:ring-4 focus:ring-focus"
                tabIndex="0"
                onFocus={() => handleFocus(`Step ${item.step}. ${item.title}. ${item.desc}`)}
                onMouseEnter={() => handleFocus(`Step ${item.step}. ${item.title}. ${item.desc}`)}
              >
                <div className="w-20 h-20 bg-primary mx-auto rounded-full flex items-center justify-center text-3xl font-black text-white mb-6 border-4 border-slate-800">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-lg text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ACCESSIBILITY HIGHLIGHTS */}
      <section className="py-24 px-4 sm:px-8 max-w-5xl mx-auto" aria-label="Accessibility Highlights">
        <div className="bg-gradient-to-r from-blue-900/40 to-slate-800 border-2 border-blue-500/30 rounded-3xl p-10 sm:p-16 flex flex-col sm:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 
              className="text-4xl font-bold text-white mb-6 focus:outline-none focus:ring-4 focus:ring-focus p-2 rounded-lg inline-block"
              tabIndex="0" 
              onFocus={() => handleFocus("Accessibility Highlights")}
              onMouseEnter={() => handleFocus("Accessibility Highlights")}
            >
              Accessibility First
            </h2>
            <ul className="space-y-6">
              {[
                "Screen reader optimized structure.",
                "Voice commands and global prompts supported.",
                "High-contrast color profiles ensuring visibility.",
                "Simplified keyboard navigation."
              ].map((item, i) => (
                <li 
                  key={i} 
                  className="flex items-start gap-4 text-xl text-blue-100" 
                  tabIndex="0" 
                  onFocus={() => handleFocus(item)}
                  onMouseEnter={() => handleFocus(item)}
                >
                  <CheckCircle size={28} className="text-secondary shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden sm:flex flex-1 justify-center items-center opacity-80">
             <Shield size={200} className="text-blue-500 drop-shadow-[0_0_40px_rgba(59,130,246,0.5)]" />
          </div>
        </div>
      </section>

      {/* 5. COMMUNITY SECTION */}
      <section className="pb-24 px-4 sm:px-8 max-w-6xl mx-auto text-center" aria-labelledby="community-heading">
        <h2 
          id="community-heading" 
          className="text-4xl sm:text-5xl font-bold mb-8 text-white focus:outline-none focus:ring-4 focus:ring-focus p-2 rounded-lg inline-block" 
          tabIndex="0" 
          onFocus={() => handleFocus("Join Our Community")}
          onMouseEnter={() => handleFocus("Join Our Community")}
        >
          Join Our Community
        </h2>
        <p 
          className="text-xl sm:text-2xl text-text-muted mb-12 max-w-2xl mx-auto focus:outline-none focus:ring-4 focus:ring-focus p-2 rounded-lg"
          tabIndex="0"
          onFocus={() => handleFocus("Connect with learners, speak with experts, and participate in a supportive environment.")}
          onMouseEnter={() => handleFocus("Connect with learners, speak with experts, and participate in a supportive environment.")}
        >
          Connect with learners, speak with experts, and participate in a supportive environment.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <button 
            onClick={() => navigate('/community')}
            onFocus={() => handleFocus("Network with Peers Button")}
            onMouseEnter={() => handleFocus("Network with Peers Button")}
            className="flex items-center justify-center gap-3 bg-slate-800 border border-slate-600 text-white text-xl font-bold py-5 px-10 rounded-xl hover:bg-slate-700 transition focus:outline-none focus:ring-4 focus:ring-focus"
          >
            <Users size={28} /> Network with Peers
          </button>
          <button 
            onClick={() => navigate('/expert-session')}
            onFocus={() => handleFocus("AI Mentor Live Button")}
            onMouseEnter={() => handleFocus("AI Mentor Live Button")}
            className="flex items-center justify-center gap-3 bg-slate-800 border border-slate-600 text-white text-xl font-bold py-5 px-10 rounded-xl hover:bg-slate-700 transition focus:outline-none focus:ring-4 focus:ring-focus"
          >
            <Bot size={28} /> AI Mentor Live
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 border-t-4 border-primary pt-16 pb-8 px-6 text-center sm:text-left" aria-label="Page Footer">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div 
            className="flex flex-col items-center sm:items-start focus:outline-none focus:ring-4 focus:ring-focus p-2 rounded-lg" 
            tabIndex="0" 
            onFocus={() => handleFocus("Voko. Empowering Vision.")}
            onMouseEnter={() => handleFocus("Voko. Empowering Vision.")}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                 <Mic size={20} color="white" />
              </div>
              <h2 className="text-3xl font-black text-white">Voko</h2>
            </div>
            <p className="text-text-muted text-lg max-w-sm">Empowering the visually impaired with accessible vocational training and tools.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-16">
            <div className="flex flex-col gap-4">
               <h3 className="text-xl font-bold text-white tracking-widest uppercase" tabIndex="0" onFocus={() => handleFocus("Support Links")} onMouseEnter={() => handleFocus("Support Links")}>Support</h3>
               <a href="#" className="text-lg text-blue-200 hover:text-white" onFocus={() => handleFocus("Contact Us link")} onMouseEnter={() => handleFocus("Contact Us link")}>Contact Us</a>
               <a href="#" className="text-lg text-blue-200 hover:text-white" onFocus={() => handleFocus("Help Center link")} onMouseEnter={() => handleFocus("Help Center link")}>Help Center</a>
            </div>
            <div className="flex flex-col gap-4">
               <h3 className="text-xl font-bold text-white tracking-widest uppercase" tabIndex="0" onFocus={() => handleFocus("Legal Links")} onMouseEnter={() => handleFocus("Legal Links")}>Legal</h3>
               <a href="#" className="text-lg text-blue-200 hover:text-white" onFocus={() => handleFocus("Accessibility Statement link")} onMouseEnter={() => handleFocus("Accessibility Statement link")}>Accessibility Statement</a>
               <a href="#" className="text-lg text-blue-200 hover:text-white" onFocus={() => handleFocus("Privacy Policy link")} onMouseEnter={() => handleFocus("Privacy Policy link")}>Privacy Policy</a>
            </div>
          </div>
        </div>
        
        <div 
          className="border-t border-slate-700 pt-8" 
          tabIndex="0" 
          onFocus={() => handleFocus("Copyright Voko Platform. All Rights Reserved.")}
          onMouseEnter={() => handleFocus("Copyright Voko Platform. All Rights Reserved.")}
        >
           <p className="text-slate-400 text-lg">© {new Date().getFullYear()} Voko Platform. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
