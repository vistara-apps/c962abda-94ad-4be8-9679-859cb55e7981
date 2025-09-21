'use client';

import { useState, useEffect } from 'react';
import { NavigationBar } from '@/components/NavigationBar';
import { CourtCard } from '@/components/CourtCard';
import { Input } from '@/components/Input';
import { Court } from '@/lib/types';
import { Search, MapPin } from 'lucide-react';

export default function CourtsPage() {
  const [courts, setCourts] = useState<Court[]>([]);
  const [filteredCourts, setFilteredCourts] = useState<Court[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [maxRate, setMaxRate] = useState('');

  useEffect(() => {
    fetchCourts();
  }, []);

  useEffect(() => {
    filterCourts();
  }, [courts, searchTerm, maxRate]);

  const fetchCourts = async () => {
    try {
      const response = await fetch('/api/courts');
      const data = await response.json();
      if (data.success) {
        setCourts(data.data);
      }
    } catch (error) {
      console.error('Error fetching courts:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterCourts = () => {
    let filtered = courts;

    if (searchTerm) {
      filtered = filtered.filter(court =>
        court.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        court.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (maxRate) {
      const maxRateNum = parseFloat(maxRate);
      filtered = filtered.filter(court => court.bookingRate <= maxRateNum);
    }

    setFilteredCourts(filtered);
  };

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
            Book Courts
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find and reserve nohejbal courts in your area. Check availability and book instantly.
          </p>
        </div>

        {/* Filters */}
        <div className="card p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search courts by name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="md:w-48">
              <Input
                type="number"
                placeholder="Max rate per hour (€)"
                value={maxRate}
                onChange={(e) => setMaxRate(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Courts Grid */}
        {filteredCourts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              {searchTerm || maxRate ? 'No courts match your filters.' : 'No courts available.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourts.map((court) => (
              <CourtCard key={court.courtId} court={court} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

