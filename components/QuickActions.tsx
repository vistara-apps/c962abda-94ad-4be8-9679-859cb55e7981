'use client';

import { Users, MapPin, MessageSquare, PlayCircle, Handshake, Plus } from 'lucide-react';

const actions = [
  {
    title: 'Find Players',
    description: 'Connect with players at your skill level',
    icon: Users,
    href: '/players',
    color: 'bg-primary/10 text-primary border-primary/20',
  },
  {
    title: 'Book a Court',
    description: 'Reserve courts for your next game',
    icon: MapPin,
    href: '/courts',
    color: 'bg-accent/10 text-accent border-accent/20',
  },
  {
    title: 'Join Discussion',
    description: 'Participate in community conversations',
    icon: MessageSquare,
    href: '/community',
    color: 'bg-secondary/10 text-secondary border-secondary/20',
  },
  {
    title: 'Start Training',
    description: 'Access training modules and drills',
    icon: PlayCircle,
    href: '/training',
    color: 'bg-primary-600/10 text-primary-600 border-primary-600/20',
  },
  {
    title: 'Find Sponsors',
    description: 'Connect with businesses for partnerships',
    icon: Handshake,
    href: '/sponsors',
    color: 'bg-accent-600/10 text-accent-600 border-accent-600/20',
  },
];

export function QuickActions() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-foreground">Quick Actions</h2>
        <button className="btn-secondary text-sm">
          <Plus className="w-4 h-4 mr-2" />
          Create Event
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <a
              key={action.title}
              href={action.href}
              className={`card p-6 hover:scale-105 transition-transform duration-200 border ${action.color} group cursor-pointer`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <Icon className="w-6 h-6" />
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors duration-200">
                  {action.title}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                {action.description}
              </p>
            </a>
          );
        })}
      </div>
    </section>
  );
}
