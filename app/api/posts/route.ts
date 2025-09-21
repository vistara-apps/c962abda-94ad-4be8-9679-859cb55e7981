import { NextRequest, NextResponse } from 'next/server';
import { Post } from '@/lib/types';

// Mock data for development
const posts: Post[] = [
  {
    postId: '1',
    authorId: '1',
    authorName: 'John Doe',
    content: 'Great game today at Central Arena! Looking for more players for next week.',
    timestamp: '2024-01-14T10:30:00Z',
    likes: 12,
    comments: [
      {
        commentId: '1',
        authorId: '2',
        authorName: 'Sarah Smith',
        content: 'Count me in! What day works for you?',
        timestamp: '2024-01-14T11:15:00Z',
      },
    ],
    imageUrl: '/game-photos/game1.jpg',
  },
  {
    postId: '2',
    authorId: '2',
    authorName: 'Sarah Smith',
    content: 'New training drill for beginners: Focus on footwork and paddle positioning.',
    timestamp: '2024-01-13T15:45:00Z',
    likes: 8,
    comments: [],
  },
  {
    postId: '3',
    authorId: '3',
    authorName: 'Mike Wilson',
    content: 'Anyone interested in a casual game this weekend?',
    timestamp: '2024-01-12T09:20:00Z',
    likes: 5,
    comments: [
      {
        commentId: '2',
        authorId: '1',
        authorName: 'John Doe',
        content: 'I\'m available Saturday afternoon!',
        timestamp: '2024-01-12T10:00:00Z',
      },
    ],
  },
];

// GET /api/posts - Get all posts with optional filtering
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const authorId = searchParams.get('authorId');
    const limit = searchParams.get('limit');

    let filteredPosts = posts;

    if (authorId) {
      filteredPosts = filteredPosts.filter(post => post.authorId === authorId);
    }

    // Sort by timestamp (newest first)
    filteredPosts.sort((a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    if (limit) {
      const limitNum = parseInt(limit);
      filteredPosts = filteredPosts.slice(0, limitNum);
    }

    return NextResponse.json({
      success: true,
      data: filteredPosts,
      count: filteredPosts.length,
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}

// POST /api/posts - Create a new post
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { authorId, authorName, content } = body;
    if (!authorId || !authorName || !content) {
      return NextResponse.json(
        { success: false, error: 'Author ID, author name, and content are required' },
        { status: 400 }
      );
    }

    const newPost: Post = {
      postId: (posts.length + 1).toString(),
      authorId,
      authorName,
      content,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: [],
      imageUrl: body.imageUrl,
    };

    posts.push(newPost);

    return NextResponse.json({
      success: true,
      data: newPost,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create post' },
      { status: 500 }
    );
  }
}

