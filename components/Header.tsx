import React from 'react';
import { Music2, Search } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-spotify-black/95 backdrop-blur supports-[backdrop-filter]:bg-spotify-black/60 border-b border-spotify-light">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-spotify-green p-2 rounded-full">
            <Music2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">SpotiStats AI</span>
        </div>
        <div className="flex items-center gap-4">
          <a 
            href="#" 
            className="text-sm text-spotify-gray hover:text-white transition-colors hidden sm:block"
          >
            About
          </a>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-spotify-green to-blue-500 flex items-center justify-center text-xs font-bold">
            AI
          </div>
        </div>
      </div>
    </header>
  );
};
