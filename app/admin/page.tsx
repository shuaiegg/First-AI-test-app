'use client'

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Shield, Activity, AlertTriangle, Database } from 'lucide-react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
           <Link href="/dashboard" className="inline-flex items-center gap-2 text-spotify-gray hover:text-white text-sm mb-2 transition-colors">
             <ArrowLeft className="w-4 h-4" /> Back to Dashboard
           </Link>
           <h1 className="text-3xl font-bold text-white flex items-center gap-3">
             <Shield className="text-red-500" /> Admin Console
           </h1>
        </div>
        <div className="px-3 py-1 bg-red-900/30 border border-red-500/30 text-red-400 rounded text-xs uppercase font-bold tracking-wider">
          Super Admin
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-spotify-light border-l-4 border-l-red-500">
          <h3 className="text-spotify-gray text-sm">System Status</h3>
          <p className="text-2xl font-bold text-white mt-1 flex items-center gap-2">
             <Activity className="w-5 h-5 text-green-500" /> Healthy
          </p>
        </Card>
        <Card className="bg-spotify-light">
          <h3 className="text-spotify-gray text-sm">Pending Tasks</h3>
          <p className="text-2xl font-bold text-white mt-1">12 Jobs</p>
        </Card>
        <Card className="bg-spotify-light">
          <h3 className="text-spotify-gray text-sm">API Usage</h3>
          <p className="text-2xl font-bold text-white mt-1">84%</p>
        </Card>
        <Card className="bg-spotify-light">
          <h3 className="text-spotify-gray text-sm">Total Users</h3>
          <p className="text-2xl font-bold text-white mt-1">1,204</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Cron Job Status" description="Edge function execution logs.">
           <div className="space-y-4 mt-2">
              {[
                 { name: 'fetch_rank_A', time: '2 mins ago', status: 'Success', color: 'text-green-400' },
                 { name: 'fetch_rank_B', time: '4 hours ago', status: 'Success', color: 'text-green-400' },
                 { name: 'daily_rollup', time: '00:00 UTC', status: 'Success', color: 'text-green-400' },
                 { name: 'fetch_rank_C', time: '12 hours ago', status: 'Failed', color: 'text-red-400' },
              ].map((job, i) => (
                 <div key={i} className="flex items-center justify-between p-3 bg-black/40 rounded border border-white/5">
                    <div className="flex items-center gap-3">
                       <Database className="w-4 h-4 text-spotify-gray" />
                       <span className="font-mono text-sm text-white">{job.name}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                       <span className="text-spotify-gray">{job.time}</span>
                       <span className={`font-bold ${job.color}`}>{job.status}</span>
                    </div>
                 </div>
              ))}
           </div>
        </Card>

        <Card title="Recent Alerts" description="System warnings and scraping errors.">
           <div className="space-y-4 mt-2">
               <div className="flex gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded">
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <div>
                     <p className="text-sm font-bold text-red-200">Scraping Failed: Song ID 88213</p>
                     <p className="text-xs text-red-300/70 mt-1">Timeout waiting for upstream API response.</p>
                  </div>
               </div>
           </div>
        </Card>
      </div>
    </div>
  );
}