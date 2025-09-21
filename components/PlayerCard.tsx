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
    <div className={`card p-6 space-y-4 hover:scale-105 transition-transform duration-200`}>
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
          {player.profilePicUrl ? (
            <img
              src={player.profilePicUrl}
              alt={player.username}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <span className="text-primary font-medium text-sm">
              {player.username.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-foreground text-lg">
            {player.username}
          </h3>
          <p className={`${getSkillLevelColor(player.skillLevel)} capitalize text-sm font-medium`}>
            {player.skillLevel}
          </p>
        </div>
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4 text-accent fill-current" />
          <span className="text-sm text-muted-foreground">4.8</span>
        </div>
      </div>

      {player.bio && (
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
            <span>{player.availability.length > 0 ? 'Available' : 'Check schedule'}</span>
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
