'use client'

import { useState } from 'react'
import { Home, Search, PlusSquare, Heart, User, MessageCircle, Bookmark, Send, MoreHorizontal } from 'lucide-react'

interface Post {
  id: number
  username: string
  avatar: string
  image: string
  likes: number
  caption: string
  timestamp: string
  liked: boolean
  saved: boolean
}

interface Story {
  id: number
  username: string
  avatar: string
  viewed: boolean
}

export default function InstagramClone() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      username: 'travel_enthusiast',
      avatar: '🌍',
      image: '🏔️',
      likes: 1247,
      caption: 'Amazing views from the mountains! #nature #travel',
      timestamp: '2 hours ago',
      liked: false,
      saved: false
    },
    {
      id: 2,
      username: 'foodie_paradise',
      avatar: '🍕',
      image: '🍜',
      caption: 'Best ramen in town! 🍜 #foodie #delicious',
      likes: 856,
      timestamp: '5 hours ago',
      liked: false,
      saved: false
    },
    {
      id: 3,
      username: 'pet_lovers',
      avatar: '🐶',
      image: '🐱',
      caption: 'Meet my new kitten! 😻 #catsofinstagram #cute',
      likes: 2341,
      timestamp: '1 day ago',
      liked: false,
      saved: false
    },
    {
      id: 4,
      username: 'fitness_journey',
      avatar: '💪',
      image: '🏋️',
      caption: 'Morning workout complete! 💪 #fitness #motivation',
      likes: 543,
      timestamp: '1 day ago',
      liked: false,
      saved: false
    }
  ])

  const [stories] = useState<Story[]>([
    { id: 1, username: 'Your Story', avatar: '👤', viewed: false },
    { id: 2, username: 'travel_enthusiast', avatar: '🌍', viewed: false },
    { id: 3, username: 'foodie_paradise', avatar: '🍕', viewed: true },
    { id: 4, username: 'pet_lovers', avatar: '🐶', viewed: false },
    { id: 5, username: 'fitness_journey', avatar: '💪', viewed: true },
    { id: 6, username: 'art_gallery', avatar: '🎨', viewed: false },
    { id: 7, username: 'music_vibes', avatar: '🎵', viewed: false },
  ])

  const handleLike = (postId: number) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ))
  }

  const handleSave = (postId: number) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, saved: !post.saved }
        : post
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-300 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Instagram</h1>
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="w-full relative">
              <input
                type="text"
                placeholder="Search"
                className="w-full bg-gray-100 rounded-lg px-4 py-2 pl-10 outline-none focus:ring-2 focus:ring-gray-300"
              />
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="flex items-center gap-5">
            <Home className="w-6 h-6 cursor-pointer" />
            <MessageCircle className="w-6 h-6 cursor-pointer" />
            <PlusSquare className="w-6 h-6 cursor-pointer" />
            <Heart className="w-6 h-6 cursor-pointer" />
            <User className="w-6 h-6 cursor-pointer" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto pt-20 px-4">
        {/* Stories */}
        <div className="bg-white border border-gray-300 rounded-lg p-4 mb-6">
          <div className="flex gap-4 overflow-x-auto pb-2">
            {stories.map((story) => (
              <div key={story.id} className="flex flex-col items-center gap-1 min-w-fit cursor-pointer">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl ${
                  story.viewed ? 'bg-gray-300' : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500'
                } p-0.5`}>
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                    {story.avatar}
                  </div>
                </div>
                <span className="text-xs max-w-[64px] truncate">{story.username}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Posts Feed */}
        <div className="max-w-2xl mx-auto">
          {posts.map((post) => (
            <div key={post.id} className="bg-white border border-gray-300 rounded-lg mb-6">
              {/* Post Header */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-0.5">
                    <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-xl">
                      {post.avatar}
                    </div>
                  </div>
                  <span className="font-semibold text-sm">{post.username}</span>
                </div>
                <MoreHorizontal className="w-6 h-6 cursor-pointer" />
              </div>

              {/* Post Image */}
              <div className="w-full aspect-square bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-9xl">
                {post.image}
              </div>

              {/* Post Actions */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4">
                    <Heart
                      className={`w-7 h-7 cursor-pointer transition-colors ${post.liked ? 'fill-red-500 text-red-500' : ''}`}
                      onClick={() => handleLike(post.id)}
                    />
                    <MessageCircle className="w-7 h-7 cursor-pointer" />
                    <Send className="w-7 h-7 cursor-pointer" />
                  </div>
                  <Bookmark
                    className={`w-6 h-6 cursor-pointer ${post.saved ? 'fill-black' : ''}`}
                    onClick={() => handleSave(post.id)}
                  />
                </div>

                {/* Likes */}
                <div className="font-semibold text-sm mb-2">
                  {post.likes.toLocaleString()} likes
                </div>

                {/* Caption */}
                <div className="text-sm mb-2">
                  <span className="font-semibold mr-2">{post.username}</span>
                  {post.caption}
                </div>

                {/* Timestamp */}
                <div className="text-xs text-gray-400">
                  {post.timestamp}
                </div>
              </div>

              {/* Comment Input */}
              <div className="border-t border-gray-300 p-4">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  className="w-full outline-none text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-300 z-50">
        <div className="flex items-center justify-around h-14">
          <Home className="w-6 h-6" />
          <Search className="w-6 h-6" />
          <PlusSquare className="w-6 h-6" />
          <Heart className="w-6 h-6" />
          <User className="w-6 h-6" />
        </div>
      </nav>
    </div>
  )
}
