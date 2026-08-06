import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const navItems = [
    { name: '📊 Dashboard', path: '/' },
    { name: '📹 Camera Feeds', path: '/live' },
    { name: '👁️ AI Perception (Offline)', path: '/offline' },
    { name: '⚠️ Incidents Archive', path: '/incidents' },
    { name: '📱 Emergency Dispatch', path: '/dispatch' },
    { name: '📄 Reports & Dossiers', path: '/reports' },
    { name: '📷 Camera Management', path: '/cameras' },
    { name: '⚙️ Settings & Health', path: '/settings' },
  ];

  return (
    <aside className="w-56 bg-[#F3E6D7] border-r border-[#D8C3AF] p-3 hidden md:block shrink-0 min-h-[calc(100vh-6rem)] shadow-2xs">
      <div className="px-3 py-1.5 text-[11px] font-bold text-[#7A5A43] uppercase tracking-wider mb-2 font-mono border-b border-[#D8C3AF]">
        NAVIGATION MENU
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `block px-3.5 py-2.5 rounded text-xs transition-all ${
                isActive
                  ? 'bg-[#8A634C] text-white font-bold shadow-xs'
                  : 'text-[#5E4637] font-semibold hover:bg-[#E6D3C1]'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
