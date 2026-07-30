import React from 'react';

export default function DashboardCard({ title, value, change, icon: Icon, color = 'text-primary', bg = 'bg-primary/10' }) {
  return (
    <div className="bg-surface p-5 rounded-enterprise border border-border shadow-card hover:shadow-subtle transition-all">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slateText-secondary">{title}</span>
        <div className={`p-2.5 rounded-btn ${bg} ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between">
        <span className="text-2xl font-bold tracking-tight text-slateText">{value}</span>
        {change && <span className="text-xs font-semibold text-success">{change}</span>}
      </div>
    </div>
  );
}