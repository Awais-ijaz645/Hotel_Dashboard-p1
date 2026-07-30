import React from 'react';

export default function Avatar({ src, name, size = 'md', className = '' }) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base'
  };

  return (
    <div className={`relative rounded-full overflow-hidden border border-border flex items-center justify-center bg-primary/10 text-primary font-bold ${sizeClasses[size]} ${className}`}>
      {src ? (
        <img src={src} alt={name || 'Avatar'} className="w-full h-full object-cover" />
      ) : (
        <span>{name ? name.substring(0, 2).toUpperCase() : 'AI'}</span>
      )}
    </div>
  );
}