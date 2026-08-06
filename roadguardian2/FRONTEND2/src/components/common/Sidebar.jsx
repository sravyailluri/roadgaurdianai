import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Camera Feeds', path: '/live' },
    { name: 'Offline Media Perception', path: '/offline' },
    { name: 'Cross-Camera ReID', path: '/cross-camera' },
    { name: 'Camera Management', path: '/cameras' },
    { name: 'Incidents', path: '/incidents' },
    { name: 'Reports', path: '/reports' },
    { name: 'Settings & Health', path: '/settings' },
    { name: 'Operator Login / Register', path: '/login' },
  ];

  return (
    <aside className="w-52 bg-[#F3E6D7] border-r border-[#D8C3AF] p-3 hidden md:block shrink-0 min-h-[calc(100vh-6rem)]">
      <div className="px-3 py-1.5 text-[11px] font-semibold text-[#7A5A43] uppercase tracking-wider mb-2">
        Menu
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `block px-3.5 py-2.5 rounded text-xs transition-colors ${
                isActive
                  ? 'bg-[#8A634C] text-white font-semibold'
                  : 'text-[#5E4637] font-medium hover:bg-[#E6D3C1]'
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
