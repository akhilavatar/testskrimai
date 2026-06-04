export const mockUsers = Array.from({ length: 10 }).map((_, i) => ({
  id: `user_${i + 1}`,
  username: `user${i + 1}_official`,
  displayName: `User ${i + 1}`,
  avatar: `https://i.pravatar.cc/150?img=${(i % 70) + 1}`,
  isVerified: i % 3 === 0,
  bio: `This is a mock bio for User ${i + 1}. Living the dream! ✨`,
  followers: Math.floor(Math.random() * 100000),
  following: Math.floor(Math.random() * 1000),
}));

export const mockPosts = Array.from({ length: 20 }).map((_, i) => ({
  id: `post_${i + 1}`,
  userId: mockUsers[i % mockUsers.length].id,
  user: mockUsers[i % mockUsers.length].displayName,
  handle: `@${mockUsers[i % mockUsers.length].username}`,
  avatar: mockUsers[i % mockUsers.length].avatar,
  image: `https://picsum.photos/400/400?random=${i}`,
  caption: `This is an amazing mock post #${i + 1}! #mock #data #skrimchat`,
  likes: Math.floor(Math.random() * 50000),
  comments: Math.floor(Math.random() * 1000),
  shares: Math.floor(Math.random() * 500),
  time: `${i + 1}h ago`,
  audioContext: `♫ Trending Audio ${i}`,
  isLiked: false,
  isSaved: false,
}));

export const mockStories = Array.from({ length: 10 }).map((_, i) => ({
  id: `story_${i + 1}`,
  userId: mockUsers[i % mockUsers.length].id,
  user: mockUsers[i % mockUsers.length].username,
  avatar: mockUsers[i % mockUsers.length].avatar,
  image: `https://picsum.photos/400/700?random=${i + 100}`,
  hasStory: true,
  isAdd: false,
}));

export const mockReels = Array.from({ length: 10 }).map((_, i) => ({
  id: `reel_${i + 1}`,
  user: mockUsers[i % mockUsers.length].displayName,
  handle: `@${mockUsers[i % mockUsers.length].username}`,
  avatar: mockUsers[i % mockUsers.length].avatar,
  videoImageHover: `https://picsum.photos/400/700?random=${i + 200}`,
  caption: `Watching the sunset code run! 🌇🚀 #coding #reels #${i}`,
  audio: `Original Audio - ${mockUsers[i % mockUsers.length].displayName}`,
  likes: `${Math.floor(Math.random() * 100)}K`,
  comments: `${Math.floor(Math.random() * 5)}K`,
  shares: `${Math.floor(Math.random() * 10)}K`,
}));

export const mockChats = Array.from({ length: 5 }).map((_, i) => ({
  id: `chat_${i + 1}`,
  name: i === 2 ? "Creator Group Hub" : mockUsers[i % mockUsers.length].displayName,
  avatar: i === 2 ? "https://picsum.photos/100/100?random=999" : mockUsers[i % mockUsers.length].avatar,
  msg: `Hey, how are things going? Let's catch up later!`,
  time: `${i * 2 + 1}m`,
  unread: i === 0 || i === 2 ? Math.floor(Math.random() * 5) + 1 : 0,
  isVeil: i % 2 !== 0,
}));

export const mockMessages = Array.from({ length: 20 }).map((_, i) => ({
  id: `msg_${i + 1}`,
  senderId: i % 2 === 0 ? "me" : mockUsers[0].id,
  text: i % 2 === 0 ? "That sounds awesome! 😎" : "Check out this new feature I built today.",
  type: "text", // text, image, voice, gif
  time: "10:00 AM",
  read: true,
}));

export const mockNotifications = Array.from({ length: 10 }).map((_, i) => ({
  id: `notif_${i + 1}`,
  type: ["like", "comment", "mention", "follow"][i % 4],
  user: mockUsers[i % mockUsers.length].displayName,
  avatar: mockUsers[i % mockUsers.length].avatar,
  text: ["liked your post", "commented on your reel", "mentioned you in a story", "started following you"][i % 4],
  time: `${i + 1}h ago`,
  isRead: i > 2,
}));

export const mockCommunities = Array.from({ length: 5 }).map((_, i) => ({
  id: `comm_${i + 1}`,
  name: ["Travel Lovers", "Tech Talk", "Creators Hub", "Music Vibes", "Web3 Builders"][i],
  members: `${Math.floor(Math.random() * 50) + 1}K members`,
  avatar: `https://picsum.photos/100/100?random=${500 + i}`,
  isPaid: i === 2,
}));

export const mockAds = Array.from({ length: 3 }).map((_, i) => ({
  id: `ad_${i + 1}`,
  name: `Campaign ${i + 1}`,
  status: ["Active", "Paused", "Ended"][i],
  impressions: `${Math.floor(Math.random() * 500)}K`,
  clicks: `${Math.floor(Math.random() * 50)}K`,
  spend: `$${Math.floor(Math.random() * 1000)}`,
}));

export const mockCreatorStats = {
  totalViews: "1.2M",
  followersGrowth: "25.4K",
  reach: "850K",
  engagement: "12.6%",
  chartData: [20, 45, 28, 80, 99, 43, 65]
};

export const mockAdminData = {
  reportsQueue: 153,
  contentModeration: 24,
  userManagement: "8.4K",
  chartData: [100, 150, 120, 200, 180, 250, 300]
};
