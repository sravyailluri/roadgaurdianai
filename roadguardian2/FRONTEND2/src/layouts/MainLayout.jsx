import React from 'react';
import { Outlet } from 'react-router-dom';

import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import FooterStatus from '../components/common/FooterStatus';
import HighwaySelectorHeader from '../components/dashboard/HighwaySelectorHeader';


/**
 * Main App Layout
 * Shell layout containing persistent navigation, global highway selector,
 * sidebar, dynamic route outlet, and bottom status indicator.
 */
export const MainLayout = () => {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#F6EEE2] font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] text-[#4B3628]">
      <header className="flex-none">
        <Navbar />
        <HighwaySelectorHeader />
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="flex-none">
          <Sidebar />
        </aside>

        <main className="flex-1 overflow-y-auto bg-[#FCF8F2] p-4 focus:outline-none font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif]" id="main-content">
          <Outlet />
        </main>
      </div>

      <footer className="flex-none">
        <FooterStatus />
      </footer>
    </div>
  );
};

export default MainLayout;

