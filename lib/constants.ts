export const SKILL_LEVELS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
] as const;

export const GAME_STATUSES = [
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
] as const;

export const MOCK_METRICS = {
  totalPlayers: 1247,
  activeGames: 23,
  courtsAvailable: 8,
  communityPosts: 156,
  trainingModules: 42,
  sponsorships: 12,
};

export const NAVIGATION_ITEMS = [
  { label: 'Dashboard', href: '/', icon: 'home' },
  { label: 'Find Players', href: '/players', icon: 'users' },
  { label: 'Book Courts', href: '/courts', icon: 'map-pin' },
  { label: 'Community', href: '/community', icon: 'message-circle' },
  { label: 'Training', href: '/training', icon: 'play-circle' },
  { label: 'Sponsors', href: '/sponsors', icon: 'handshake' },
] as const;
