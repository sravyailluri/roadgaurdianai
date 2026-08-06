import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { hour12: false }) + ' UTC');
      setDateStr(now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-14 bg-[#6B4E3D] text-[#FFF8F1] px-6 flex items-center justify-between border-b border-[#5A3E2E] shrink-0">
      {/* Title */}
      <Link to="/" className="flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-[#8A634C] flex items-center justify-center font-bold text-white text-xs tracking-wider shrink-0">
          NHAI
        </div>
        <div>
          <h1 className="font-semibold text-sm tracking-tight text-[#FFF8F1] leading-none">
            National Highway Incident Monitoring System
          </h1>
          <p className="text-[11px] text-[#E9DCCF] font-normal mt-0.5">
            Powered by RoadGuardian AI
          </p>
        </div>
      </Link>

      {/* Header Info */}
      <div className="flex items-center gap-6 text-xs text-[#F4E9DD] font-medium">
        <div className="hidden md:block">
          <span className="text-[#E9DCCF]">Date:</span> <strong className="text-[#FFF8F1] ml-1">{dateStr || '05 Aug 2026'}</strong>
        </div>
        <div>
          <span className="text-[#E9DCCF]">Time:</span> <strong className="text-[#FFF8F1] ml-1">{timeStr || '00:00:00 UTC'}</strong>
        </div>
        <div className="hidden sm:block">
          <span className="text-[#E9DCCF]">Operator:</span> <strong className="text-[#FFF8F1] ml-1">OP-8492</strong>
        </div>
        <div className="bg-[#2E7D5B] text-white font-semibold px-2.5 py-0.5 rounded text-[11px]">
          System Online
        </div>
      </div>
    </header>
  );
};

export default Navbar;
