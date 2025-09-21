import { NextRequest, NextResponse } from 'next/server';
import { User } from '@/lib/types';

// Import the users array from the parent route
// In a real app, this would be a database connection
const getUsers = () => {
  // This is a simplified approach - in production, use a proper database
  return [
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
};

// GET /api/users/[userId] - Get a specific user
export async function GET(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const users = getUsers();
    const user = users.find(u => u.userId === params.userId);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch user' },
      { status: 500 }
    );
  }
}

// PUT /api/users/[userId] - Update a user
export async function PUT(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const body = await request.json();
    const users = getUsers();

    const userIndex = users.findIndex(u => u.userId === params.userId);

    if (userIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Update user data
    const updatedUser: User = {
      ...users[userIndex],
      ...body,
      userId: params.userId, // Ensure userId doesn't change
    };

    users[userIndex] = updatedUser;

    return NextResponse.json({
      success: true,
      data: updatedUser,
    });
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

// DELETE /api/users/[userId] - Delete a user
export async function DELETE(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const users = getUsers();
    const userIndex = users.findIndex(u => u.userId === params.userId);

    if (userIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    const deletedUser = users.splice(userIndex, 1)[0];

    return NextResponse.json({
      success: true,
      data: deletedUser,
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete user' },
      { status: 500 }
    );
  }
}

