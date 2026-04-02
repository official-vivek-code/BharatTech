import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, MessageCircle, Settings, User } from 'lucide-react';
import { useVoice } from '../hooks/useVoice';

export default function Navbar() {
  const { speak } = useVoice();
  const location = useLocation();

  const handleFocus = (text) => speak(text);

  const navItems = [
    { name: 'Home', path: '/', icon: <Home size={28} /> },
    { name: 'Dashboard', path: '/dashboard', icon: <Compass size={28} /> },
    { name: 'Community', path: '/community', icon: <MessageCircle size={28} /> },
    { name: 'Profile', path: '/profile', icon: <User size={28} /> },
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-surface border-t-4 border-primary z-50 p-2 sm:top-0 sm:bottom-auto sm:border-t-0 sm:border-b-4">
      <ul className="flex justify-around items-center h-16 max-w-4xl mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <li key={item.name} className="flex-1">
              <Link
                to={item.path}
                onFocus={() => handleFocus(`${item.name} tab`)}
                onMouseEnter={() => handleFocus(`${item.name} tab`)}
                aria-label={item.name}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center p-2 rounded-lg 
                            focus:outline-none focus:ring-4 focus:ring-focus 
                            ${isActive ? 'text-primary drop-shadow-[0_0_10px_var(--color-primary)]' : 'text-text-muted hover:text-white'}`}
              >
                {item.icon}
                <span className="text-sm font-bold mt-1 sr-only sm:not-sr-only">{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
