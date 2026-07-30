import React from 'react';

export function RevenueChart({ data }) {
  return (
    <div className="bg-surface p-6 rounded-enterprise border border-border shadow-card">
      <h3 className="text-lg font-bold text-slateText mb-4">Monthly Revenue Performance</h3>
      <div className="h-64 flex items-end gap-3 sm:gap-6 pt-6 px-4 bg-background rounded-btn border border-border">
        {data.map((bar, idx) => (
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
  );
}