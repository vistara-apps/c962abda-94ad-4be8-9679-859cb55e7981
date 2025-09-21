'use client';

import { useState, useEffect } from 'react';
import { NavigationBar } from '@/components/NavigationBar';
import { TrainingVideoPlayer } from '@/components/TrainingVideoPlayer';
import { TrainingModule } from '@/lib/types';
import { Play, Clock, User, Filter } from 'lucide-react';

export default function TrainingPage() {
  const [modules, setModules] = useState<TrainingModule[]>([]);
  const [filteredModules, setFilteredModules] = useState<TrainingModule[]>([]);
  const [loading, setLoading] = useState(true);
  const [difficultyFilter, setDifficultyFilter] = useState<string>('');

  useEffect(() => {
    fetchModules();
  }, []);

  useEffect(() => {
    filterModules();
  }, [modules, difficultyFilter]);

  const fetchModules = async () => {
    try {
      const response = await fetch('/api/training');
      const data = await response.json();
      if (data.success) {
        setModules(data.data);
      }
    } catch (error) {
      console.error('Error fetching training modules:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterModules = () => {
    let filtered = modules;

    if (difficultyFilter) {
      filtered = filtered.filter(module => module.difficultyLevel === difficultyFilter);
    }

    setFilteredModules(filtered);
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
            Training Hub
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Access structured training resources, drills, and expert coaching to improve your nohejbal skills.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Play className="w-5 h-5 text-primary" />
            </div>
            <div className="text-2xl font-bold text-primary">{modules.length}</div>
            <div className="text-sm text-muted-foreground">Training Modules</div>
          </div>
          <div className="card p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <User className="w-5 h-5 text-accent" />
            </div>
            <div className="text-2xl font-bold text-accent">3</div>
            <div className="text-sm text-muted-foreground">Expert Coaches</div>
          </div>
          <div className="card p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Clock className="w-5 h-5 text-secondary-600" />
            </div>
            <div className="text-2xl font-bold text-secondary-600">120+</div>
            <div className="text-sm text-muted-foreground">Minutes of Content</div>
          </div>
        </div>

        {/* Filters */}
        <div className="card p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="md:w-48">
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="input w-full"
              >
                <option value="">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>
        </div>

        {/* Training Modules Grid */}
        {filteredModules.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              {difficultyFilter ? 'No modules match your filter.' : 'No training modules available.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((module) => (
              <TrainingVideoPlayer key={module.moduleId} module={module} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

