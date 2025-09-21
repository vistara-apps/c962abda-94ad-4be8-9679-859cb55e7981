'use client';

import { MapPin, Clock, Star } from 'lucide-react';
import { User } from '@/lib/types';
import { getSkillLevelColor } from '@/lib/utils';

interface PlayerCardProps {
  player: User;
  variant?: 'small' | 'large';
  onConnect?: (playerId: string) => void;
}

export function PlayerCard({ player, variant = 'small', onConnect }: PlayerCardProps) {
  const isLarge = variant === 'large';

  return (
    <div className={`card p-${isLarge ? '6' : '4'} space-y-${isLarge ? '4' : '3'}`}>
      <div className="flex items-center space-x-3">
        <div className={`${isLarge ? 'w-12 h-12' : 'w-10 h-10'} bg-accent rounded-full flex items-center justify-center`}>
          {player.profilePicUrl ? (
            <img 
              src={player.profilePicUrl} 
              alt={player.username}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <span className="text-accent-foreground font-medium text-sm">
              {player.username.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>
        <div className="flex-1">
          <h3 className={`font-medium text-foreground ${isLarge ? 'text-lg' : 'text-sm'}`}>
            {player.username}
          </h3>
          <p className={`${getSkillLevelColor(player.skillLevel)} capitalize ${isLarge ? 'text-sm' : 'text-xs'}`}>
            {player.skillLevel}
          </p>
        </div>
        {isLarge && (
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm text-muted-foreground">4.8</span>
          </div>
        )}
      </div>

      {isLarge && player.bio && (
        <p className="text-sm text-muted-foreground">
          {player.bio}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <MapPin className="w-3 h-3" />
            <span>Prague</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>Available</span>
          </div>
        </div>
        
        {onConnect && (
          <button
            onClick={() => onConnect(player.userId)}
            className="btn-primary text-xs px-3 py-1"
          >
            Connect
          </button>
        )}
      </div>
    </div>
  );
}
