'use client'

import React from 'react';
import Link from 'next/link';
import { Music, ArrowRight, BarChart2, Lock, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 md:px-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center">
            <Music className="w-5 h-5 text-black" />
          </div>
          <span className="font-bold text-xl tracking-tight">SpotiTracker</span>
        </div>
        <Link 
          href="/dashboard" 
          className="bg-white text-black px-5 py-2 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors"
        >
          Sign In
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spotify-green/10 border border-spotify-green/20 text-spotify-green text-xs font-medium uppercase tracking-wider">
            Now in Public Beta
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
            Professional Music <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-spotify-green to-blue-500">
              Data Analytics
            </span>
          </h1>
          
          <p className="text-xl text-spotify-gray max-w-2xl mx-auto">
            Track Spotify performance with hourly granularity. Monitor likes, favorites, and comments growth for your entire catalog in one dashboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link 
              href="/dashboard" 
              className="h-12 px-8 bg-spotify-green hover:bg-green-400 text-black rounded-full font-bold flex items-center gap-2 transition-all hover:scale-105"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="h-12 px-8 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-bold text-white transition-all">
              View Demo
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-24 text-left">
          <div className="p-6 rounded-2xl bg-spotify-light border border-white/5">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Hourly Updates</h3>
            <p className="text-spotify-gray">High-frequency data scraping for Rank A songs ensures you never miss a trend.</p>
          </div>
          <div className="p-6 rounded-2xl bg-spotify-light border border-white/5">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
              <BarChart2 className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold mb-2">Growth Attribution</h3>
            <p className="text-spotify-gray">Visualize daily increments in likes and comments to attribute spikes to marketing efforts.</p>
          </div>
          <div className="p-6 rounded-2xl bg-spotify-light border border-white/5">
            <div className="w-12 h-12 bg-spotify-green/20 rounded-lg flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-spotify-green" />
            </div>
            <h3 className="text-xl font-bold mb-2">Enterprise Ready</h3>
            <p className="text-spotify-gray">Role-based access control and admin panels for managing large catalogs and teams.</p>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-spotify-gray text-sm">
        © 2024 SpotiTracker SaaS. All rights reserved.
      </footer>
    </div>
  );
}