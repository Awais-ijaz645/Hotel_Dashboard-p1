import React from 'react';
import { Users, Star, Eye } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function RoomCard({ room, onOpenDetails }) {
  return (
    <div className="bg-surface rounded-enterprise border border-border shadow-card overflow-hidden flex flex-col hover:shadow-subtle transition-all duration-200">
      <div className="relative h-48 w-full overflow-hidden bg-background">
        <img src={room.image} alt={room.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
        <div className="absolute top-3 left-3">
          <StatusBadge status={room.status} />
        </div>
        <div className="absolute top-3 right-3 bg-surface/90 backdrop-blur-md px-2 py-1 rounded-btn text-xs font-bold text-slateText flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-warning text-warning" />
          <span>{room.rating}</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs text-slateText-secondary mb-1">
            <span className="uppercase tracking-wider font-semibold">{room.type}</span>
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              <span>Max {room.capacity}</span>
            </span>
          </div>
          <h3 className="text-base font-bold text-slateText">{room.name}</h3>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div>
            <span className="text-xs text-slateText-secondary block">Rate</span>
            <span className="text-sm font-bold text-primary">{room.price}</span>
          </div>
          <div>
            <span className="text-xs text-slateText-secondary block text-right">Housekeeping</span>
            <StatusBadge status={room.cleaning} />
          </div>
        </div>

        <button 
          onClick={() => onOpenDetails && onOpenDetails(room)}
          className="w-full py-2 bg-background hover:bg-border/60 text-slateText text-xs font-semibold rounded-btn transition-colors border border-border flex items-center justify-center gap-2"
        >
          <Eye className="w-3.5 h-3.5 text-slateText-secondary" />
          <span>Open Room Details</span>
        </button>
      </div>
    </div>
  );
}