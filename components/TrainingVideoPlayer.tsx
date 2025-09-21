'use client';

import { Play, Clock, User, BarChart3 } from 'lucide-react';
import { TrainingModule } from '@/lib/types';
import { getSkillLevelColor } from '@/lib/utils';

interface TrainingVideoPlayerProps {
  module: TrainingModule;
  onPlay?: (moduleId: string) => void;
}

export function TrainingVideoPlayer({ module, onPlay }: TrainingVideoPlayerProps) {
  return (
    <div className="card overflow-hidden hover:scale-105 transition-transform duration-200">
      {/* Video Thumbnail */}
      <div className="relative aspect-video bg-muted">
        {module.videoUrl ? (
          <img
            src={`${module.videoUrl}/thumbnail`}
            alt={module.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Play className="w-12 h-12 text-muted-foreground" />
          </div>
        )}

        <button
          onClick={() => onPlay?.(module.moduleId)}
          className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/40 transition-colors duration-200 group"
        >
          <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
            <Play className="w-6 h-6 text-accent-foreground ml-1" />
          </div>
        </button>
      </div>

      {/* Video Info */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="font-semibold text-foreground text-lg mb-2">
            {module.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {module.description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{module.duration} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{module.coachName}</span>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <BarChart3 className="w-4 h-4 text-muted-foreground" />
            <span className={`text-sm capitalize font-medium ${getSkillLevelColor(module.difficultyLevel)}`}>
              {module.difficultyLevel}
            </span>
          </div>
        </div>

        <button
          onClick={() => onPlay?.(module.moduleId)}
          className="w-full btn-primary"
        >
          Start Training
        </button>
      </div>
    </div>
  );
}
