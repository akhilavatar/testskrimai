import React, { useEffect, useState } from 'react';
import { Lock, Search, MoreVertical, Edit, Phone, Video } from 'lucide-react';
import { AvatarWithRing, GlassCard } from '../components/ui';
import { getChats } from '../lib/mock/mockServices';
import { FEATURE_FLAGS } from '../lib/config/featureFlags';

export default function ConnectScreen() {
  const [chats, setChats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChats = async () => {
      setLoading(true);
      if (FEATURE_FLAGS.MOCK_MODE) {
        const fetchedChats = await getChats();
        setChats(fetchedChats);
      }
      setLoading(false);
    }
    fetchChats();
  }, []);

  return (
    <div className="w-full h-full flex flex-col pt-6 pb-24 relative overflow-hidden">
      {/* Background glow for Connect tab */}
      <div className="absolute top-20 right-[-20%] w-64 h-64 rounded-full bg-neon-purple/10 blur-[80px] pointer-events-none" />

      {/* Header */}
      <header className="flex flex-col gap-4 px-4 pb-4 border-b border-white/5 sticky top-0 bg-skrim-bg/90 backdrop-blur-md z-40">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Connect</h1>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-skrim-surface flex items-center justify-center">
              <Phone className="w-4 h-4 text-white" />
            </div>
            <div className="w-8 h-8 rounded-full bg-skrim-surface flex items-center justify-center">
              <Edit className="w-4 h-4 text-white" />
            </div>
            <div className="w-8 h-8 rounded-full bg-skrim-surface flex items-center justify-center">
              <MoreVertical className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search messages, veiled chats..." 
            className="w-full bg-skrim-surface border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-neon-purple/50 transition-colors"
          />
        </div>
      </header>

      {/* Online Now / Quick Connect row */}
      <div className="px-4 py-4 border-b border-white/5">
        <div className="flex gap-4 overflow-x-auto no-scrollbar w-full whitespace-nowrap">
          {loading ? (
             Array.from({length: 4}).map((_, i) => (
                <div key={'skeleton-online-'+i} className="w-12 h-12 rounded-full bg-skrim-surface animate-pulse shrink-0" />
             ))
          ) : chats.slice(0, 4).map(chat => (
            <div key={'online'+chat.id} className="relative shrink-0">
               <AvatarWithRing src={chat.avatar} size="md" />
               <div className="absolute bottom-0 right-0 w-3 h-3 bg-neon-blue rounded-full border-2 border-skrim-bg shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
            </div>
          ))}
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto w-full flex flex-col no-scrollbar">
        {loading ? (
            Array.from({length: 4}).map((_, i) => (
              <div key={'skeleton-chat'+i} className="flex items-center gap-4 px-4 py-3 border-b border-white/5 animate-pulse opacity-50">
                 <div className="w-16 h-16 rounded-full bg-skrim-surface shrink-0" />
                 <div className="flex-1 flex flex-col gap-2"><div className="w-1/2 h-4 bg-skrim-surface rounded"/><div className="w-3/4 h-3 bg-skrim-surface rounded"/></div>
              </div>
            ))
        ) : chats.map(chat => (
          <div key={chat.id} className="flex items-center gap-4 px-4 py-3 hover:bg-white/[0.02] active:bg-white/[0.05] transition-colors cursor-pointer border-b border-white/5 last:border-0">
            <AvatarWithRing src={chat.avatar} size="lg" />
            
            <div className="flex-1 min-w-0 pr-2">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-semibold truncate text-white">{chat.name}</h3>
                <span className={`text-[10px] ${chat.unread > 0 ? 'text-neon-purple font-medium' : 'text-gray-500'}`}>{chat.time}</span>
              </div>
              <div className="flex items-center gap-1.5 overflow-hidden">
                {chat.isVeil && (
                  <Lock className="w-3 h-3 text-neon-blue flex-shrink-0" />
                )}
                <p className={`text-xs truncate ${chat.unread > 0 ? 'text-white font-medium' : 'text-gray-400 font-normal'}`}>
                  {chat.isVeil && chat.unread > 0 ? 'Encrypted Message' : chat.msg}
                </p>
              </div>
            </div>

            {chat.unread > 0 && (
              <div className="w-5 h-5 rounded-full bg-neon-purple flex items-center justify-center flex-shrink-0 shadow-neon-purple">
                <span className="text-[10px] font-bold text-white">{chat.unread}</span>
              </div>
            )}
          </div>
        ))}
        
        {/* Veil Promo Banner */}
        <div className="px-4 py-6 mt-4">
          <GlassCard className="flex flex-col gap-3 p-5 items-center text-center border-neon-blue/20">
            <div className="w-12 h-12 rounded-full bg-neon-blue/10 flex items-center justify-center">
               <Lock className="w-6 h-6 text-neon-blue drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]" />
            </div>
            <h4 className="text-sm font-bold text-neon-blue">Veil Mode Active</h4>
            <p className="text-[11px] text-gray-400">All direct chats in Veil are end-to-end encrypted locally via TweetNaCl. We cannot read your messages.</p>
            <button className="text-xs font-semibold text-white px-4 py-2 mt-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">Start Encrypted Chat</button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
