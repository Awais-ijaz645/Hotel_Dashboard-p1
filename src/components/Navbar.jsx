import React from 'react';
import { Menu, Search, Bell, Calendar as CalendarIcon, User } from 'lucide-react';
import { useUI } from '../context/UIContext';

export default function Navbar() {
  const { toggleSidebar, toggleMobileMenu } = useUI();
  
  // Format current date cleanly
  const currentDate = new Intl.DateTimeFormat('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  }).format(new Date());

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 bg-surface/80 backdrop-blur-md border-b border-border">
      {/* Left side: Toggles & Search */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => {
            toggleSidebar();
            toggleMobileMenu();
          }}
          className="p-2 text-slateText-secondary hover:bg-background rounded-btn transition-colors lg:block hidden"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button 
          onClick={toggleMobileMenu}
          className="p-2 text-slateText-secondary hover:bg-background rounded-btn transition-colors lg:hidden"
          aria-label="Toggle Mobile Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Quick Search Bar */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-background border border-border rounded-btn w-72 text-slateText-secondary">
          <Search className="w-4 h-4 text-slateText-muted" />
          <input 
            type="text" 
            placeholder="Search bookings, guests, rooms..." 
            className="bg-transparent border-none outline-none text-sm w-full text-slateText placeholder:text-slateText-muted"
          />
        </div>
      </div>

      {/* Right side: Date, Notifications, Profile */}
      <div className="flex items-center gap-3">
        {/* Date Widget */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-background border border-border rounded-btn text-xs font-medium text-slateText-secondary">
          <CalendarIcon className="w-3.5 h-3.5 text-secondary" />
          <span>{currentDate}</span>
        </div>

        {/* Notifications Button */}
        <button className="relative p-2 text-slateText-secondary hover:bg-background rounded-btn transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full" />
        </button>

        {/* Profile Avatar / Menu */}
        <div className="flex items-center gap-3 pl-3 border-l border-border">
          <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm border border-primary/20">
            AI
          </div>
          <div className="hidden lg:flex flex-col text-left">
            <span className="text-sm font-bold text-slateText leading-tight">Awais Ijaz</span>
            <span className="text-xs text-slateText-secondary">Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}