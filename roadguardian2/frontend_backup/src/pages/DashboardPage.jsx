import React, { useState, useEffect } from 'react';
import CameraWall from '../components/dashboard/CameraWall';
import IncidentQueueTable from '../components/dashboard/IncidentQueueTable';
import OperationsSummaryCards from '../components/dashboard/OperationsSummaryCards';
import AuditTrailViewer from '../components/dashboard/AuditTrailViewer';
import dashboardService from '../services/dashboardService';

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dashRes = await dashboardService.getSummary().catch(() => null);
        if (dashRes) {
          setDashboardData(dashRes);
        }
      } catch (err) {
        console.error('Error loading summary:', err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-4 text-slate-900 pb-8">
      {/* Module 8: Operations Summary Metrics */}
      <OperationsSummaryCards />

      {/* Main CCTV & Incidents Grid */}
      <div className="h-full flex flex-col lg:flex-row gap-4">
        {/* 4 CCTV feeds (75% width) */}
        <div className="lg:w-[75%] flex-1">
          <CameraWall />
        </div>

        {/* Active Incidents Table (25% width) */}
        <div className="lg:w-[25%] shrink-0">
          <IncidentQueueTable incidents={dashboardData?.recent_incidents} />
        </div>
      </div>

      {/* Module 6: Audit Trail Viewer */}
      <AuditTrailViewer />
    </div>
  );
};

export default DashboardPage;
