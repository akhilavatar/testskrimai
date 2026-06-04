import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, Users } from 'lucide-react';
import { AvatarWithRing } from '../components/ui';
import { searchUsers } from '../lib/mock/mockServices';
import { FEATURE_FLAGS } from '../lib/config/featureFlags';

export default function DiscoverScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    const doSearch = async () => {
      setSearching(true);
      if (FEATURE_FLAGS.MOCK_MODE) {
        const matchingUsers = await searchUsers(query);
        setResults(matchingUsers);
      }
      setSearching(false);
    };
    const timer = setTimeout(doSearch, 300);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="w-full h-full flex flex-col pt-6 pb-24 overflow-y-auto no-scrollbar">
      <header className="px-4 pb-4 bg-skrim-bg/90 backdrop-blur-md sticky top-0 z-40">
        <h1 className="text-2xl font-bold tracking-tight mb-4">Discover</h1>
        <div className="relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search users, tags, or sounds..." 
            className="w-full bg-skrim-surface border border-white/5 rounded-2xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-neon-purple/50 transition-colors"
          />
        </div>
      </header>

      <div className="flex-1 px-4 mt-2">
        {query ? (
          <div className="flex flex-col gap-4">
             <h3 className="text-sm font-semibold text-gray-400">Search Results</h3>
             {searching ? (
               <div className="flex items-center justify-center p-4"><div className="w-6 h-6 border-2 border-neon-purple/30 border-t-neon-purple rounded-full animate-spin" /></div>
             ) : results.length > 0 ? (
               results.map(user => (
                  <div key={user.id} className="flex items-center gap-3 p-3 bg-skrim-surface rounded-2xl">
                     <AvatarWithRing src={user.avatar} size="md" />
                     <div className="flex-1">
                        <h4 className="font-semibold text-white">{user.displayName}</h4>
                        <p className="text-xs text-gray-400">@{user.username}</p>
                     </div>
                     <button className="px-3 py-1.5 text-xs font-semibold bg-neon-purple/20 text-neon-purple rounded-full hover:bg-neon-purple/30">Follow</button>
                  </div>
               ))
             ) : (
               <p className="text-xs text-gray-500 text-center py-4">No results found.</p>
             )}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <section>
               <h3 className="text-sm font-semibold text-gray-400 mb-3 flex items-center gap-2"><TrendingUp className="w-4 h-4"/> Trending Hashtags</h3>
               <div className="flex flex-wrap gap-2">
                 {['#DigitalArt', '#TechTalk', '#NeonVibes', '#DailyVlog', '#CodingLife'].map(tag => (
                   <span key={tag} className="px-4 py-2 bg-skrim-surface rounded-xl text-sm font-medium text-white border border-white/5 hover:border-white/20 transition-colors cursor-pointer">
                     {tag}
                   </span>
                 ))}
               </div>
            </section>

            <section>
               <h3 className="text-sm font-semibold text-gray-400 mb-3 flex items-center gap-2"><Users className="w-4 h-4"/> Trending Creators</h3>
               <div className="grid grid-cols-2 gap-3">
                 {[1,2,3,4].map(i => (
                    <div key={i} className="bg-skrim-surface p-4 rounded-2xl flex flex-col items-center gap-2 border border-white/5 relative overflow-hidden group">
                       <div className="absolute inset-0 bg-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                       <AvatarWithRing src={`https://i.pravatar.cc/150?img=${i+20}`} size="lg" />
                       <span className="font-semibold text-sm">Creator {i}</span>
                       <span className="text-[10px] text-gray-400">{(Math.random()*100).toFixed(1)}k followers</span>
                    </div>
                 ))}
               </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
