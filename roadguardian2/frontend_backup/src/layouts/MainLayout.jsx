import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import FooterStatus from '../components/common/FooterStatus';
import HighwaySelectorHeader from '../components/dashboard/HighwaySelectorHeader';

const MainLayout = () => {
  return (
    <div className="h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans overflow-hidden">
      {/* 1. Header */}
      <Navbar />

      {/* Module 1 Multi-Highway & Module 5 RBAC Selector */}
      <HighwaySelectorHeader />

      {/* Center Row: Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* 2. Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 bg-[#F8FAFC]">
          <Outlet />
        </main>
      </div>

      {/* 5. Bottom Status Bar */}
      <FooterStatus />
    </div>
  );
};

export default MainLayout;
