import React from 'react';

const Badge = ({ variant = 'info', children, className = '' }) => {
  const variants = {
    critical: 'bg-[#FDE8E8] text-[#9B1C1C] border-[#F8B4B4] font-bold',
    high: 'bg-[#FDE8E8] text-[#9B1C1C] border-[#F8B4B4] font-semibold',
    medium: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A] font-semibold',
    low: 'bg-[#EFE3D3] text-[#6B4E3D] border-[#D5C2B1] font-medium',
    active: 'bg-[#E6F4EA] text-[#166534] border-[#A7F3D0] font-semibold',
    online: 'bg-[#E6F4EA] text-[#166534] border-[#A7F3D0] font-semibold',
    offline: 'bg-[#EFE3D3] text-[#7A5A43] border-[#D5C2B1] font-medium',
    info: 'bg-[#EFE3D3] text-[#6B4E3D] border-[#D5C2B1] font-medium',
    confirmed: 'bg-[#E6F4EA] text-[#166534] border-[#A7F3D0] font-semibold',
    unverified: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A] font-medium',
    dismissed: 'bg-[#EFE3D3] text-[#7A5A43] border-[#D5C2B1] font-medium',
    warning: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A] font-semibold',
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
