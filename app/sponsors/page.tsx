'use client';

import { useState, useEffect } from 'react';
import { NavigationBar } from '@/components/NavigationBar';
import { SponsorBanner } from '@/components/SponsorBanner';
import { Sponsor } from '@/lib/types';
import { Search, Building2, Handshake } from 'lucide-react';
import { Input } from '@/components/Input';

export default function SponsorsPage() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [filteredSponsors, setFilteredSponsors] = useState<Sponsor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [industryFilter, setIndustryFilter] = useState('');

  useEffect(() => {
    fetchSponsors();
  }, []);

  useEffect(() => {
    filterSponsors();
  }, [sponsors, searchTerm, industryFilter]);

  const fetchSponsors = async () => {
    try {
      const response = await fetch('/api/sponsors');
      const data = await response.json();
      if (data.success) {
        setSponsors(data.data);
      }
    } catch (error) {
      console.error('Error fetching sponsors:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterSponsors = () => {
    let filtered = sponsors;

    if (searchTerm) {
      filtered = filtered.filter(sponsor =>
        sponsor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sponsor.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sponsor.offering.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (industryFilter) {
      filtered = filtered.filter(sponsor => sponsor.industry === industryFilter);
    }

    setFilteredSponsors(filtered);
  };

  const industries = [...new Set(sponsors.map(s => s.industry))];

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationBar />
        <div className="container py-8">
          <div className="flex justify-center items-center h-64">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />

      <main className="container py-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">
            Sponsor Marketplace
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect with local businesses and sponsors interested in supporting nohejbal clubs and events.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Building2 className="w-5 h-5 text-primary" />
            </div>
            <div className="text-2xl font-bold text-primary">{sponsors.length}</div>
            <div className="text-sm text-muted-foreground">Available Sponsors</div>
          </div>
          <div className="card p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Handshake className="w-5 h-5 text-accent" />
            </div>
            <div className="text-2xl font-bold text-accent">15</div>
            <div className="text-sm text-muted-foreground">Active Partnerships</div>
          </div>
          <div className="card p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Search className="w-5 h-5 text-secondary-600" />
            </div>
            <div className="text-2xl font-bold text-secondary-600">{industries.length}</div>
            <div className="text-sm text-muted-foreground">Industries</div>
          </div>
        </div>

        {/* Filters */}
        <div className="card p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search sponsors by name, industry, or offerings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="md:w-48">
              <select
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                className="input w-full"
              >
                <option value="">All Industries</option>
                {industries.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Sponsors Grid */}
        {filteredSponsors.length === 0 ? (
          <div className="text-center py-12">
            <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">
              {searchTerm || industryFilter ? 'No sponsors match your filters.' : 'No sponsors available.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSponsors.map((sponsor) => (
              <SponsorBanner key={sponsor.sponsorId} sponsor={sponsor} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

