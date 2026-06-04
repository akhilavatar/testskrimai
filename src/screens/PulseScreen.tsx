import React, { useEffect, useState } from 'react';
import { AvatarWithRing } from '../components/ui';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import { getPosts, getStories, likePost } from '../lib/mock/mockServices';

export default function PulseScreen() {
  const [posts, setPosts] = useState<any[]>([]);
  const [stories, setStories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [fetchedPosts, fetchedStories] = await Promise.all([
        getPosts(),
        getStories()
      ]);
      setPosts(fetchedPosts);
      
      // Inject "Your Story" as first element
      setStories([{
        id: "your_story_add",
        user: "Your Story",
        avatar: "https://i.pravatar.cc/150?img=11",
        hasStory: false,
        isAdd: true,
      }, ...fetchedStories]);
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleLike = async (postId: string) => {
    const updatedPosts = posts.map(p => {
      if (p.id === postId) {
        return { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 };
      }
      return p;
    });
    setPosts(updatedPosts);
    await likePost(postId);
  };

  return (
    <div className="w-full h-full overflow-y-auto no-scrollbar pb-24">
      {/* Header */}
      <header className="flex items-center justify-between px-4 pt-6 pb-2 sticky top-0 bg-skrim-bg/80 backdrop-blur-md z-40">
        <h1 className="text-2xl font-bold tracking-tight">Pulse</h1>
        <div className="w-8 h-8 rounded-full bg-skrim-surface flex items-center justify-center relative">
           <div className="absolute top-2 right-2 w-2 h-2 bg-neon-purple rounded-full shadow-neon-purple animate-pulse" />
           <MessageCircle className="w-4 h-4 text-white" />
        </div>
      </header>

      {/* Sparks (Stories) */}
      <div className="px-4 py-4 border-b border-white/5 overflow-hidden">
        <div className="flex gap-4 overflow-x-auto no-scrollbar w-full whitespace-nowrap">
          {loading ? (
             // Skeletons
             Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-1 min-w-[72px] opacity-50 animate-pulse">
                  <div className="w-16 h-16 rounded-full bg-skrim-surface" />
                  <div className="w-10 h-2 bg-skrim-surface rounded" />
                </div>
             ))
          ) : stories.map(story => (
            <div key={story.id} className="flex flex-col items-center gap-1 min-w-[72px] shrink-0">
              <div className="relative">
                <AvatarWithRing src={story.avatar || story.image} size="lg" isStory={story.hasStory} />
                {story.isAdd && (
                  <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-neon-purple flex items-center justify-center border-2 border-skrim-bg">
                    <span className="text-white text-xs font-bold leading-none">+</span>
                  </div>
                )}
              </div>
              <span className="text-[11px] font-medium text-gray-300 truncate w-16 text-center">{story.user}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Hashtags */}
      <div className="px-4 py-3 pb-0 flex gap-2 overflow-x-auto no-scrollbar w-full whitespace-nowrap shrink-0">
         {['#ForYou', '#Trending', '#DigitalArt', '#Photography'].map(tag => (
            <span key={tag} className="px-3 py-1.5 rounded-full bg-skrim-surface text-xs font-medium text-gray-300 border border-white/5 whitespace-nowrap mb-1">
              {tag}
            </span>
         ))}
      </div>

      {/* Posts Feed */}
      <div className="flex flex-col gap-6 p-4">
        {loading ? (
          Array.from({length: 3}).map((_, i) => (
            <div key={i} className="flex flex-col gap-3 pb-6 border-b border-white/5 animate-pulse opacity-50">
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-skrim-surface"/><div className="w-24 h-4 bg-skrim-surface rounded"/></div>
              <div className="w-full aspect-square rounded-2xl bg-skrim-surface" />
              <div className="w-full h-8 bg-skrim-surface rounded" />
            </div>
          ))
        ) : posts.map(post => (
          <div key={post.id} className="flex flex-col gap-3 pb-6 border-b border-white/5">
            {/* Post Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AvatarWithRing src={post.avatar} size="sm" isStory={true} />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">{post.user}</span>
                  <span className="text-xs text-gray-500">{post.handle} • {post.time}</span>
                </div>
              </div>
              <MoreHorizontal className="w-5 h-5 text-gray-500" />
            </div>

            {/* Post Image */}
            <div className="w-full rounded-2xl overflow-hidden aspect-square relative group">
              <img src={post.image} alt="post" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md rounded-full px-3 py-1 flex items-center gap-1.5">
                <span className="text-[10px] text-white/90 truncate max-w-[120px]">{post.audioContext}</span>
              </div>
            </div>

            {/* Post Actions */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex gap-4">
                  <div className="flex items-center gap-1.5 group cursor-pointer" onClick={() => handleLike(post.id)}>
                    <Heart className={`w-6 h-6 transition-transform group-active:scale-75 ${post.isLiked ? 'text-red-500 fill-red-500' : 'text-white'}`} />
                    <span className="text-xs font-medium text-gray-300">{post.likes.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1.5 group cursor-pointer">
                    <MessageCircle className="w-6 h-6 text-white group-active:scale-75 transition-transform" />
                    <span className="text-xs font-medium text-gray-300">{post.comments.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1.5 group cursor-pointer">
                    <Share2 className="w-6 h-6 text-white group-active:scale-75 transition-transform" />
                    <span className="text-xs font-medium text-gray-300">{post.shares.toLocaleString()}</span>
                  </div>
                </div>
                <Bookmark className="w-6 h-6 text-white" />
              </div>

              {/* Caption */}
              <div className="text-sm leading-relaxed">
                <span className="font-semibold mr-2">{post.user}</span>
                <span className="text-gray-300">{post.caption.split(' ').map((word: string, i: number) => word.startsWith('#') ? <span key={i} className="text-neon-blue">{word} </span> : word + ' ')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
