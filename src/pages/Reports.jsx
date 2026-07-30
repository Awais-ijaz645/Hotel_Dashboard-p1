import React from 'react';
import { BarChart3, TrendingUp, Users, DollarSign, Download, Calendar } from 'lucide-react';

export default function Reports() {
  const analyticsCards = [
    { title: 'Occupancy Rate', value: '86.4%', change: '+5.2% this month', icon: TrendingUp, color: 'text-success' },
    { title: 'Average Daily Rate (ADR)', value: '$245', change: '+$12 vs last month', icon: DollarSign, color: 'text-primary' },
    { title: 'RevPAR', value: '$211.68', change: '+8.4% overall growth', icon: BarChart3, color: 'text-warning' },
    { title: 'Total Guests Served', value: '1,420', change: 'This quarter', icon: Users, color: 'text-secondary' },
  ];

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slateText">Reports & Analytics</h1>
          <p className="text-sm text-slateText-secondary mt-1">Review financial performance, occupancy metrics, and export data summaries.</p>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-btn text-sm font-medium hover:bg-primary/90 transition-colors shadow-subtle flex items-center gap-2">
          <Download className="w-4 h-4" />
          <span>Export PDF Report</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {analyticsCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="bg-surface p-5 rounded-enterprise border border-border shadow-card">
              <div className="flex items-center justify-between text-slateText-secondary">
                <span className="text-sm font-medium">{card.title}</span>
                <Icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-2xl font-bold text-slateText">{card.value}</span>
                <span className="text-xs font-semibold text-success">{card.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-surface p-6 rounded-enterprise border border-border shadow-card">
        <h3 className="text-lg font-bold text-slateText mb-4">Monthly Revenue Performance (2026)</h3>
        <div className="h-64 flex items-end gap-3 sm:gap-6 pt-6 px-4 bg-background rounded-btn border border-border">
          {[
            { month: 'Jan', height: '45%', val: '$78K' },
            { month: 'Feb', height: '55%', val: '$92K' },
            { month: 'Mar', height: '60%', val: '$98K' },
            { month: 'Apr', height: '75%', val: '$110K' },
            { month: 'May', height: '80%', val: '$118K' },
            { month: 'Jun', height: '70%', val: '$105K' },
            { month: 'Jul', height: '95%', val: '$124.5K' },
          ].map((bar, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
              <span className="text-[10px] font-bold text-slateText-secondary mb-1 opacity-0 group-hover:opacity-100 transition-opacity">{bar.val}</span>
              <div 
                className="w-full bg-primary/80 group-hover:bg-primary rounded-t-btn transition-all duration-300" 
                style={{ height: bar.height }}
              ></div>
              <span className="text-xs font-semibold text-slateText-secondary mt-2">{bar.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}