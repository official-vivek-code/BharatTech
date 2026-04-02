import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

// Components
import Layout from './components/Layout';
// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Community from './pages/Community';
import ExpertSession from './pages/ExpertSession';
import Games from './pages/Games';
import Profile from './pages/Profile';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

// Main App with routing and Auth overlay
function AppRoutes() {
  const [audioEnabled, setAudioEnabled] = useState(false);

  if (!audioEnabled) {
    return (
      <div className="fixed inset-0 bg-background z-50 flex items-center justify-center p-6 text-center">
        <div className="bg-surface p-10 rounded-2xl border-4 border-primary shadow-2xl max-w-lg w-full">
          <h1 className="text-4xl font-bold text-white mb-6">Welcome to Voko</h1>
          <p className="text-2xl text-text-muted mb-10">This application uses voice guidance. Please tap anywhere to enable audio and start.</p>
          <button 
            onClick={() => {
              // Playing a silent utterance initializes the SpeechSynthesis on user interaction
              const utterance = new SpeechSynthesisUtterance("Welcome.");
              utterance.volume = 0;
              window.speechSynthesis.speak(utterance);
              setAudioEnabled(true);
            }}
            className="w-full bg-primary hover:bg-primary-dark text-white text-3xl font-bold py-8 rounded-xl shadow-lg ring-4 ring-focus"
          >
            Start Voko
          </button>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes wrapped in Layout */}
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/community" element={<Community />} />
          <Route path="/expert-session" element={<ExpertSession />} />
          <Route path="/games" element={<Games />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
