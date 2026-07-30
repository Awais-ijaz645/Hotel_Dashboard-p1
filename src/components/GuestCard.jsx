import React from 'react';
import Avatar from './Avatar';
import StatusBadge from './StatusBadge';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function GuestCard({ guest }) {
  return (
    <div className="bg-surface p-5 rounded-enterprise border border-border shadow-card flex flex-col justify-between space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar src={guest.avatar} name={guest.name} size="md" />
          <div>
            <div className="font-bold text-slateText flex items-center gap-1.5">
              {guest.name}
              {guest.vip && (
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-warning/10 text-warning border border-warning/20">VIP</span>
              )}
            </div>
            <span className="text-xs text-slateText-secondary">{guest.id}</span>
          </div>
        </div>
        <StatusBadge status={guest.status} />
      </div>

      <div className="space-y-1.5 text-xs text-slateText-secondary border-t border-b border-border py-3">
        <div className="flex items-center gap-2">
          <Mail className="w-3.5 h-3.5 text-slateText-muted" />
          <span>{guest.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-3.5 h-3.5 text-slateText-muted" />
          <span>{guest.phone}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-slateText-muted" />
          <span>{guest.nationality}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="text-slateText-secondary">Assigned Room:</span>
        <span className="text-primary font-bold">{guest.room} ({guest.stay})</span>
      </div>
    </div>
  );
}