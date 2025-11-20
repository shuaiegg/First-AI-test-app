import { DailyStats, Song, SongStats } from "@/types/index";
import { subDays, format } from "date-fns";

export const MOCK_USER = {
  id: "user-1",
  email: "demo@example.com",
  role: "admin" as const
};

export const MOCK_SONGS: Song[] = [
  {
    id: "song-1",
    song_id: "12345",
    title: "Espresso",
    artist: "Sabrina Carpenter",
    album: "Espresso - Single",
    cover_url: "https://i.scdn.co/image/ab67616d0000b273659998520993826545c3d685",
    rank: "A",
    created_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "song-2",
    song_id: "67890",
    title: "Birds of a Feather",
    artist: "Billie Eilish",
    album: "HIT ME HARD AND SOFT",
    rank: "A",
    created_at: "2024-05-01T00:00:00Z",
  },
  {
    id: "song-3",
    song_id: "54321",
    title: "Not Like Us",
    artist: "Kendrick Lamar",
    album: "Not Like Us",
    rank: "B",
    created_at: "2024-05-10T00:00:00Z",
  }
];

// Generate History
export const generateHistory = (songId: string): { daily: DailyStats[], hourly: SongStats[] } => {
  const daily: DailyStats[] = [];
  const hourly: SongStats[] = [];
  
  let baseLikes = 1000000 + Math.random() * 500000;
  let baseComments = 5000 + Math.random() * 2000;
  
  // Generate 30 days of daily stats
  for (let i = 29; i >= 0; i--) {
    const date = subDays(new Date(), i);
    const dailyIncLikes = Math.floor(Math.random() * 50000);
    const dailyIncComments = Math.floor(Math.random() * 500);
    
    baseLikes += dailyIncLikes;
    baseComments += dailyIncComments;

    daily.push({
      id: i,
      song_id: songId,
      date: format(date, 'yyyy-MM-dd'),
      likes: dailyIncLikes,
      favorites: Math.floor(dailyIncLikes * 0.4),
      comments: dailyIncComments,
      change_rate: (Math.random() * 5) - 1 // -1% to +4%
    });
  }

  // Generate 24 hours of hourly stats (Mocking raw stats)
  for (let i = 23; i >= 0; i--) {
    hourly.push({
      id: i,
      song_id: songId,
      likes: Math.floor(baseLikes - (i * 2000)),
      favorites: Math.floor((baseLikes - (i * 2000)) * 0.4),
      comments: Math.floor(baseComments - (i * 20)),
      fetched_at: new Date(Date.now() - i * 60 * 60 * 1000).toISOString()
    });
  }

  return { daily, hourly };
};