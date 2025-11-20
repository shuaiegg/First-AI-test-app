import React from 'react';
import { SongStats } from '../types';
import { PlayCircle, Calendar, Trophy, BarChart3, Disc, Music } from 'lucide-react';

interface StatsGridProps {
  stats: SongStats;
}

export const StatsGrid: React.FC<StatsGridProps> = ({ stats }) => {
  const items = [
    { label: 'Total Streams', value: stats.totalStreams, icon: PlayCircle, color: 'text-spotify-green' },
    { label: 'Popularity', value: `${stats.popularityScore}/100`, icon: Trophy, color: 'text-yellow-400' },
    { label: 'Chart Peak', value: stats.chartPeak, icon: BarChart3, color: 'text-blue-400' },
    { label: 'Release Date', value: stats.releaseDate, icon: Calendar, color: 'text-purple-400' },
    { label: 'Album', value: stats.albumName, icon: Disc, color: 'text-pink-400' },
    { label: 'Genre', value: stats.genre, icon: Music, color: 'text-orange-400' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
      {items.map((item, index) => (
        <div key={index} className="bg-spotify-light p-4 rounded-lg hover:bg-white/10 transition-colors border border-transparent hover:border-white/5">
          <div className="flex items-center gap-3 mb-2">
            <item.icon className={`w-5 h-5 ${item.color}`} />
            <span className="text-xs font-medium text-spotify-gray uppercase tracking-wider">{item.label}</span>
          </div>
          <p className="text-lg font-semibold text-white truncate" title={item.value}>
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
};
