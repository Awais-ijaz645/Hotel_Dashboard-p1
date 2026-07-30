import React, { useState } from 'react';
import { Settings as SettingsIcon, User, Bell, Shield, Database, Save } from 'lucide-react';

export default function Settings() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slateText">System Settings</h1>
          <p className="text-sm text-slateText-secondary mt-1">Configure hotel properties, administrator permissions, and notifications.</p>
        </div>
        <button 
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-btn text-sm font-medium hover:bg-primary/90 transition-colors shadow-subtle flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{saved ? 'Changes Saved!' : 'Save Preferences'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-surface p-6 rounded-enterprise border border-border shadow-card space-y-4 lg:col-span-1">
          <h3 className="text-base font-bold text-slateText flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            <span>Hotel Profile</span>
          </h3>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slateText-secondary block mb-1">Hotel Name</label>
              <input type="text" defaultValue="AuraStay Enterprise Admin" className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slateText-secondary block mb-1">Contact Email</label>
              <input type="email" defaultValue="admin@aurastay.com" className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slateText-secondary block mb-1">Timezone</label>
              <input type="text" defaultValue="UTC+05:00 (Islamabad, Karachi)" className="w-full px-3 py-2 bg-background border border-border rounded-btn text-sm text-slateText outline-none focus:border-primary" />
            </div>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-enterprise border border-border shadow-card space-y-4 lg:col-span-2">
          <h3 className="text-base font-bold text-slateText flex items-center gap-2">
            <Bell className="w-4 h-4 text-primary" />
            <span>Notification & Security Preferences</span>
          </h3>
          <div className="space-y-4 pt-2">
            <label className="flex items-center justify-between p-3 bg-background rounded-btn border border-border cursor-pointer">
              <div>
                <div className="text-sm font-semibold text-slateText">Email Alerts for New Bookings</div>
                <div className="text-xs text-slateText-secondary">Receive instant email notifications whenever a guest books a room.</div>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-primary cursor-pointer" />
            </label>

            <label className="flex items-center justify-between p-3 bg-background rounded-btn border border-border cursor-pointer">
              <div>
                <div className="text-sm font-semibold text-slateText">Housekeeping Status Reminders</div>
                <div className="text-xs text-slateText-secondary">Get automated prompts when room cleaning transitions take longer than 30 mins.</div>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-primary cursor-pointer" />
            </label>

            <label className="flex items-center justify-between p-3 bg-background rounded-btn border border-border cursor-pointer">
              <div>
                <div className="text-sm font-semibold text-slateText">Two-Factor Authentication (2FA)</div>
                <div className="text-xs text-slateText-secondary">Require OTP confirmation for administrator logins.</div>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-primary cursor-pointer" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}