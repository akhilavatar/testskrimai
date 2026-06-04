import React, { useState, useEffect } from 'react';
import { Settings, Image, PlaySquare, Edit3, LogOut, Shield, DollarSign, BarChart3, Users, Bell } from 'lucide-react';
import { AvatarWithRing } from '../components/ui';
import { mockUsers, mockPosts } from '../lib/mock/mockData';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';

export default function IdentityScreen() {
  const { setAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    // simulate loading current user
    const localUser = localStorage.getItem('skrimchat_user');
    if (localUser) {
      setUser(JSON.parse(localUser));
    } else {
      setUser(mockUsers[0]);
    }
    setPosts(mockPosts.slice(0, 9)); // load some mock posts for grid
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('skrimchat_user');
    setAuthenticated(false);
  };

  if (!user) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="w-full h-full flex flex-col pt-6 pb-24 overflow-y-auto no-scrollbar">
      <header className="px-4 pb-2 flex justify-between items-center sticky top-0 bg-skrim-bg/90 backdrop-blur-md z-40">
        <h1 className="text-xl font-bold tracking-tight">@{user.username}</h1>
        <div className="flex gap-4">
           <Edit3 className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white" onClick={() => setIsEditing(true)} />
           <LogOut className="w-5 h-5 text-red-400 cursor-pointer hover:text-red-300" onClick={handleLogout} />
           <Settings className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white" />
        </div>
      </header>

      {/* Profile Info */}
      <div className="px-6 py-4 flex flex-col items-center border-b border-white/5">
        <div className="relative mb-4">
           <AvatarWithRing src={user.avatar} size="lg" className="w-24 h-24" />
        </div>
        <h2 className="text-xl font-bold">{user.displayName}</h2>
        <p className="text-sm text-gray-400 mt-1 max-w-xs text-center">{user.bio || "Welcome to my SkrimChat Identity"}</p>
        
        <div className="flex gap-6 mt-4 w-full justify-center">
           <div className="flex flex-col items-center">
             <span className="font-bold">{posts.length}</span>
             <span className="text-[10px] text-gray-400 uppercase tracking-wider">Posts</span>
           </div>
           <div className="flex flex-col items-center">
             <span className="font-bold">{user.followers > 1000 ? (user.followers / 1000).toFixed(1) + 'K' : user.followers}</span>
             <span className="text-[10px] text-gray-400 uppercase tracking-wider">Followers</span>
           </div>
           <div className="flex flex-col items-center">
             <span className="font-bold">{user.following}</span>
             <span className="text-[10px] text-gray-400 uppercase tracking-wider">Following</span>
           </div>
        </div>

        <div className="mt-6 flex gap-3 w-full max-w-xs">
           <button 
             className={`flex-1 py-2 rounded-xl text-sm font-semibold transition ${following ? 'bg-skrim-surface border border-white/10 text-white' : 'bg-neon-purple text-white shadow-neon-purple'}`}
             onClick={() => setFollowing(!following)}
           >
             {following ? 'Following' : 'Follow'}
           </button>
           <button className="flex-1 py-2 bg-skrim-surface border border-white/10 rounded-xl text-sm font-semibold text-white">Share</button>
        </div>
      </div>

      {/* Quick Nav for Mock Testing */}
      <div className="px-4 py-4 grid grid-cols-5 gap-2 border-b border-white/5 bg-black/50">
         <div className="flex flex-col items-center justify-center gap-1 cursor-pointer group" onClick={() => navigate('/signal')}>
            <div className="w-10 h-10 rounded-full bg-skrim-surface flex items-center justify-center group-active:scale-95 transition-transform"><Bell className="w-5 h-5 text-gray-300" /></div>
            <span className="text-[9px] text-gray-400 font-medium">Signal</span>
         </div>
         <div className="flex flex-col items-center justify-center gap-1 cursor-pointer group" onClick={() => navigate('/communities')}>
            <div className="w-10 h-10 rounded-full bg-skrim-surface flex items-center justify-center group-active:scale-95 transition-transform"><Users className="w-5 h-5 text-gray-300" /></div>
            <span className="text-[9px] text-gray-400 font-medium">Spaces</span>
         </div>
         <div className="flex flex-col items-center justify-center gap-1 cursor-pointer group" onClick={() => navigate('/creator')}>
            <div className="w-10 h-10 rounded-full bg-neon-purple/10 flex items-center justify-center group-active:scale-95 transition-transform border border-neon-purple/30"><BarChart3 className="w-5 h-5 text-neon-purple" /></div>
            <span className="text-[9px] text-neon-purple font-bold">Creator</span>
         </div>
         <div className="flex flex-col items-center justify-center gap-1 cursor-pointer group" onClick={() => navigate('/promote')}>
            <div className="w-10 h-10 rounded-full bg-neon-blue/10 flex items-center justify-center group-active:scale-95 transition-transform border border-neon-blue/30"><DollarSign className="w-5 h-5 text-neon-blue" /></div>
            <span className="text-[9px] text-neon-blue font-bold">Promote</span>
         </div>
         <div className="flex flex-col items-center justify-center gap-1 cursor-pointer group" onClick={() => navigate('/admin')}>
            <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center group-active:scale-95 transition-transform border border-red-500/30"><Shield className="w-5 h-5 text-red-500" /></div>
            <span className="text-[9px] text-red-500 font-bold">Admin</span>
         </div>
      </div>

      {/* Grid Tabs */}
      <div className="flex w-full border-b border-white/5">
        <div className="flex-1 py-4 flex justify-center border-b-2 border-neon-purple text-neon-purple">
          <Image className="w-5 h-5" />
        </div>
        <div className="flex-1 py-4 flex justify-center text-gray-500">
          <PlaySquare className="w-5 h-5" />
        </div>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-3 gap-0.5 mt-0.5">
         {posts.map((post, i) => (
           <div key={post.id} className="aspect-square bg-skrim-surface relative group">
             <img src={`https://picsum.photos/400/400?random=${i+10}`} alt="post" className="w-full h-full object-cover" />
           </div>
         ))}
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
         <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-skrim-surface rounded-2xl w-full max-w-sm p-6 border border-white/10">
               <h3 className="text-xl font-bold mb-4">Edit Profile</h3>
               <input type="text" defaultValue={user.displayName} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 mb-3 text-sm focus:outline-none focus:border-neon-purple/50" />
               <textarea defaultValue={user.bio} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 mb-4 text-sm focus:outline-none focus:border-neon-purple/50 min-h-[80px]" />
               <div className="flex gap-3">
                  <button onClick={() => setIsEditing(false)} className="flex-1 py-2 border border-white/10 rounded-xl text-sm font-semibold text-white/70">Cancel</button>
                  <button onClick={() => setIsEditing(false)} className="flex-1 py-2 bg-neon-purple rounded-xl text-sm font-semibold text-white shadow-neon-purple">Save</button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
