import React, { useState, useEffect } from 'react';
import { Search, Plus, Mail, Phone, MapPin, UserCheck } from 'lucide-react';
import Modal from '../components/Modal';

export default function Guests() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Sync guests automatically with active bookings or manual registry
  const [guests, setGuests] = useState(() => {
    const savedBookings = JSON.parse(localStorage.getItem('aurastay_bookings') || '[]');
    
    // Map bookings to guest profiles dynamically
    const bookingGuests = savedBookings.map((b, index) => ({
      id: `GST-90${index}`,
      name: b.guest,
      email: `${b.guest.toLowerCase().replace(/\s+/g, '')}@example.com`,
      phone: '+1 555-0199',
      nationality: 'United States',
      room: b.room,
      status: 'Checked In',
      vip: index === 0 ? true : false
    }));

    const savedManualGuests = JSON.parse(localStorage.getItem('aurastay_manual_guests') || '[]');
    const combined = [...bookingGuests, ...savedManualGuests];

    if (combined.length > 0) return combined;

    return [
      { id: 'GST-301', name: 'Sarah Jenkins', email: 'sarah.j@example.com', phone: '+1 555-0192', nationality: 'United States', room: 'Suite #304 (4 Days)', status: 'Checked In', vip: true },
      { id: 'GST-302', name: 'Michael Chang', email: 'm.chang@example.com', phone: '+1 555-4921', nationality: 'Canada', room: 'Room #102 (2 Days)', status: 'Reserved', vip: false }
    ];
  });

  const [newGuest, setNewGuest] = useState({ name: '', email: '', phone: '', nationality: '', room: '' });

  // Auto-sync whenever bookings change
  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem('aurastay_bookings') || '[]');
    const bookingGuests = savedBookings.map((b, index) => ({
      id: `GST-90${index}`,
      name: b.guest,
      email: `${b.guest.toLowerCase().replace(/\s+/g, '')}@example.com`,
      phone: '+1 555-0199',
      nationality: 'United States',
      room: b.room,
      status: 'Checked In',
      vip: index === 0
    }));

    const savedManualGuests = JSON.parse(localStorage.getItem('aurastay_manual_guests') || '[]');
    setGuests([...bookingGuests, ...savedManualGuests]);
  }, []);

  const handleRegisterGuest = (e) => {
    e.preventDefault();
    if (!newGuest.name) return;

    const created = {
      id: `GST-${Math.floor(100 + Math.random() * 900)}`,
      name: newGuest.name,
      email: newGuest.email || 'guest@example.com',
      phone: newGuest.phone || '+1 555-0000',
      nationality: newGuest.nationality || 'International',
      room: newGuest.room || 'Standard Room',
      status: 'Checked In',
      vip: false
    };

    const updatedManual = [created, ...JSON.parse(localStorage.getItem('aurastay_manual_guests') || '[]')];
    localStorage.setItem('aurastay_manual_guests', JSON.stringify(updatedManual));

    const savedBookings = JSON.parse(localStorage.getItem('aurastay_bookings') || '[]');
    const bookingGuests = savedBookings.map((b, index) => ({
      id: `GST-90${index}`,
      name: b.guest,
      email: `${b.guest.toLowerCase().replace(/\s+/g, '')}@example.com`,
      phone: '+1 555-0199',
      nationality: 'United States',
      room: b.room,
      status: 'Checked In',
      vip: false
    }));

    setGuests([...bookingGuests, ...updatedManual]);
    setIsModalOpen(false);
    setNewGuest({ name: '', email: '', phone: '', nationality: '', room: '' });
  };

  const filteredGuests = guests.filter(g => 
    g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slateText">Guest Directory</h1>
          <p className="text-sm text-slateText-secondary">Real-time synced customer records, VIP profiles, and stay info.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-btn text-sm font-bold shadow-subtle hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Register Guest</span>
        </button>
      </div>

      <div className="bg-surface p-4 rounded-enterprise border border-border shadow-card">
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slateText-muted" />
          <input 
            type="text"
            placeholder="Search guests by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
          />
        </div>
      </div>

      {filteredGuests.length === 0 ? (
        <div className="bg-surface p-12 text-center rounded-enterprise border border-border shadow-card">
          <p className="text-sm text-slateText-secondary">No guests found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuests.map((guest) => (
            <div key={guest.id} className="bg-surface p-5 rounded-enterprise border border-border shadow-card flex flex-col justify-between space-y-4 hover:border-primary/50 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 text-primary font-bold rounded-full flex items-center justify-center text-lg">
                    {guest.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slateText">{guest.name}</h3>
                      {guest.vip && (
                        <span className="bg-amber-500/10 text-amber-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-500/20">VIP</span>
                      )}
                    </div>
                    <span className="text-xs text-slateText-secondary">{guest.id}</span>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  guest.status === 'Checked In' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                }`}>
                  {guest.status}
                </span>
              </div>

              <div className="space-y-2 text-xs text-slateText-secondary border-t border-b border-border py-3">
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

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slateText-secondary font-semibold">Assigned Room:</span>
                <span className="font-bold text-primary flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" />
                  {guest.room}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Register New Guest">
        <form onSubmit={handleRegisterGuest} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Full Name</label>
            <input 
              type="text" 
              required
              placeholder="e.g. David Warner"
              value={newGuest.name}
              onChange={(e) => setNewGuest({...newGuest, name: e.target.value})}
              className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Email Address</label>
            <input 
              type="email" 
              placeholder="e.g. david@example.com"
              value={newGuest.email}
              onChange={(e) => setNewGuest({...newGuest, email: e.target.value})}
              className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Phone Number</label>
            <input 
              type="text" 
              placeholder="e.g. +1 555-0192"
              value={newGuest.phone}
              onChange={(e) => setNewGuest({...newGuest, phone: e.target.value})}
              className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Nationality</label>
            <input 
              type="text" 
              placeholder="e.g. Australia"
              value={newGuest.nationality}
              onChange={(e) => setNewGuest({...newGuest, nationality: e.target.value})}
              className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slateText-secondary mb-1">Assigned Room</label>
            <input 
              type="text" 
              placeholder="e.g. Suite 202"
              value={newGuest.room}
              onChange={(e) => setNewGuest({...newGuest, room: e.target.value})}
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
              Register Guest
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}