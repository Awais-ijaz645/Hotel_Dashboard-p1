import React, { useState, useEffect } from 'react';
import DashboardCard from '../components/DashboardCard';
import BookingTable from '../components/BookingTable';
import { Building2, DoorClosed, CheckCircle2, DollarSign, Users, Calendar, TrendingUp, Clock } from 'lucide-react';

export default function Dashboard() {
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('aurastay_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const handleStorage = () => {
      const saved = localStorage.getItem('aurastay_bookings');
      if (saved) setBookings(JSON.parse(saved));
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const totalRooms = 50; // Clean base property size
  const occupiedRooms = bookings.length;
  const availableRooms = Math.max(0, totalRooms - occupiedRooms);
  
  const totalRevenue = bookings.reduce((acc, curr) => {
    const cleanNum = Number(curr.amount.replace(/[^0-9.-]+/g, ""));
    return acc + (isNaN(cleanNum) ? 0 : cleanNum);
  }, 0);

  const occupancyRate = totalRooms > 0 ? ((occupiedRooms / totalRooms) * 100).toFixed(1) : '0.0';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slateText">Dashboard Overview</h1>
          <p className="text-sm text-slateText-secondary">Real-time dynamic metrics based on live entries.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <DashboardCard title="Total Rooms" value={totalRooms} change="Property Capacity" icon={Building2} color="text-primary" bg="bg-primary/10" />
        <DashboardCard title="Occupied Rooms" value={occupiedRooms} change={`${occupancyRate}% occupancy`} icon={DoorClosed} color="text-secondary" bg="bg-secondary/10" />
        <DashboardCard title="Available Rooms" value={availableRooms} change="Ready for booking" icon={CheckCircle2} color="text-success" bg="bg-success/10" />
        <DashboardCard title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} change="Live earnings" icon={DollarSign} color="text-success" bg="bg-success/10" />
      </div>

      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slateText">Recent Live Bookings</h3>
          <span className="text-xs font-semibold text-primary">{bookings.length} Total Records</span>
        </div>
        {bookings.length === 0 ? (
          <div className="bg-surface p-12 text-center rounded-enterprise border border-border shadow-card">
            <p className="text-sm text-slateText-secondary">No recent bookings recorded yet. Add bookings from the Bookings page to see them here.</p>
          </div>
        ) : (
          <BookingTable bookings={bookings.slice(0, 5)} />
        )}
      </div>
    </div>
  );
}