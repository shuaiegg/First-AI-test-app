'use client'

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Music, Shield, Settings, LogOut, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Sidebar = () => {
  const pathname = usePathname();
  
  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Songs', href: '/dashboard/songs', icon: Music },
    { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  ];

  const adminItems = [
    { label: 'Admin Panel', href: '/admin', icon: Shield },
  ];

  return (
    <aside className="w-64 bg-black border-r border-white/10 flex flex-col h-screen fixed left-0 top-0">
      <div className="p-6 flex items-center gap-2 border-b border-white/10 h-16">
        <div className="w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-black" />
        </div>
        <span className="font-bold text-white text-lg">SpotiTracker</span>
      </div>

      <nav className="flex-1 p-4 space-y-8 overflow-y-auto">
        <div>
          <h4 className="text-xs font-bold text-spotify-gray uppercase tracking-wider mb-4 px-2">Menu</h4>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link 
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === item.href 
                      ? "bg-spotify-light text-white" 
                      : "text-spotify-gray hover:text-white hover:bg-white/5"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold text-spotify-gray uppercase tracking-wider mb-4 px-2">System</h4>
          <ul className="space-y-1">
            {adminItems.map((item) => (
              <li key={item.href}>
                <Link 
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname.startsWith(item.href)
                      ? "bg-red-900/20 text-red-400" 
                      : "text-spotify-gray hover:text-red-400 hover:bg-red-900/10"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              </li>
            ))}
             <li>
                <button 
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-spotify-gray hover:text-white hover:bg-white/5 transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
              </li>
          </ul>
        </div>
      </nav>

      <div className="p-4 border-t border-white/10">
        <Link href="/" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-spotify-gray hover:text-white transition-colors">
          <LogOut className="w-4 h-4" />
          Sign Out
        </Link>
      </div>
    </aside>
  );
};