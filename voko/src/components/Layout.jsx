import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import VoiceAssistant from './VoiceAssistant';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-text">
      <div className="flex-grow max-w-4xl mx-auto w-full pb-20 sm:pb-0 pt-4 px-4 sm:px-8">
        <main id="main-content" tabIndex="-1" className="outline-none">
          <Outlet />
        </main>
      </div>
      <VoiceAssistant />
      <Navbar />
      <Footer />
    </div>
  );
}
