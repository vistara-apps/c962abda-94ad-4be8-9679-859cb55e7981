'use client';

import { useState, useEffect } from 'react';
import { NavigationBar } from '@/components/NavigationBar';
import { PostCard } from '@/components/PostCard';
import { CreatePost } from '@/components/CreatePost';
import { Post } from '@/lib/types';
import { MessageSquare, TrendingUp } from 'lucide-react';

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreatePost, setShowCreatePost] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts?limit=20');
      const data = await response.json();
      if (data.success) {
        setPosts(data.data);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost: Post) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
    setShowCreatePost(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationBar />
        <div className="container py-8">
          <div className="flex justify-center items-center h-64">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />

      <main className="container py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="text-center flex-1">
            <h1 className="text-4xl font-bold text-foreground">
              Community Hub
            </h1>
            <p className="text-lg text-muted-foreground mt-2">
              Connect with fellow nohejbal enthusiasts, share highlights, and discuss strategies.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <MessageSquare className="w-5 h-5 text-primary" />
            </div>
            <div className="text-2xl font-bold text-primary">{posts.length}</div>
            <div className="text-sm text-muted-foreground">Posts Today</div>
          </div>
          <div className="card p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div className="text-2xl font-bold text-accent">247</div>
            <div className="text-sm text-muted-foreground">Active Members</div>
          </div>
          <div className="card p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <MessageSquare className="w-5 h-5 text-secondary-600" />
            </div>
            <div className="text-2xl font-bold text-secondary-600">89</div>
            <div className="text-sm text-muted-foreground">Comments Today</div>
          </div>
        </div>

        {/* Create Post Button */}
        <div className="text-center">
          <button
            onClick={() => setShowCreatePost(true)}
            className="btn-primary"
          >
            Share Your Thoughts
          </button>
        </div>

        {/* Create Post Modal */}
        {showCreatePost && (
          <CreatePost
            onPostCreated={handlePostCreated}
            onCancel={() => setShowCreatePost(false)}
          />
        )}

        {/* Posts Feed */}
        {posts.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">
              No posts yet. Be the first to share something!
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <PostCard key={post.postId} post={post} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

