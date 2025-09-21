'use client';

import { Clock, Users, MapPin, Trophy } from 'lucide-react';
import { formatTime } from '@/lib/utils';

const activities = [
  {
    id: '1',
    type: 'game',
    title: 'Game scheduled at Central Court',
    description: 'Advanced level match - 4 players confirmed',
    time: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    icon: Trophy,
    color: 'text-green-400',
  },
  {
    id: '2',
    type: 'player',
    title: 'New player joined the hub',
    description: 'MarekP (Intermediate) is looking for games',
    time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    icon: Users,
    color: 'text-blue-400',
  },
  {
    id: '3',
    type: 'court',
    title: 'Court availability updated',
    description: 'Riverside Court now available weekends',
    time: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    icon: MapPin,
    color: 'text-yellow-400',
  },
  {
    id: '4',
    type: 'game',
    title: 'Tournament results posted',
    description: 'Spring Championship winners announced',
    time: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    icon: Trophy,
    color: 'text-purple-400',
  },
];

export function RecentActivity() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">Recent Activity</h2>
      
      <div className="card p-6 space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-start space-x-3 pb-4 last:pb-0 border-b border-border last:border-0">
              <div className={`p-2 rounded-full bg-muted ${activity.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground text-sm">
                  {activity.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {activity.description}
                </p>
                <div className="flex items-center space-x-1 mt-2 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>{formatTime(activity.time)}</span>
                </div>
              </div>
            </div>
          );
        })}
        
        <button className="w-full text-center text-sm text-accent hover:text-accent/80 transition-colors duration-200 pt-2">
          View all activity
        </button>
      </div>
    </section>
  );
}
