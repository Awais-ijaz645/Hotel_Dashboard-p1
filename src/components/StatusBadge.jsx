import React from 'react';

export default function StatusBadge({ status }) {
  const getStyles = (st) => {
    switch (st?.toLowerCase()) {
      case 'active':
      case 'paid':
      case 'clean':
      case 'available':
      case 'present':
      case 'confirmed':
        return 'bg-success/10 text-success border-success/20';
      case 'pending':
      case 'reserved':
      case 'in progress':
      case 'on leave':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'occupied':
        return 'bg-secondary/10 text-secondary border-secondary/20';
      case 'maintenance':
      case 'absent':
      case 'refunded':
      case 'danger':
        return 'bg-danger/10 text-danger border-danger/20';
      default:
        return 'bg-slateText-secondary/10 text-slateText-secondary border-slateText-secondary/20';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getStyles(status)}`}>
      {status}
    </span>
  );
}