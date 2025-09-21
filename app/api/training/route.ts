import { NextRequest, NextResponse } from 'next/server';
import { TrainingModule } from '@/lib/types';

// Mock data for development
const trainingModules: TrainingModule[] = [
  {
    moduleId: '1',
    title: 'Beginner Footwork Fundamentals',
    description: 'Master the basic footwork patterns essential for nohejbal movement and positioning.',
    videoUrl: 'https://example.com/videos/footwork-basics.mp4',
    coachId: '2',
    coachName: 'Sarah Smith',
    difficultyLevel: 'beginner',
    duration: 15,
  },
  {
    moduleId: '2',
    title: 'Advanced Paddle Techniques',
    description: 'Learn advanced paddle control, spin shots, and defensive positioning.',
    videoUrl: 'https://example.com/videos/advanced-paddle.mp4',
    coachId: '2',
    coachName: 'Sarah Smith',
    difficultyLevel: 'advanced',
    duration: 25,
  },
  {
    moduleId: '3',
    title: 'Intermediate Strategy and Tactics',
    description: 'Develop game strategy, court positioning, and partner coordination.',
    videoUrl: 'https://example.com/videos/strategy-tactics.mp4',
    coachId: '2',
    coachName: 'Sarah Smith',
    difficultyLevel: 'intermediate',
    duration: 20,
  },
  {
    moduleId: '4',
    title: 'Fitness Training for Nohejbal',
    description: 'Build the strength, agility, and endurance needed for competitive play.',
    videoUrl: 'https://example.com/videos/fitness-training.mp4',
    coachId: '1',
    coachName: 'John Doe',
    difficultyLevel: 'intermediate',
    duration: 30,
  },
  {
    moduleId: '5',
    title: 'Youth Development Drills',
    description: 'Fun and engaging drills designed specifically for young players.',
    videoUrl: 'https://example.com/videos/youth-drills.mp4',
    coachId: '2',
    coachName: 'Sarah Smith',
    difficultyLevel: 'beginner',
    duration: 18,
  },
];

// GET /api/training - Get all training modules with optional filtering
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const difficultyLevel = searchParams.get('difficultyLevel');
    const coachId = searchParams.get('coachId');

    let filteredModules = trainingModules;

    if (difficultyLevel) {
      filteredModules = filteredModules.filter(module =>
        module.difficultyLevel === difficultyLevel
      );
    }

    if (coachId) {
      filteredModules = filteredModules.filter(module => module.coachId === coachId);
    }

    return NextResponse.json({
      success: true,
      data: filteredModules,
      count: filteredModules.length,
    });
  } catch (error) {
    console.error('Error fetching training modules:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch training modules' },
      { status: 500 }
    );
  }
}

// POST /api/training - Create a new training module (coach/admin only)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { title, description, coachId, coachName, difficultyLevel, duration } = body;
    if (!title || !description || !coachId || !coachName || !difficultyLevel || !duration) {
      return NextResponse.json(
        { success: false, error: 'Title, description, coach info, difficulty level, and duration are required' },
        { status: 400 }
      );
    }

    const newModule: TrainingModule = {
      moduleId: (trainingModules.length + 1).toString(),
      title,
      description,
      videoUrl: body.videoUrl,
      coachId,
      coachName,
      difficultyLevel,
      duration: Number(duration),
    };

    trainingModules.push(newModule);

    return NextResponse.json({
      success: true,
      data: newModule,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating training module:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create training module' },
      { status: 500 }
    );
  }
}

