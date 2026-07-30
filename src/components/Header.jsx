import React from 'react';
import { Bell, Search, Calendar } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-18 bg-surface border-b border-border px-6 flex items-center justify-between sticky top-0 z-20 shadow-subtle">
      {/* Search Bar */}
      <div className="flex items-center gap-4 w-96">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slateText-muted" />
          <input 
            type="text" 
            placeholder="Search bookings, guests, rooms..." 
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-btn text-sm text-slateText placeholder:text-slateText-muted outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        {/* Date Display Badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-background border border-border rounded-btn text-xs font-semibold text-slateText-secondary">
          <Calendar className="w-3.5 h-3.5 text-primary" />
          <span>Thu, Jul 30, 2026</span>
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 text-slateText-secondary hover:text-slateText hover:bg-background rounded-btn border border-border transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full"></span>
        </button>

        {/* User Profile Info */}
        <div className="flex items-center gap-3 pl-2 border-l border-border">
          <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm border border-primary/20">
            AI
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-sm font-bold text-slateText leading-tight">Awais Ijaz</div>
            <div className="text-[11px] text-slateText-secondary font-medium">Administrator</div>
          </div>
        </div>
      </div>
    </header>
  );
}