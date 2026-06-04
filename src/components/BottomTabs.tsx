import React from 'react';
import { Home, Compass, PlaySquare, MessageCircle, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export function BottomTabs() {
  const location = useLocation();
  const path = location.pathname;

  const tabs = [
    { name: 'Pulse', path: '/', icon: Home },
    { name: 'Discover', path: '/discover', icon: Compass },
    { name: 'Vibes', path: '/vibes', icon: PlaySquare },
    { name: 'Connect', path: '/connect', icon: MessageCircle },
    { name: 'Identity', path: '/identity', icon: User },
  ];

  return (
    <div className="lg:hidden absolute bottom-0 left-0 right-0 glass-panel border-t-0 rounded-t-3xl pb-safe pt-2 px-6 flex justify-between items-center z-50">
      {tabs.map((tab) => {
        const isActive = path === tab.path;
        const Icon = tab.icon;
        return (
          <Link key={tab.name} to={tab.path} className="flex flex-col items-center gap-1 p-2">
            <Icon 
              className={`w-6 h-6 transition-all duration-300 ${isActive ? 'text-neon-purple text-glow-purple drop-shadow-[0_0_8px_currentColor] scale-110' : 'text-gray-500'}`} 
              weight={isActive ? "fill" : "regular"}
            />
            <span className={`text-[10px] font-medium transition-colors duration-300 ${isActive ? 'text-neon-purple' : 'text-gray-500'}`}>
              {tab.name}
            </span>
          </Link>
        )
      })}
    </div>
  );
}
