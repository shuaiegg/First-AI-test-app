'use client'

import React, { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Song, DailyStats, SongStats } from '@/types/index';
import { Card } from '@/components/ui/Card';
import { DailyGrowthChart } from '@/components/charts/DailyGrowthChart';
import { useParams } from 'next/navigation';
import { ArrowLeft, Clock, ThumbsUp, MessageSquare, Star, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format, parseISO } from 'date-fns';

export default function SongDetails() {
  const { id } = useParams<{ id: string }>();
  const [song, setSong] = useState<Song | undefined>();
  const [history, setHistory] = useState<{ daily: DailyStats[], hourly: SongStats[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      Promise.all([
        api.songs.get(id),
        api.stats.get(id)
      ]).then(([songData, historyData]) => {
        setSong(songData);
        setHistory(historyData);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <div className="p-8 text-white">Loading analysis...</div>;
  if (!song || !history) return <div className="p-8 text-white">Song not found</div>;

  const totalLikes = history.hourly[0]?.likes || 0;
  const totalComments = history.hourly[0]?.comments || 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-spotify-gray hover:text-white text-sm mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Overview
        </Link>
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-center gap-6">
            <img src={song.cover_url} alt={song.title} className="w-24 h-24 rounded-lg shadow-lg" />
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">{song.title}</h1>
              <p className="text-xl text-spotify-gray">{song.artist} • {song.album}</p>
              <div className="flex items-center gap-2 mt-3">
                 <span className="bg-spotify-green/20 text-spotify-green text-xs px-2 py-0.5 rounded font-bold border border-spotify-green/20">Rank {song.rank}</span>
                 <span className="text-spotify-gray text-xs flex items-center gap-1"><Clock className="w-3 h-3" /> Updated 1h ago</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
             <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm font-medium hover:bg-white/10 transition-colors">
                Edit Settings
             </button>
             <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-red-400 text-sm font-medium hover:bg-red-900/20 transition-colors">
                Stop Tracking
             </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <Card className="p-4 flex items-center gap-4 bg-spotify-light">
            <div className="p-3 rounded-full bg-green-500/10 text-green-500">
               <ThumbsUp className="w-6 h-6" />
            </div>
            <div>
               <p className="text-spotify-gray text-sm">Total Likes</p>
               <p className="text-2xl font-bold text-white">{totalLikes.toLocaleString()}</p>
            </div>
         </Card>
         <Card className="p-4 flex items-center gap-4 bg-spotify-light">
            <div className="p-3 rounded-full bg-blue-500/10 text-blue-500">
               <MessageSquare className="w-6 h-6" />
            </div>
            <div>
               <p className="text-spotify-gray text-sm">Total Comments</p>
               <p className="text-2xl font-bold text-white">{totalComments.toLocaleString()}</p>
            </div>
         </Card>
         <Card className="p-4 flex items-center gap-4 bg-spotify-light">
            <div className="p-3 rounded-full bg-yellow-500/10 text-yellow-500">
               <Star className="w-6 h-6" />
            </div>
            <div>
               <p className="text-spotify-gray text-sm">Favorites</p>
               <p className="text-2xl font-bold text-white">{(totalLikes * 0.4).toLocaleString()}</p>
            </div>
         </Card>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Daily Growth (Increments)" description="New likes and comments added per day.">
           <div className="mt-4">
              <DailyGrowthChart data={history.daily} />
           </div>
        </Card>

        <Card title="Total Growth Trend" description="Cumulative performance over the last 30 days.">
           <div className="mt-4 h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={history.daily}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    tickFormatter={(str) => format(parseISO(str), 'dd')} 
                    stroke="#666" 
                    fontSize={12}
                    tickLine={false}
                  />
                  <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${(val/1000).toFixed(0)}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#191414', borderColor: '#333' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="likes" name="Total Likes (Daily)" stroke="#1DB954" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
           </div>
        </Card>
      </div>

      {/* Hourly Data Table */}
      <Card title="Recent Data Points" description="Raw data scraped in the last 24 hours.">
         <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-spotify-gray">
               <thead className="text-xs uppercase bg-white/5 text-white">
                  <tr>
                     <th className="px-6 py-3 rounded-tl-lg">Time</th>
                     <th className="px-6 py-3">Likes</th>
                     <th className="px-6 py-3">Comments</th>
                     <th className="px-6 py-3 rounded-tr-lg">Favorites</th>
                  </tr>
               </thead>
               <tbody>
                  {history.hourly.slice(0, 5).map((h, i) => (
                     <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                        <td className="px-6 py-4 font-mono">{format(parseISO(h.fetched_at), 'HH:mm')}</td>
                        <td className="px-6 py-4 text-white">{h.likes.toLocaleString()}</td>
                        <td className="px-6 py-4">{h.comments.toLocaleString()}</td>
                        <td className="px-6 py-4">{h.favorites.toLocaleString()}</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </Card>
    </div>
  );
}