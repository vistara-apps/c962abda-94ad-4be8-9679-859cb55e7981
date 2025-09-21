export interface User {
  userId: string;
  username: string;
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  availability: string[];
  bio: string;
  profilePicUrl?: string;
  contactInfo: string;
}

export interface Court {
  courtId: string;
  name: string;
  location: string;
  availabilitySchedule: string[];
  bookingRate: number;
}

export interface Game {
  gameId: string;
  courtId: string;
  dateTime: string;
  players: string[];
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  organizerId: string;
}

export interface Post {
  postId: string;
  authorId: string;
  authorName: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: Comment[];
  imageUrl?: string;
}

export interface Comment {
  commentId: string;
  authorId: string;
  authorName: string;
  content: string;
  timestamp: string;
}

export interface TrainingModule {
  moduleId: string;
  title: string;
  description: string;
  videoUrl?: string;
  coachId: string;
  coachName: string;
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in minutes
}

export interface Sponsor {
  sponsorId: string;
  name: string;
  contactPerson: string;
  industry: string;
  websiteUrl: string;
  offering: string;
  logoUrl?: string;
}

export interface DashboardMetrics {
  totalPlayers: number;
  activeGames: number;
  courtsAvailable: number;
  communityPosts: number;
  trainingModules: number;
  sponsorships: number;
}
