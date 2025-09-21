'use client';

import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { Post } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface PostCardProps {
  post: Post;
  variant?: 'withImage' | 'textOnly';
  onLike?: (postId: string) => void;
  onComment?: (postId: string) => void;
  onShare?: (postId: string) => void;
}

export function PostCard({ post, variant = 'textOnly', onLike, onComment, onShare }: PostCardProps) {
  const hasImage = variant === 'withImage' && post.imageUrl;

  return (
    <div className="card p-6 space-y-4 hover:scale-[1.02] transition-transform duration-200">
      {/* Post Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-primary font-medium text-sm">
              {post.authorName.slice(0, 2).toUpperCase()}
            </span>
          </div>
          <div>
            <h3 className="font-medium text-foreground">{post.authorName}</h3>
            <p className="text-xs text-muted-foreground">
              {formatDate(post.timestamp)}
            </p>
          </div>
        </div>
        <button className="p-1 rounded-full hover:bg-muted transition-colors duration-200">
          <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Post Content */}
      <div className="space-y-3">
        <p className="text-foreground text-sm leading-relaxed">
          {post.content}
        </p>

        {hasImage && (
          <div className="rounded-lg overflow-hidden border border-border">
            <img
              src={post.imageUrl}
              alt="Post image"
              className="w-full h-48 object-cover"
            />
          </div>
        )}
      </div>

      {/* Post Actions */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => onLike?.(post.postId)}
            className="flex items-center space-x-2 text-muted-foreground hover:text-destructive transition-colors duration-200"
          >
            <Heart className="w-4 h-4" />
            <span className="text-sm">{post.likes}</span>
          </button>
          <button
            onClick={() => onComment?.(post.postId)}
            className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm">{post.comments.length}</span>
          </button>
        </div>
        <button
          onClick={() => onShare?.(post.postId)}
          className="text-muted-foreground hover:text-accent transition-colors duration-200"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* Comments Preview */}
      {post.comments.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-border">
          {post.comments.slice(0, 2).map((comment) => (
            <div key={comment.commentId} className="flex items-start space-x-2">
              <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-foreground">
                  {comment.authorName.slice(0, 1).toUpperCase()}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-xs text-foreground">
                  <span className="font-medium">{comment.authorName}</span>{' '}
                  {comment.content}
                </p>
              </div>
            </div>
          ))}
          {post.comments.length > 2 && (
            <button className="text-xs text-accent hover:text-accent/80 transition-colors duration-200">
              View all {post.comments.length} comments
            </button>
          )}
        </div>
      )}
    </div>
  );
}
