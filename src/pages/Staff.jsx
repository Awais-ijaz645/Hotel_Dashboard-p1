import React, { useState } from 'react';
import { Users, Shield, Clock, CheckCircle2, XCircle, AlertCircle, Search } from 'lucide-react';

export default function Staff() {
  const [searchTerm, setSearchTerm] = useState('');

  const staffData = [
    { id: 'STF-301', name: 'Liam Hemsworth', role: 'Front Desk Manager', department: 'Reception', shift: 'Morning (08:00 - 16:00)', attendance: 'Present', status: 'Online', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
    { id: 'STF-302', name: 'Olivia Wilde', role: 'Head Housekeeper', department: 'Housekeeping', shift: 'Morning (07:00 - 15:00)', attendance: 'Present', status: 'Online', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
    { id: 'STF-303', name: 'Ethan Hunt', role: 'Night Auditor', department: 'Finance & Front Desk', shift: 'Night (23:00 - 07:00)', attendance: 'Absent', status: 'Offline', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80' },
    { id: 'STF-304', name: 'Chloe Grace', role: 'Receptionist', department: 'Reception', shift: 'Evening (15:00 - 23:00)', attendance: 'Present', status: 'Online', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' },
    { id: 'STF-305', name: 'Lucas Scott', role: 'Maintenance Engineer', department: 'Facility', shift: 'Morning (08:00 - 16:00)', attendance: 'On Leave', status: 'On Leave', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
    { id: 'STF-306', name: 'Mia Thermopolis', role: 'Guest Relations', department: 'Concierge', shift: 'Evening (14:00 - 22:00)', attendance: 'Present', status: 'Online', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80' },
  ];

  const filteredStaff = staffData.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.role.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slateText">Staff & Operations</h1>
          <p className="text-sm text-slateText-secondary mt-1">Monitor staff shifts, attendance tracking, roles, and real-time availability.</p>
        </div>
      </div>

      {/* Search Toolbar */}
      <div className="bg-surface p-4 rounded-enterprise border border-border shadow-card flex items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slateText-muted" />
          <input 
            type="text" 
            placeholder="Search staff name, role, or department..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-btn text-sm text-slateText placeholder:text-slateText-muted outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="text-xs text-slateText-secondary font-medium">
          Total Active Staff: <strong className="text-slateText">{staffData.length}</strong>
        </div>
      </div>

      {/* Staff Table */}
      <div className="bg-surface rounded-enterprise border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background border-b border-border text-[13px] font-semibold text-slateText-secondary uppercase tracking-wider">
                <th className="py-3.5 px-6">Staff Member</th>
                <th className="py-3.5 px-6">Role & Department</th>
                <th className="py-3.5 px-6">Assigned Shift</th>
                <th className="py-3.5 px-6">Attendance</th>
                <th className="py-3.5 px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {filteredStaff.map((staff) => (
                <tr key={staff.id} className="hover:bg-background/60 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={staff.avatar} alt={staff.name} className="w-10 h-10 rounded-full object-cover border border-border" />
                      <div>
                        <div className="font-semibold text-slateText">{staff.name}</div>
                        <span className="text-xs text-slateText-secondary">{staff.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-medium text-slateText">{staff.role}</div>
                    <div className="text-xs text-slateText-secondary">{staff.department}</div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-xs font-medium text-slateText flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slateText-muted" />
                      <span>{staff.shift}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      staff.attendance === 'Present' ? 'bg-success/10 text-success' :
                      staff.attendance === 'Absent' ? 'bg-danger/10 text-danger' :
                      'bg-warning/10 text-warning'
                    }`}>
                      {staff.attendance}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      staff.status === 'Online' ? 'bg-success/10 text-success' :
                      staff.status === 'Offline' ? 'bg-slateText-secondary/10 text-slateText-secondary' :
                      'bg-warning/10 text-warning'
                    }`}>
                      {staff.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}