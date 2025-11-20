import React from 'react';
import { Sidebar } from './Sidebar';
import { User } from 'lucide-react';

export const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-spotify-dark">
      <Sidebar />
      <div className="pl-64 flex flex-col min-h-screen">
        <header className="h-16 border-b border-white/10 bg-spotify-black/50 backdrop-blur sticky top-0 z-20 flex items-center justify-between px-8">
          <div className="flex items-center gap-2 text-spotify-gray text-sm">
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-white">Overview</span>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-white">Demo User</p>
                <p className="text-xs text-spotify-gray">Pro Plan</p>
             </div>
             <div className="w-9 h-9 bg-gradient-to-tr from-spotify-green to-blue-500 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-black" />
             </div>
          </div>
        </header>
        <main className="flex-1 p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};