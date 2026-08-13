import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  DoorClosed, 
  Users, 
  UserCheck, 
  CreditCard, 
  BarChart3, 
  Settings,
  Building2,
  ChevronDown,
  Sparkles,
  UserPlus
} from 'lucide-react';

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Bookings', path: '/bookings', icon: CalendarCheck },
    { name: 'Rooms', path: '/rooms', icon: DoorClosed },
    { name: 'Guests', path: '/guests', icon: Users },
    { name: 'Staff', path: '/staff', icon: UserCheck },
    { name: 'Payments', path: '/payments', icon: CreditCard },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Lead Form', path: '/leads', icon: UserPlus }, // 👈 Added Lead Form here
  ];

  return (
    <aside className="w-64 bg-surface border-r border-border flex flex-col h-screen sticky top-0 z-30 shadow-subtle">
      {/* Brand Header */}
      <div className="h-18 px-6 border-b border-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-enterprise bg-primary text-primary-foreground flex items-center justify-center shadow-subtle">
          <Building2 className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-base font-bold text-slateText tracking-tight">AuraStay</h1>
          <span className="text-[11px] font-semibold text-slateText-secondary uppercase tracking-wider">Enterprise Admin</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-3.5 py-2.5 rounded-btn text-sm font-semibold transition-all duration-150
                ${isActive 
                  ? 'bg-primary text-primary-foreground shadow-subtle' 
                  : 'text-slateText-secondary hover:text-slateText hover:bg-background'
                }
              `}
            >
              <Icon className="w-4 h-4" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User Footer Card */}
      <div className="p-4 border-t border-border bg-background/50 m-4 rounded-enterprise">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs border border-primary/20">
            AI
          </div>
          <div className="overflow-hidden">
            <div className="text-xs font-bold text-slateText truncate">Awais Ijaz</div>
            <div className="text-[10px] text-slateText-secondary truncate font-medium">Manager Portal</div>
          </div>
        </div>
      </div>
    </aside>
  );
}