'use client';

import { MapPin, Clock, DollarSign, Users } from 'lucide-react';
import { Court } from '@/lib/types';

interface CourtCardProps {
  court: Court;
  variant?: 'available' | 'booked';
  onBook?: (courtId: string) => void;
}

export function CourtCard({ court, variant = 'available', onBook }: CourtCardProps) {
  const isAvailable = variant === 'available';

  return (
    <div className={`card p-6 space-y-4 hover:scale-105 transition-transform duration-200 ${isAvailable ? 'border-accent/20' : 'border-destructive/20'}`}>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground text-lg">{court.name}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          isAvailable
            ? 'bg-accent/10 text-accent'
            : 'bg-destructive/10 text-destructive'
        }`}>
          {isAvailable ? 'Available' : 'Booked'}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>{court.location}</span>
        </div>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <DollarSign className="w-4 h-4" />
          <span>{court.bookingRate} €/hour</span>
        </div>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Users className="w-4 h-4" />
          <span>Up to 4 players</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>Available today</span>
        </div>

        {isAvailable && onBook && (
          <button
            onClick={() => onBook(court.courtId)}
            className="btn-primary text-sm"
          >
            Book Now
          </button>
        )}
      </div>
    </div>
  );
}
