import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Live Camera Feeds', path: '/live' },
    { name: 'AI Vision Perception', path: '/offline' },
    { name: 'Camera Management', path: '/cameras' },
    { name: 'Incidents Archive', path: '/incidents' },
    { name: 'Reports & PDF', path: '/reports' },
    { name: 'Settings & Health', path: '/settings' },
  ];

  return (
    <aside className="w-52 bg-slate-100 border-r border-slate-300 p-3 hidden md:block shrink-0 min-h-[calc(100vh-6rem)]">
      <div className="px-3 py-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
        Menu
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `block px-3.5 py-2.5 rounded text-xs font-sans transition-colors ${
                isActive
                  ? 'bg-blue-700 text-white font-bold'
                  : 'text-slate-700 font-medium hover:bg-slate-200'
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
