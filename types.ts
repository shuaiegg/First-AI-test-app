export interface AudioFeatures {
  danceability: number;
  energy: number;
  valence: number;
  acousticness: number;
  instrumentalness: number;
  liveness: number;
}

export interface SongStats {
  trackName: string;
  artistName: string;
  albumName: string;
  releaseDate: string;
  totalStreams: string; // String to handle "1.5B+" formatting
  popularityScore: number; // 0-100
  chartPeak: string;
  genre: string;
}

export interface SearchResult {
  textAnalysis: string;
  structuredData?: {
    stats: SongStats;
    features: AudioFeatures;
  };
  groundingChunks?: GroundingChunk[];
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export enum SearchStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
