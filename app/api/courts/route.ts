import { NextRequest, NextResponse } from 'next/server';
import { Court } from '@/lib/types';

// Mock data for development
const courts: Court[] = [
  {
    courtId: '1',
    name: 'Central Nohejbal Arena',
    location: '123 Main St, Prague',
    availabilitySchedule: ['monday', 'wednesday', 'friday', 'saturday', 'sunday'],
    bookingRate: 25,
  },
  {
    courtId: '2',
    name: 'Riverside Courts',
    location: '456 River Rd, Prague',
    availabilitySchedule: ['tuesday', 'thursday', 'saturday', 'sunday'],
    bookingRate: 20,
  },
  {
    courtId: '3',
    name: 'Community Sports Center',
    location: '789 Park Ave, Prague',
    availabilitySchedule: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
    bookingRate: 15,
  },
];

// GET /api/courts - Get all courts with optional filtering
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const location = searchParams.get('location');
    const maxRate = searchParams.get('maxRate');

    let filteredCourts = courts;

    if (location) {
      filteredCourts = filteredCourts.filter(court =>
        court.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (maxRate) {
      const maxRateNum = parseFloat(maxRate);
      filteredCourts = filteredCourts.filter(court => court.bookingRate <= maxRateNum);
    }

    return NextResponse.json({
      success: true,
      data: filteredCourts,
      count: filteredCourts.length,
    });
  } catch (error) {
    console.error('Error fetching courts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch courts' },
      { status: 500 }
    );
  }
}

// POST /api/courts - Create a new court (admin only)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { name, location, bookingRate } = body;
    if (!name || !location || bookingRate === undefined) {
      return NextResponse.json(
        { success: false, error: 'Name, location, and booking rate are required' },
        { status: 400 }
      );
    }

    const newCourt: Court = {
      courtId: (courts.length + 1).toString(),
      name,
      location,
      availabilitySchedule: body.availabilitySchedule || [],
      bookingRate: Number(bookingRate),
    };

    courts.push(newCourt);

    return NextResponse.json({
      success: true,
      data: newCourt,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating court:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create court' },
      { status: 500 }
    );
  }
}

