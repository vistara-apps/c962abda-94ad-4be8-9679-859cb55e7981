import { NextRequest, NextResponse } from 'next/server';
import { User } from '@/lib/types';

// Mock data for development - in production, this would connect to a database
let users: User[] = [
  {
    userId: '1',
    username: 'johndoe',
    skillLevel: 'intermediate',
    availability: ['monday', 'wednesday', 'friday'],
    bio: 'Passionate nohejbal player looking for regular games',
    profilePicUrl: '/avatars/john.jpg',
    contactInfo: 'john@example.com',
  },
  {
    userId: '2',
    username: 'sarahsmith',
    skillLevel: 'advanced',
    availability: ['tuesday', 'thursday', 'saturday'],
    bio: 'Competitive player and coach',
    profilePicUrl: '/avatars/sarah.jpg',
    contactInfo: 'sarah@example.com',
  },
  {
    userId: '3',
    username: 'mikewilson',
    skillLevel: 'beginner',
    availability: ['weekends'],
    bio: 'New to nohejbal, excited to learn!',
    profilePicUrl: '/avatars/mike.jpg',
    contactInfo: 'mike@example.com',
  },
];

// GET /api/users - Get all users with optional filtering
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const skillLevel = searchParams.get('skillLevel');
    const availability = searchParams.get('availability');

    let filteredUsers = users;

    if (skillLevel) {
      filteredUsers = filteredUsers.filter(user => user.skillLevel === skillLevel);
    }

    if (availability) {
      filteredUsers = filteredUsers.filter(user =>
        user.availability.some(day => day.toLowerCase().includes(availability.toLowerCase()))
      );
    }

    return NextResponse.json({
      success: true,
      data: filteredUsers,
      count: filteredUsers.length,
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

// POST /api/users - Create a new user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { username, skillLevel } = body;
    if (!username || !skillLevel) {
      return NextResponse.json(
        { success: false, error: 'Username and skill level are required' },
        { status: 400 }
      );
    }

    // Check if username already exists
    const existingUser = users.find(user => user.username === username);
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'Username already exists' },
        { status: 409 }
      );
    }

    const newUser: User = {
      userId: (users.length + 1).toString(),
      username,
      skillLevel,
      availability: body.availability || [],
      bio: body.bio || '',
      profilePicUrl: body.profilePicUrl,
      contactInfo: body.contactInfo || '',
    };

    users.push(newUser);

    return NextResponse.json({
      success: true,
      data: newUser,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create user' },
      { status: 500 }
    );
  }
}

