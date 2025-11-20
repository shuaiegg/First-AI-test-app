import { MOCK_SONGS, MOCK_USER, generateHistory } from "./mock-data";
import { Song, Rank } from "@/types/index";

// In a real app, this would import the Supabase client
const USE_MOCK = true;

export const api = {
  auth: {
    getUser: async () => {
      return MOCK_USER;
    },
    login: async (email: string) => {
      return MOCK_USER;
    }
  },
  songs: {
    list: async () => {
      // Simulate network delay
      await new Promise(r => setTimeout(r, 500));
      return MOCK_SONGS;
    },
    get: async (id: string) => {
      await new Promise(r => setTimeout(r, 300));
      return MOCK_SONGS.find(s => s.id === id);
    },
    add: async (songId: string) => {
      await new Promise(r => setTimeout(r, 800));
      const newSong: Song = {
        id: `song-${Math.random()}`,
        song_id: songId,
        title: `New Song ${songId}`,
        artist: "Unknown Artist",
        album: "Unknown Album",
        rank: "A",
        created_at: new Date().toISOString()
      };
      MOCK_SONGS.push(newSong);
      return newSong;
    },
    updateRank: async (id: string, rank: Rank) => {
        const song = MOCK_SONGS.find(s => s.id === id);
        if (song) song.rank = rank;
        return song;
    },
    delete: async (id: string) => {
        const idx = MOCK_SONGS.findIndex(s => s.id === id);
        if (idx > -1) MOCK_SONGS.splice(idx, 1);
        return true;
    }
  },
  stats: {
    get: async (songId: string) => {
      await new Promise(r => setTimeout(r, 600));
      return generateHistory(songId);
    }
  }
};