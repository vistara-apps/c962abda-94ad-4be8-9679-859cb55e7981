'use client';

import { ExternalLink, Building2 } from 'lucide-react';
import { Sponsor } from '@/lib/types';

interface SponsorBannerProps {
  sponsor: Sponsor;
  variant?: 'small' | 'large';
  onContact?: (sponsorId: string) => void;
}

export function SponsorBanner({ sponsor, variant = 'small', onContact }: SponsorBannerProps) {
  const isLarge = variant === 'large';

  return (
    <div className={`card p-${isLarge ? '6' : '4'} space-y-${isLarge ? '4' : '3'}`}>
      <div className="flex items-center space-x-3">
        <div className={`${isLarge ? 'w-12 h-12' : 'w-10 h-10'} bg-accent rounded-lg flex items-center justify-center`}>
          {sponsor.logoUrl ? (
            <img 
              src={sponsor.logoUrl} 
              alt={sponsor.name}
              className="w-full h-full rounded-lg object-cover"
            />
          ) : (
            <Building2 className={`${isLarge ? 'w-6 h-6' : 'w-5 h-5'} text-accent-foreground`} />
          )}
        </div>
        <div className="flex-1">
          <h3 className={`font-semibold text-foreground ${isLarge ? 'text-lg' : 'text-sm'}`}>
            {sponsor.name}
          </h3>
          <p className={`text-muted-foreground ${isLarge ? 'text-sm' : 'text-xs'}`}>
            {sponsor.industry}
          </p>
        </div>
      </div>

      {isLarge && (
        <p className="text-sm text-muted-foreground">
          {sponsor.offering}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className="text-xs text-muted-foreground">
          Contact: {sponsor.contactPerson}
        </div>
        
        <div className="flex items-center space-x-2">
          {sponsor.websiteUrl && (
            <a
              href={sponsor.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 rounded-full hover:bg-muted transition-colors duration-200"
            >
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
            </a>
          )}
          
          {onContact && (
            <button
              onClick={() => onContact(sponsor.sponsorId)}
              className="btn-primary text-xs px-3 py-1"
            >
              Contact
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
