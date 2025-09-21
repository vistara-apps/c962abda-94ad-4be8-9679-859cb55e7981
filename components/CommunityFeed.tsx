'use client';

import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { formatDate } from '@/lib/utils';

const posts = [
  {
    id: '1',
    author: 'JanK',
    authorAvatar: 'JK',
    content: 'Just finished an amazing training session! The new serving technique is really paying off. Who wants to practice together this weekend?',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    likes: 12,
    comments: 3,
    skillLevel: 'advanced',
  },
  {
    id: '2',
    author: 'PetraM',
    authorAvatar: 'PM',
    content: 'Looking for beginner-friendly games in Prague area. New to nohejbal but very excited to learn!',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    likes: 8,
    comments: 5,
    skillLevel: 'beginner',
  },
  {
    id: '3',
    author: 'TomasV',
    authorAvatar: 'TV',
    content: 'Great tournament yesterday! Congratulations to all participants. The level of play keeps getting better every year.',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 24,
    comments: 8,
    skillLevel: 'intermediate',
  },
];

export function CommunityFeed() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Community Feed</h2>
        <button className="btn-secondary text-sm">
          New Post
        </button>
      </div>
      
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="card p-6 space-y-4">
            {/* Post Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-accent-foreground font-medium text-sm">
                    {post.authorAvatar}
                  </span>
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{post.author}</h3>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(post.timestamp)} • {post.skillLevel}
                  </p>
                </div>
              </div>
              <button className="p-1 rounded-full hover:bg-muted transition-colors duration-200">
                <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            {/* Post Content */}
            <p className="text-foreground text-sm leading-relaxed">
              {post.content}
            </p>

            {/* Post Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-2 text-muted-foreground hover:text-red-400 transition-colors duration-200">
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button className="flex items-center space-x-2 text-muted-foreground hover:text-blue-400 transition-colors duration-200">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{post.comments}</span>
                </button>
              </div>
              <button className="text-muted-foreground hover:text-accent transition-colors duration-200">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        
        <button className="w-full text-center text-sm text-accent hover:text-accent/80 transition-colors duration-200 py-2">
          Load more posts
        </button>
      </div>
    </section>
  );
}
