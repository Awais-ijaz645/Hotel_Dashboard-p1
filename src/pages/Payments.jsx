import React, { useState, useEffect } from 'react';
import { DollarSign, Clock, CreditCard, RefreshCw, Search } from 'lucide-react';

export default function Payments() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  
  const [transactions, setTransactions] = useState(() => {
    const savedBookings = JSON.parse(localStorage.getItem('aurastay_bookings') || '[]');
    
    const bookingTxns = savedBookings.map((b, index) => ({
      id: `TXN-${9000 + index}`,
      guest: b.guest,
      room: b.room,
      method: 'Credit Card (**** 4242)',
      date: 'Jul 30, 2026',
      // Map Confirmed/Paid correctly
      status: b.status === 'Pending' ? 'Pending' : 'Paid',
      amount: b.amount || '$250'
    }));

    if (bookingTxns.length > 0) return bookingTxns;

    return [
      { id: 'TXN-9821', guest: 'Eleanor Vance', room: 'Suite #402', method: 'Credit Card (**** 4242)', date: 'Jul 30, 2026', status: 'Paid', amount: '$1,240' }
    ];
  });

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem('aurastay_bookings') || '[]');
    if (savedBookings.length > 0) {
      const updatedTxns = savedBookings.map((b, index) => ({
        id: `TXN-${9000 + index}`,
        guest: b.guest,
        room: b.room,
        method: 'Credit Card (**** 4242)',
        date: 'Jul 30, 2026',
        status: b.status === 'Pending' ? 'Pending' : 'Paid',
        amount: b.amount || '$250'
      }));
      setTransactions(updatedTxns);
    }
  }, []);

  // Calculate revenue considering both 'Paid' and 'Confirmed' statuses as valid revenue
  const totalRevenueNum = transactions
    .filter(t => t.status === 'Paid' || t.status === 'Confirmed')
    .reduce((acc, curr) => {
      const num = Number(curr.amount.replace(/[^0-9.-]+/g, ""));
      return acc + (isNaN(num) ? 0 : num);
    }, 0);

  const pendingCount = transactions.filter(t => t.status === 'Pending').length;
  const paidCount = transactions.filter(t => t.status === 'Paid' || t.status === 'Confirmed').length;

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.guest.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.room.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterStatus === 'All' || 
                          (filterStatus === 'Paid' && (t.status === 'Paid' || t.status === 'Confirmed')) ||
                          t.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slateText">Payments & Transactions</h1>
        <p className="text-sm text-slateText-secondary">Track financial transactions, pending invoices, and live revenue metrics.</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-surface p-5 rounded-enterprise border border-border shadow-card flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slateText-secondary mb-1">Total Revenue (Live)</p>
            <h3 className="text-2xl font-bold text-slateText">${totalRevenueNum.toLocaleString()}</h3>
            <span className="text-xs font-semibold text-success mt-1 inline-block">+14.2% vs last month</span>
          </div>
          <div className="w-12 h-12 bg-success/10 text-success rounded-btn flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-surface p-5 rounded-enterprise border border-border shadow-card flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slateText-secondary mb-1">Pending Collections</p>
            <h3 className="text-2xl font-bold text-slateText">${pendingCount * 450}</h3>
            <span className="text-xs font-semibold text-warning mt-1 inline-block">{pendingCount} invoices awaiting</span>
          </div>
          <div className="w-12 h-12 bg-warning/10 text-warning rounded-btn flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-surface p-5 rounded-enterprise border border-border shadow-card flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slateText-secondary mb-1">Processed Transactions</p>
            <h3 className="text-2xl font-bold text-slateText">{paidCount}</h3>
            <span className="text-xs font-semibold text-success mt-1 inline-block">100% success rate</span>
          </div>
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-btn flex items-center justify-center">
            <CreditCard className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-surface p-5 rounded-enterprise border border-border shadow-card flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slateText-secondary mb-1">Refunds Issued</p>
            <h3 className="text-2xl font-bold text-slateText">$0</h3>
            <span className="text-xs font-semibold text-slateText-secondary mt-1 inline-block">0 claims processed</span>
          </div>
          <div className="w-12 h-12 bg-rose-500/10 text-rose-500 rounded-btn flex items-center justify-center">
            <RefreshCw className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface p-4 rounded-enterprise border border-border shadow-card">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slateText-muted" />
          <input 
            type="text"
            placeholder="Search transaction ID, guest, or room..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          {['All', 'Paid', 'Pending', 'Refunded'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-btn text-xs font-bold transition-all ${
                filterStatus === status 
                  ? 'bg-primary text-primary-foreground shadow-subtle' 
                  : 'bg-background text-slateText-secondary border border-border hover:bg-surface'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-surface rounded-enterprise border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background/50 text-xs font-bold text-slateText-secondary uppercase tracking-wider">
                <th className="p-4">Transaction ID</th>
                <th className="p-4">Guest / Room</th>
                <th className="p-4">Payment Method</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slateText-secondary">
                    No transactions found matching your search.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-background/40 transition-colors">
                    <td className="p-4 font-bold text-primary">{tx.id}</td>
                    <td className="p-4">
                      <div className="font-bold text-slateText">{tx.guest}</div>
                      <div className="text-xs text-slateText-secondary">{tx.room}</div>
                    </td>
                    <td className="p-4 text-slateText-secondary">{tx.method}</td>
                    <td className="p-4 text-slateText-secondary">{tx.date}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        tx.status === 'Paid' || tx.status === 'Confirmed' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="p-4 text-right font-bold text-slateText">{tx.amount}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}