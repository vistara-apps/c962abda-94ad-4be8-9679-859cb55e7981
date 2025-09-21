'use client';

import { TrendingUp, Users, MapPin, MessageCircle, PlayCircle, Handshake } from 'lucide-react';
import { MOCK_METRICS } from '@/lib/constants';

const stats = [
  {
    label: 'Total Players',
    value: MOCK_METRICS.totalPlayers.toLocaleString(),
    icon: Users,
    trend: '+12%',
    color: 'text-primary',
  },
  {
    label: 'Active Games',
    value: MOCK_METRICS.activeGames.toString(),
    icon: TrendingUp,
    trend: '+5%',
    color: 'text-accent',
  },
  {
    label: 'Available Courts',
    value: MOCK_METRICS.courtsAvailable.toString(),
    icon: MapPin,
    trend: '0%',
    color: 'text-secondary-600',
  },
  {
    label: 'Community Posts',
    value: MOCK_METRICS.communityPosts.toString(),
    icon: MessageCircle,
    trend: '+23%',
    color: 'text-primary-600',
  },
  {
    label: 'Training Modules',
    value: MOCK_METRICS.trainingModules.toString(),
    icon: PlayCircle,
    trend: '+8%',
    color: 'text-accent-600',
  },
  {
    label: 'Active Sponsors',
    value: MOCK_METRICS.sponsorships.toString(),
    icon: Handshake,
    trend: '+15%',
    color: 'text-secondary-700',
  },
];

export function DashboardStats() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-foreground">Hub Overview</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="stat-card animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-5 h-5 ${stat.color}`} />
                <span className="text-xs text-green-400 font-medium">
                  {stat.trend}
                </span>
              </div>
              <div className="metric-value">{stat.value}</div>
              <div className="metric-label">{stat.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
