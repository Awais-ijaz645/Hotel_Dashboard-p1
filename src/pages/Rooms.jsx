import React, { useState, useEffect } from 'react';
import RoomCard from '../components/RoomCard';
import Modal from '../components/Modal';
import { Plus } from 'lucide-react';

export default function Rooms() {
  const [filter, setFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Permanent predefined hotel inventory
  const [rooms, setRooms] = useState(() => {
    const defaultRooms = [
      { id: 1, name: 'Deluxe 101', type: 'Double', capacity: 2, price: '$200 /night', status: 'Available', cleaning: 'Clean', rating: 5, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80' },
      { id: 2, name: 'Executive 202', type: 'Suite', capacity: 3, price: '$350 /night', status: 'Available', cleaning: 'Clean', rating: 4.8, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80' },
      { id: 3, name: 'Levish Penthouse', type: 'Penthouse', capacity: 5, price: '$600 /night', status: 'Available', cleaning: 'Clean', rating: 5, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80' },
      { id: 4, name: 'Standard Twin 305', type: 'Single', capacity: 2, price: '$150 /night', status: 'Available', cleaning: 'Clean', rating: 4.6, image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=600&q=80' }
    ];

    const saved = localStorage.getItem('aurastay_permanent_rooms');
    return saved ? JSON.parse(saved) : defaultRooms;
  });

  // Sync statuses with active bookings automatically
  useEffect(() => {
    const bookings = JSON.parse(localStorage.getItem('aurastay_bookings') || '[]');
    const bookedRoomNames = bookings.map(b => b.room);

    setRooms(prevRooms => {
      const updated = prevRooms.map(room => ({
        ...room,
        status: bookedRoomNames.includes(room.name) ? 'Occupied' : 'Available'
      }));
      localStorage.setItem('aurastay_permanent_rooms', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const [newRoom, setNewRoom] = useState({ name: '', type: 'Suite', capacity: 2, price: '250', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80' });

  const handleAddRoom = (e) => {
    e.preventDefault();
    if (!newRoom.name) return;

    const created = {
      id: Date.now(),
      name: newRoom.name,
      type: newRoom.type,
      capacity: Number(newRoom.capacity),
      price: `$${newRoom.price} /night`,
      status: 'Available',
      cleaning: 'Clean',
      rating: 5,
      image: newRoom.image
    };

    const updatedRooms = [created, ...rooms];
    setRooms(updatedRooms);
    localStorage.setItem('aurastay_permanent_rooms', JSON.stringify(updatedRooms));
    setIsModalOpen(false);
    setNewRoom({ name: '', type: 'Suite', capacity: 2, price: '250', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80' });
  };

  const filteredRooms = filter === 'All' ? rooms : rooms.filter(r => r.status.toLowerCase() === filter.toLowerCase());

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slateText">Rooms & Suites</h1>
          <p className="text-sm text-slateText-secondary">Permanent hotel property inventory and live status tracking.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-btn text-sm font-bold shadow-subtle hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Property Room</span>
        </button>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {['All', 'Available', 'Occupied', 'Reserved'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-btn text-xs font-bold transition-all ${
              filter === tab 
                ? 'bg-primary text-primary-foreground shadow-subtle' 
                : 'bg-surface text-slateText-secondary border border-border hover:bg-background'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {filteredRooms.length === 0 ? (
        <div className="bg-surface p-12 text-center rounded-enterprise border border-border shadow-card">
          <p className="text-sm text-slateText-secondary">No rooms found under this status filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Hotel Room">
        <form onSubmit={handleAddRoom} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Room Name / Number</label>
            <input 
              type="text" 
              required
              placeholder="e.g. Deluxe 104"
              value={newRoom.name}
              onChange={(e) => setNewRoom({...newRoom, name: e.target.value})}
              className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Room Type</label>
            <select 
              value={newRoom.type}
              onChange={(e) => setNewRoom({...newRoom, type: e.target.value})}
              className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
            >
              <option value="Suite">Suite</option>
              <option value="Single">Single</option>
              <option value="Double">Double</option>
              <option value="Penthouse">Penthouse</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Capacity</label>
            <input 
              type="number" 
              value={newRoom.capacity}
              onChange={(e) => setNewRoom({...newRoom, capacity: e.target.value})}
              className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Price Per Night ($)</label>
            <input 
              type="number" 
              value={newRoom.price}
              onChange={(e) => setNewRoom({...newRoom, price: e.target.value})}
              className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
            />
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button 
              type="button" 
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-background border border-border rounded-btn text-sm font-semibold text-slateText-secondary"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-btn text-sm font-bold shadow-subtle hover:bg-primary/90"
            >
              Save Room
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}