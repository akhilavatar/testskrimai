/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Home, Compass, PlaySquare, MessageCircle, User, Users, Bell, Lock } from 'lucide-react';
import { useAuthStore } from './store/authStore';
import AuthScreen from './screens/AuthScreen';
import PulseScreen from './screens/PulseScreen';
import ConnectScreen from './screens/ConnectScreen';
import VibesScreen from './screens/VibesScreen';
import DiscoverScreen from './screens/DiscoverScreen';
import IdentityScreen from './screens/IdentityScreen';
import SignalScreen from './screens/SignalScreen';
import CommunitiesScreen from './screens/CommunitiesScreen';
import CreatorDashboardScreen from './screens/CreatorDashboardScreen';
import PromoteScreen from './screens/PromoteScreen';
import AdminDashboardScreen from './screens/AdminDashboardScreen';
import { BottomTabs } from './components/BottomTabs';

function AppContent() {
  return (
    <div className="w-full h-full relative">
      <Routes>
        <Route path="/" element={<PulseScreen />} />
        <Route path="/discover" element={<DiscoverScreen />} />
        <Route path="/vibes" element={<VibesScreen />} />
        <Route path="/connect" element={<ConnectScreen />} />
        <Route path="/identity" element={<IdentityScreen />} />
        <Route path="/signal" element={<SignalScreen />} />
        <Route path="/communities" element={<CommunitiesScreen />} />
        <Route path="/creator" element={<CreatorDashboardScreen />} />
        <Route path="/promote" element={<PromoteScreen />} />
        <Route path="/admin" element={<AdminDashboardScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <BottomTabs />
    </div>
  );
}

function useWindowDimensions() {
  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return { width };
}

function MainAppLayout() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const isTablet = width >= 768 && width < 1024;

  if (isDesktop) {
    return (
        <div className="w-[100vw] h-[100vh] bg-black text-white overflow-hidden flex">
          {/* Left Sidebar (240px) */}
          <div className="w-[240px] flex flex-col h-full border-r border-white/5 bg-skrim-bg shrink-0">
             <div className="p-6 flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#B026FF] to-[#00F0FF] flex items-center justify-center shadow-[0_0_15px_rgba(176,38,255,0.5)]">
                  <span className="text-xl font-black italic tracking-tighter">SK</span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#B026FF] to-[#00F0FF]">SkrimChat</h1>
             </div>
             
             <nav className="flex-1 px-4 flex flex-col gap-2">
                <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
                   <Home className="w-5 h-5"/> <span className="font-medium">Pulse</span>
                </Link>
                <Link to="/discover" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
                   <Compass className="w-5 h-5"/> <span className="font-medium">Discover</span>
                </Link>
                <Link to="/vibes" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
                   <PlaySquare className="w-5 h-5"/> <span className="font-medium">Vibes</span>
                </Link>
                <Link to="/connect" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
                   <MessageCircle className="w-5 h-5"/> <span className="font-medium">Connect</span>
                </Link>
                <Link to="/identity" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
                   <User className="w-5 h-5"/> <span className="font-medium">Identity</span>
                </Link>
                <Link to="/communities" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-gray-300 hover:text-white transition-colors">
                   <Users className="w-5 h-5"/> <span className="font-medium">Communities</span>
                </Link>
             </nav>
             
             <div className="px-4 py-6 border-t border-white/5 mt-auto flex flex-col gap-4">
                <Link to="/signal" className="flex items-center gap-3 px-4 py-2 hover:text-neon-purple transition-colors">
                   <Bell className="w-5 h-5"/> <span className="text-sm">Signal</span>
                </Link>
                <div className="flex items-center gap-3 px-4 py-2 hover:text-neon-blue transition-colors cursor-pointer">
                   <Lock className="w-5 h-5"/> <span className="text-sm">Veil</span>
                </div>
                
                <Link to="/identity" className="mt-4 flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/5 transition-colors group">
                    <img src="https://i.pravatar.cc/150?img=11" alt="avatar" className="w-10 h-10 rounded-full border-2 border-transparent group-hover:border-neon-purple transition-colors" />
                    <div>
                       <p className="text-sm font-bold text-white">Your Story</p>
                       <p className="text-[10px] text-gray-400">@me</p>
                    </div>
                </Link>
             </div>
          </div>

          {/* Main Content (Center) */}
          <div className="flex-1 h-full overflow-hidden bg-black relative border-r border-white/5">
             <AppContent />
          </div>

          {/* Right Panel (320px) */}
          <div className="w-[320px] h-full flex flex-col overflow-y-auto no-scrollbar bg-skrim-bg border-l border-white/5 p-4 shrink-0 gap-6">
             {/* Creator Identity */}
             <div className="bg-gradient-to-br from-[#1F1F1F] to-[#141414] rounded-2xl border border-white/10 p-5 flex flex-col justify-between shadow-lg">
                <div>
                  <h3 className="text-white/40 uppercase text-[10px] tracking-[0.2em] font-bold mb-3">Creator Identity</h3>
                  <p className="text-xl font-bold italic leading-tight">Alex Rivers</p>
                  <p className="text-xs text-[#00F0FF] font-medium tracking-wide mb-4">@river.tech</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-lg font-bold">128K</p>
                      <p className="text-[9px] text-white/40 uppercase tracking-wider">Followers</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold">1.2M</p>
                      <p className="text-[9px] text-white/40 uppercase tracking-wider">Reach</p>
                    </div>
                  </div>
                </div>
                <Link to="/creator" className="w-full mt-4 py-2 block text-center bg-gradient-to-r from-[#B026FF] to-[#00F0FF] rounded-xl font-bold text-xs shadow-[0_0_15px_rgba(176,38,255,0.4)] text-black">
                  Dashboard
                </Link>
             </div>

             {/* Connect */}
             <div className="bg-[#141414] rounded-2xl border border-white/5 p-4 flex flex-col">
                <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 mb-3">Connect</h3>
                <div className="space-y-3">
                  {[
                    { img: "https://i.pravatar.cc/150?img=12", name: "Marcus K.", msg: "The design looks insane...", active: true },
                    { img: "https://i.pravatar.cc/150?img=13", name: "Sarah J.", msg: "Voice note sent 2h ago", active: false }
                  ].map((c, i) => (
                    <div key={i} className={`flex items-center justify-between ${!c.active ? 'opacity-50' : ''}`}>
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-700 to-gray-800 border border-white/10 overflow-hidden shrink-0">
                          <img src={c.img} alt={c.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate text-white">{c.name}</p>
                          <p className="text-[9px] text-white/40 truncate w-24">{c.msg}</p>
                        </div>
                      </div>
                      {c.active && <span className="text-[8px] text-[#B026FF]">●</span>}
                    </div>
                  ))}
                  <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-white/10">
                     <Link to="/connect" className="text-xs text-neon-blue hover:underline text-center">View all chats</Link>
                  </div>
                </div>
             </div>

             {/* Link Now */}
             <div className="bg-[#1F1F1F] rounded-2xl border border-white/5 p-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse"></div>
                </div>
                <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-[#00F0FF] mb-1">Link Now</h3>
                <p className="text-xs font-medium text-white/80 mb-3">Web3 Builders Room</p>
                <div className="flex -space-x-2 mb-3">
                  <img src="https://i.pravatar.cc/150?img=15" className="w-8 h-8 rounded-full border-2 border-[#1F1F1F] object-cover" alt="user" />
                  <img src="https://i.pravatar.cc/150?img=16" className="w-8 h-8 rounded-full border-2 border-[#1F1F1F] object-cover" alt="user" />
                  <img src="https://i.pravatar.cc/150?img=17" className="w-8 h-8 rounded-full border-2 border-[#1F1F1F] object-cover" alt="user" />
                  <div className="w-8 h-8 rounded-full bg-white/10 border-2 border-[#1F1F1F] flex items-center justify-center text-[9px] font-bold">+12</div>
                </div>
                <button className="px-3 py-1.5 bg-white/10 hover:bg-white/20 transition border border-white/10 rounded-lg text-[10px] font-bold flex items-center space-x-1.5 w-fit">
                  <span className="text-[#00F0FF]">▶</span>
                  <span>Join Call</span>
                </button>
             </div>

             {/* Veil Mode */}
             <div className="bg-gradient-to-br from-[#0A0A0A] to-[#141414] rounded-2xl border border-white/5 p-4 flex flex-col items-center justify-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#1F1F1F] border border-white/10 flex items-center justify-center mb-2">
                  <span className="text-xl opacity-80 mt-0.5"><Lock className="w-5 h-5 text-gray-400" /></span>
                </div>
                <h4 className="text-[10px] font-bold text-white/80 uppercase tracking-widest mb-1">Veil Mode</h4>
                <p className="text-[9px] text-white/40 px-2 mb-3 leading-tight">True End-to-End Encryption Enabled.</p>
                <button className="text-[9px] text-[#B026FF] font-black border border-[#B026FF]/30 hover:bg-[#B026FF]/10 transition px-3 py-1 rounded-full">
                  UNVEIL SECURE
                </button>
             </div>

             {/* Top Vibes */}
             <div className="rounded-2xl border border-white/5 overflow-hidden relative group h-40">
                <img src="https://picsum.photos/400/800?random=vibe" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="vibe" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Link to="/vibes" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 hover:bg-white/30 transition cursor-pointer">
                    <span className="text-lg ml-0.5 text-white/90">▶</span>
                  </Link>
                </div>
                <div className="absolute bottom-2 left-2">
                  <span className="bg-[#00F0FF] text-black text-[8px] font-black px-1.5 py-0.5 rounded uppercase">Top Vibes</span>
                </div>
             </div>
          </div>
        </div>
    );
  }

  // Tablet/Wider view (between 768px and 1024px)
  if (isTablet) {
    return (
        <div className="w-[100vw] h-[100vh] bg-black text-white overflow-hidden flex flex-col">
          <div className="flex-1 w-full max-w-[768px] mx-auto bg-skrim-bg relative border-x border-white/5 overflow-hidden flex flex-col">
            <AppContent />
          </div>
        </div>
    );
  }

  // Mobile View
  return (
      <div className="w-[100vw] h-[100vh] overflow-hidden bg-black flex flex-col">
        <div className="w-full h-full relative overflow-hidden bg-skrim-bg flex flex-col">
          <AppContent />
        </div>
      </div>
  );
}

export default function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <Router>
      {!isAuthenticated ? (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100dvh', zIndex: 9999 }} className="bg-black">
            <div className="w-full h-full relative">
               <AuthScreen />
            </div>
         </div>
      ) : (
         <MainAppLayout />
      )}
    </Router>
  );
}
