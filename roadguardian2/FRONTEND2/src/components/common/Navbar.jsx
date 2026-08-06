import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiUser, FiLogOut, FiShield, FiMapPin } from 'react-icons/fi';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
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

  const handleAuthClick = () => {
    if (user) {
      logout();
      navigate('/login');
    } else {
      navigate('/login');
    }
  };

  return (
    <header className="h-14 bg-[#6B4E3D] text-[#FFF8F1] px-4 sm:px-6 flex items-center justify-between border-b border-[#5A3E2E] shrink-0">
      {/* Title */}
      <Link to="/" className="flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-[#8A634C] flex items-center justify-center font-bold text-white text-xs tracking-wider shrink-0 shadow">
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

      {/* Header Info & Operator Details */}
      <div className="flex items-center gap-4 sm:gap-6 text-xs text-[#F4E9DD] font-medium">
        <div className="hidden lg:block">
          <span className="text-[#E9DCCF]">Date:</span> <strong className="text-[#FFF8F1] ml-1">{dateStr || '05 Aug 2026'}</strong>
        </div>
        <div className="hidden md:block">
          <span className="text-[#E9DCCF]">Time:</span> <strong className="text-[#FFF8F1] ml-1">{timeStr || '00:00:00 UTC'}</strong>
        </div>

        {/* Logged in Operator Profile info */}
        {user ? (
          <div className="flex items-center gap-3 bg-[#5A3E2E] px-3 py-1 rounded-lg border border-[#4B3628]">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-[11px] text-[#FFF8F1] font-semibold flex items-center justify-end gap-1">
                <FiUser className="text-[#E9DCCF]" /> {user.name} ({user.id || 'OP-8492'})
              </span>
              <span className="text-[10px] text-[#E9DCCF] flex items-center justify-end gap-1">
                <span className="bg-[#8A634C] text-white px-1.5 py-[1px] rounded text-[9px] font-bold">{user.nh_number || 'NH-44'}</span>
                <span className="truncate max-w-[130px]">{user.toll_gate || 'Toll Gate #04'}</span>
              </span>
            </div>
            <button
              onClick={handleAuthClick}
              title="Logout / Switch Operator"
              className="p-1.5 bg-[#8A634C] hover:bg-[#A3755A] text-white rounded transition-colors flex items-center gap-1 text-[11px]"
            >
              <FiLogOut />
              <span className="hidden xl:inline">Logout</span>
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="px-3 py-1 bg-[#8A634C] hover:bg-[#A3755A] text-white font-semibold text-xs rounded transition-colors flex items-center gap-1.5"
          >
            <FiUser />
            Operator Login
          </Link>
        )}

        <div className="bg-[#2E7D5B] text-white font-semibold px-2.5 py-0.5 rounded text-[11px] hidden sm:block">
          System Online
        </div>
      </div>
    </header>
  );
};

export default Navbar;
