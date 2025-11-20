export type Rank = 'A' | 'B' | 'C';

export interface Song {
  id: string;
  song_id: string; // External ID
  title: string;
  artist: string;
  album: string;
  cover_url?: string;
  rank: Rank;
  created_at: string;
  last_fetched_at?: string;
}

export interface SongStats {
  id: number;
  song_id: string;
  likes: number;
  favorites: number;
  comments: number;
  fetched_at: string;
}

export interface DailyStats {
  id: number;
  song_id: string;
  date: string;
  likes: number; // Increment
  favorites: number; // Increment
  comments: number; // Increment
  change_rate: number;
}

export interface UserSongRelation {
  id: string;
  user_id: string;
  song_id: string;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  role: 'user' | 'admin' | 'super_admin';
}