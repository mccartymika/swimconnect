'use client'

import { useState, useEffect } from 'react'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useRouter } from 'next/navigation'

export default function Feed() {
  const [user, setUser] = useState<any>(null)
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClientComponentClient()

  useEffect(() => {
    checkUserAndLoadPosts()
  }, [])

  const checkUserAndLoadPosts = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      router.push('/login')
      return
    }
    
    setUser(user)
    await loadPosts()
    setLoading(false)
  }

  const loadPosts = async () => {
    const { data, error } = await supabase
  .from('posts')
  .select('*')
  .order('created_at', { ascending: false })

if (error) {
  console.error('Error loading posts:', error)
}

    if (data) {
      setPosts(data)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-blue-100">
        <div className="text-xl text-blue-600">Loading feed...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <a href="/" className="text-2xl font-bold text-blue-600">🏊‍♂️ SwimConnect</a>
            </div>
            
            <div className="flex items-center space-x-4">
              <a
                href="/feed"
                className="text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                Feed
              </a>
              <a
                href="/profile"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition"
              >
                Profile
              </a>
              <button
                onClick={handleLogout}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Create Post Button */}
        <div className="mb-6">
          <a
            href="/create-post"
            className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 px-4 rounded-lg font-medium transition shadow-lg"
          >
            + Create New Post
          </a>
        </div>

        {/* Feed Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Feed</h1>

        {/* Posts */}
        {posts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🏊‍♂️</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No posts yet!</h2>
            <p className="text-gray-600 mb-6">Be the first to share your swim times.</p>
            <a
              href="/create-post"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg font-medium transition"
            >
              Create First Post
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-lg p-6">
                {/* Post Header */}
                <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
  🏊
</div>
<div className="ml-3">
  <p className="font-semibold text-gray-900">
    Swimmer
  </p>
</div>
                </div>

                {/* Post Content */}
                {post.content && (
                  <p className="text-gray-800 mb-3">{post.content}</p>
                )}

                {/* Swim Details */}
                {(post.event_name || post.time_seconds || post.meet_name) && (
                  <div className="bg-blue-50 rounded-lg p-4 mb-3">
                    {post.event_name && (
                      <p className="font-semibold text-blue-900 mb-1">
                        Event: {post.event_name}
                      </p>
                    )}
                    {post.time_seconds && (
                      <p className="text-blue-800 text-2xl font-bold mb-1">
                        Time: {formatTime(post.time_seconds)}
                      </p>
                    )}
                    {post.meet_name && (
                      <p className="text-sm text-gray-600">
                        📍 {post.meet_name}
                        {post.meet_date && ` • ${new Date(post.meet_date).toLocaleDateString()}`}
                      </p>
                    )}
                  </div>
                )}

                {/* Post Image */}
                {post.image_url && (
                  <img
                    src={post.image_url}
                    alt="Post"
                    className="w-full rounded-lg mb-3"
                  />
                )}

                {/* Post Footer */}
                <div className="flex items-center justify-between text-sm text-gray-500 pt-3 border-t">
                  <span>{new Date(post.created_at).toLocaleDateString()}</span>
                  <div className="flex space-x-4">
                    <button className="hover:text-blue-600 transition">👍 Like</button>
                    <button className="hover:text-blue-600 transition">💬 Comment</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = (seconds % 60).toFixed(2)
  
  if (mins > 0) {
    return `${mins}:${secs.padStart(5, '0')}`
  }
  return secs
}