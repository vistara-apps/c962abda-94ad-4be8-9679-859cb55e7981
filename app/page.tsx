import { NavigationBar } from '@/components/NavigationBar';
import { DashboardStats } from '@/components/DashboardStats';
import { QuickActions } from '@/components/QuickActions';
import { RecentActivity } from '@/components/RecentActivity';
import { CommunityFeed } from '@/components/CommunityFeed';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      
      <main className="container py-6 space-y-8">
        {/* Hero Section */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">
            Nohejbal Hub Connect
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your all-in-one digital ecosystem for Nohejbal enthusiasts. 
            Connect, play, learn, and grow with the community.
          </p>
        </section>

        {/* Dashboard Stats */}
        <DashboardStats />

        {/* Quick Actions */}
        <QuickActions />

        {/* Recent Activity & Community Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <RecentActivity />
          <CommunityFeed />
        </div>
      </main>
    </div>
  );
}
