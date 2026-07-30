import React from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="relative w-full md:w-80">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slateText-muted" />
      <input 
        type="text" 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder} 
        className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-btn text-sm text-slateText placeholder:text-slateText-muted outline-none focus:border-primary transition-colors"
      />
    </div>
  );
}