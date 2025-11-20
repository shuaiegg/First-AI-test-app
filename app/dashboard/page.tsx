'use client'

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { api } from '@/lib/api';
import { Song } from '@/types/index';
import { Plus, TrendingUp, Users, Music, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { AddSongModal } from '@/components/dashboard/AddSongModal';

export default function Dashboard() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.songs.list().then(data => {
      setSongs(data);
      setLoading(false);
    });
  }, [isModalOpen]); // Refresh when modal closes

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Overview</h1>
          <p className="text-spotify-gray mt-1">Welcome back, here's what's happening with your catalog.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-spotify-green hover:bg-green-400 text-black px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Song
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-spotify-light to-spotify-black border-t-4 border-t-spotify-green">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-spotify-green/20 rounded-full flex items-center justify-center">
              <Music className="w-6 h-6 text-spotify-green" />
            </div>
            <div>
              <p className="text-spotify-gray text-sm font-medium">Active Songs</p>
              <h3 className="text-3xl font-bold text-white">{songs.length}</h3>
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-spotify-light to-spotify-black border-t-4 border-t-blue-500">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-spotify-gray text-sm font-medium">Total Growth (24h)</p>
              <h3 className="text-3xl font-bold text-white">+12.5%</h3>
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-spotify-light to-spotify-black border-t-4 border-t-purple-500">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-spotify-gray text-sm font-medium">Total Interactions</p>
              <h3 className="text-3xl font-bold text-white">2.4M</h3>
            </div>
          </div>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-bold text-white mb-4">Tracked Songs</h2>
        <div className="bg-spotify-light border border-white/5 rounded-xl overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 text-sm font-medium text-spotify-gray uppercase tracking-wider">
            <div className="col-span-6 sm:col-span-5">Song Details</div>
            <div className="col-span-3 sm:col-span-2">Rank</div>
            <div className="col-span-3 sm:col-span-3 text-right sm:text-left">Added</div>
            <div className="col-span-0 sm:col-span-2 text-right hidden sm:block">Action</div>
          </div>
          
          {loading ? (
            <div className="p-8 text-center text-spotify-gray">Loading songs...</div>
          ) : songs.length === 0 ? (
             <div className="p-8 text-center text-spotify-gray">No songs tracked yet. Add one to get started.</div>
          ) : (
            songs.map((song) => (
              <Link 
                href={`/dashboard/songs/${song.id}`} 
                key={song.id}
                className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 items-center hover:bg-white/5 transition-colors group"
              >
                <div className="col-span-6 sm:col-span-5 flex items-center gap-4">
                  <div className="w-10 h-10 bg-black rounded flex-shrink-0 overflow-hidden relative">
                     {song.cover_url ? <img src={song.cover_url} className="object-cover w-full h-full" alt="cover"/> : <Music className="w-5 h-5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-600" />}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-white truncate">{song.title}</p>
                    <p className="text-sm text-spotify-gray truncate">{song.artist}</p>
                  </div>
                </div>
                <div className="col-span-3 sm:col-span-2">
                  <span className={`inline-flex items-center justify-center px-2 py-1 rounded text-xs font-bold ${
                    song.rank === 'A' ? 'bg-green-500/20 text-green-400' :
                    song.rank === 'B' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    Rank {song.rank}
                  </span>
                </div>
                <div className="col-span-3 sm:col-span-3 text-right sm:text-left text-sm text-spotify-gray">
                  {new Date(song.created_at).toLocaleDateString()}
                </div>
                <div className="col-span-0 sm:col-span-2 text-right hidden sm:block">
                  <span className="text-spotify-green opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end gap-1 text-sm font-medium">
                    View Stats <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
      
      <AddSongModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}