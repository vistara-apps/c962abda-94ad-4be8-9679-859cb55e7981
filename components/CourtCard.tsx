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
    <div className={`card p-6 space-y-4 ${isAvailable ? 'border-green-500/20' : 'border-red-500/20'}`}>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground text-lg">{court.name}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          isAvailable 
            ? 'bg-green-500/10 text-green-400' 
            : 'bg-red-500/10 text-red-400'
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
          <span>{court.bookingRate} CZK/hour</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Users className="w-4 h-4" />
          <span>Up to 4 players</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>Next: Today 14:00</span>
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
