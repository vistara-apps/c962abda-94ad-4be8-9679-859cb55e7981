import { NextRequest, NextResponse } from 'next/server';
import { Game } from '@/lib/types';

// Mock data for development
const games: Game[] = [
  {
    gameId: '1',
    courtId: '1',
    dateTime: '2024-01-15T14:00:00Z',
    players: ['1', '2'],
    status: 'scheduled',
    organizerId: '1',
  },
  {
    gameId: '2',
    courtId: '2',
    dateTime: '2024-01-16T16:00:00Z',
    players: ['2', '3'],
    status: 'in-progress',
    organizerId: '2',
  },
  {
    gameId: '3',
    courtId: '3',
    dateTime: '2024-01-17T10:00:00Z',
    players: ['1'],
    status: 'scheduled',
    organizerId: '1',
  },
];

// GET /api/games - Get all games with optional filtering
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const courtId = searchParams.get('courtId');
    const organizerId = searchParams.get('organizerId');

    let filteredGames = games;

    if (status) {
      filteredGames = filteredGames.filter(game => game.status === status);
    }

    if (courtId) {
      filteredGames = filteredGames.filter(game => game.courtId === courtId);
    }

    if (organizerId) {
      filteredGames = filteredGames.filter(game => game.organizerId === organizerId);
    }

    return NextResponse.json({
      success: true,
      data: filteredGames,
      count: filteredGames.length,
    });
  } catch (error) {
    console.error('Error fetching games:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch games' },
      { status: 500 }
    );
  }
}

// POST /api/games - Create a new game
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { courtId, dateTime, organizerId } = body;
    if (!courtId || !dateTime || !organizerId) {
      return NextResponse.json(
        { success: false, error: 'Court ID, date/time, and organizer ID are required' },
        { status: 400 }
      );
    }

    const newGame: Game = {
      gameId: (games.length + 1).toString(),
      courtId,
      dateTime,
      players: body.players || [organizerId],
      status: 'scheduled',
      organizerId,
    };

    games.push(newGame);

    return NextResponse.json({
      success: true,
      data: newGame,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating game:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create game' },
      { status: 500 }
    );
  }
}

