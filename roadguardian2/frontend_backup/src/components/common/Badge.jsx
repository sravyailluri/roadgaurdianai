import React from 'react';

const Badge = ({ variant = 'info', children, className = '' }) => {
  const variants = {
    critical: 'bg-red-100 text-red-800 border-red-300 font-semibold',
    high: 'bg-orange-100 text-orange-800 border-orange-300 font-semibold',
    medium: 'bg-amber-100 text-amber-800 border-amber-300 font-medium',
    low: 'bg-blue-100 text-blue-800 border-blue-300 font-medium',
    active: 'bg-emerald-100 text-emerald-800 border-emerald-300 font-semibold',
    online: 'bg-emerald-100 text-emerald-800 border-emerald-300 font-semibold',
    offline: 'bg-slate-100 text-slate-700 border-slate-300 font-medium',
    info: 'bg-blue-50 text-blue-700 border-blue-200 font-medium',
    confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-300 font-semibold',
    unverified: 'bg-amber-50 text-amber-800 border-amber-200 font-medium',
    dismissed: 'bg-slate-100 text-slate-600 border-slate-300 font-medium',
    warning: 'bg-amber-100 text-amber-800 border-amber-300 font-semibold',
  };

  const safeVariant = typeof variant === 'string' ? variant.toLowerCase() : 'info';
  const selectedVariant = variants[safeVariant] || variants.info;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-mono border ${selectedVariant} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
