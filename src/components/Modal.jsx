import React from 'react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slateText/50 backdrop-blur-sm p-4">
      <div className="bg-surface w-full max-w-lg rounded-enterprise border border-border shadow-card overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background">
          <h3 className="text-lg font-bold text-slateText">{title}</h3>
          <button 
            onClick={onClose}
            className="p-1.5 text-slateText-secondary hover:text-slateText hover:bg-border/60 rounded-btn transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}