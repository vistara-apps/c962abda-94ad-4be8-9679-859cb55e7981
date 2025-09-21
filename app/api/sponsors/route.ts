import { NextRequest, NextResponse } from 'next/server';
import { Sponsor } from '@/lib/types';

// Mock data for development
const sponsors: Sponsor[] = [
  {
    sponsorId: '1',
    name: 'Prague Sports Equipment',
    contactPerson: 'Jan Novak',
    industry: 'Sports Equipment',
    websiteUrl: 'https://praguesports.cz',
    offering: 'Discounted nohejbal equipment and gear for clubs and players',
    logoUrl: '/logos/prague-sports.png',
  },
  {
    sponsorId: '2',
    name: 'Czech Fitness Center',
    contactPerson: 'Marie Svobodova',
    industry: 'Fitness & Health',
    websiteUrl: 'https://czechfitness.cz',
    offering: 'Free fitness assessments and training programs for athletes',
    logoUrl: '/logos/czech-fitness.png',
  },
  {
    sponsorId: '3',
    name: 'Local Brewery Co.',
    contactPerson: 'Petr Dvorak',
    industry: 'Food & Beverage',
    websiteUrl: 'https://localbrewery.cz',
    offering: 'Beverage sponsorship for tournaments and events',
    logoUrl: '/logos/local-brewery.png',
  },
];

// GET /api/sponsors - Get all sponsors with optional filtering
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const industry = searchParams.get('industry');

    let filteredSponsors = sponsors;

    if (industry) {
      filteredSponsors = filteredSponsors.filter(sponsor =>
        sponsor.industry.toLowerCase().includes(industry.toLowerCase())
      );
    }

    return NextResponse.json({
      success: true,
      data: filteredSponsors,
      count: filteredSponsors.length,
    });
  } catch (error) {
    console.error('Error fetching sponsors:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch sponsors' },
      { status: 500 }
    );
  }
}

// POST /api/sponsors - Create a new sponsor (admin only)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { name, contactPerson, industry, websiteUrl, offering } = body;
    if (!name || !contactPerson || !industry || !websiteUrl || !offering) {
      return NextResponse.json(
        { success: false, error: 'Name, contact person, industry, website URL, and offering are required' },
        { status: 400 }
      );
    }

    const newSponsor: Sponsor = {
      sponsorId: (sponsors.length + 1).toString(),
      name,
      contactPerson,
      industry,
      websiteUrl,
      offering,
      logoUrl: body.logoUrl,
    };

    sponsors.push(newSponsor);

    return NextResponse.json({
      success: true,
      data: newSponsor,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating sponsor:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create sponsor' },
      { status: 500 }
    );
  }
}

