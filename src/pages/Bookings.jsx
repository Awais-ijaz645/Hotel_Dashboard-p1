import React, { useState, useEffect } from 'react';
import BookingTable from '../components/BookingTable';
import Modal from '../components/Modal';
import { Plus, Search } from 'lucide-react';

export default function Bookings() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('aurastay_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [availableRooms, setAvailableRooms] = useState([]);

  // Fetch only Available rooms from permanent inventory
  useEffect(() => {
    const allRooms = JSON.parse(localStorage.getItem('aurastay_permanent_rooms') || '[]');
    const freeRooms = allRooms.filter(r => r.status === 'Available');
    setAvailableRooms(freeRooms);
  }, [isModalOpen]);

  useEffect(() => {
    localStorage.setItem('aurastay_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const [form, setForm] = useState({ guest: '', room: '', dates: '', amount: '' });

  const handleAddBooking = (e) => {
    e.preventDefault();
    if (!form.guest || !form.room) return;

    const newBooking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      guest: form.guest,
      room: form.room,
      dates: form.dates || 'Aug 01 - Aug 05',
      status: 'Confirmed',
      amount: form.amount ? `$${form.amount}` : '$250'
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);

    // Update room status in permanent rooms inventory to Occupied
    const allRooms = JSON.parse(localStorage.getItem('aurastay_permanent_rooms') || '[]');
    const updatedRooms = allRooms.map(r => r.name === form.room ? { ...r, status: 'Occupied' } : r);
    localStorage.setItem('aurastay_permanent_rooms', JSON.stringify(updatedRooms));

    setForm({ guest: '', room: '', dates: '', amount: '' });
    setIsModalOpen(false);
  };

  const filteredBookings = bookings.filter(b => 
    b.guest.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slateText">Bookings Management</h1>
          <p className="text-sm text-slateText-secondary">Manage reservations with live room status syncing.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-btn text-sm font-bold shadow-subtle hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Booking</span>
        </button>
      </div>

      <div className="flex items-center gap-4 bg-surface p-4 rounded-enterprise border border-border shadow-card">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slateText-muted" />
          <input 
            type="text"
            placeholder="Search by guest name or booking ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
          />
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-surface p-12 text-center rounded-enterprise border border-border shadow-card">
          <p className="text-sm text-slateText-secondary">No active bookings. Click "New Booking" to reserve an available room.</p>
        </div>
      ) : (
        <BookingTable bookings={filteredBookings} />
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Booking">
        <form onSubmit={handleAddBooking} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Guest Name</label>
            <input 
              type="text" 
              required
              placeholder="e.g. John Doe"
              value={form.guest}
              onChange={(e) => setForm({...form, guest: e.target.value})}
              className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Select Available Room</label>
            {availableRooms.length === 0 ? (
              <p className="text-xs text-red-500 font-semibold py-2">No rooms available right now. All rooms are currently occupied!</p>
            ) : (
              <select 
                required
                value={form.room}
                onChange={(e) => setForm({...form, room: e.target.value})}
                className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
              >
                <option value="">-- Choose Available Room --</option>
                {availableRooms.map((room) => (
                  <option key={room.id} value={room.name}>
                    {room.name} ({room.type} - {room.price})
                  </option>
                ))}
              </select>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Stay Dates</label>
            <input 
              type="text" 
              placeholder="e.g. Aug 01 - Aug 05"
              value={form.dates}
              onChange={(e) => setForm({...form, dates: e.target.value})}
              className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Amount ($)</label>
            <input 
              type="number" 
              placeholder="e.g. 250"
              value={form.amount}
              onChange={(e) => setForm({...form, amount: e.target.value})}
              className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
            />
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button 
              type="button" 
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-background border border-border rounded-btn text-sm font-semibold text-slateText-secondary hover:text-slateText"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={availableRooms.length === 0}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-btn text-sm font-bold shadow-subtle hover:bg-primary/90 disabled:opacity-50"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}