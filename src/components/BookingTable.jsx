import React from 'react';
import StatusBadge from './StatusBadge';
import { MoreVertical } from 'lucide-react';

export default function BookingTable({ bookings }) {
  return (
    <div className="bg-surface rounded-enterprise border border-border shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-background border-b border-border text-[13px] font-semibold text-slateText-secondary uppercase tracking-wider">
              <th className="py-3.5 px-6">Booking ID</th>
              <th className="py-3.5 px-6">Guest Name</th>
              <th className="py-3.5 px-6">Room</th>
              <th className="py-3.5 px-6">Dates</th>
              <th className="py-3.5 px-6">Status</th>
              <th className="py-3.5 px-6 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-sm">
            {bookings.map((b) => (
              <tr key={b.id} className="hover:bg-background/60 transition-colors">
                <td className="py-4 px-6 font-medium text-primary">{b.id}</td>
                <td className="py-4 px-6 font-semibold text-slateText">{b.guest}</td>
                <td className="py-4 px-6 text-xs font-medium text-slateText">{b.room}</td>
                <td className="py-4 px-6 text-xs text-slateText-secondary">{b.dates}</td>
                <td className="py-4 px-6">
                  <StatusBadge status={b.status} />
                </td>
                <td className="py-4 px-6 text-right font-bold text-slateText">{b.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}