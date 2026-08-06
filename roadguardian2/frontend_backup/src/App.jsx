import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './pages/DashboardPage';
import LiveMonitoringPage from './pages/LiveMonitoringPage';
import OfflineAnalysisPage from './pages/OfflineAnalysisPage';
import IncidentHistoryPage from './pages/IncidentHistoryPage';
import IncidentDetailPage from './pages/IncidentDetailPage';
import EmergencyDispatchPage from './pages/EmergencyDispatchPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import CameraManagementPage from './pages/CameraManagementPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="dashboard/live" element={<LiveMonitoringPage />} />
          <Route path="dashboard/offline" element={<OfflineAnalysisPage />} />
          <Route path="dashboard/incidents" element={<IncidentHistoryPage />} />
          <Route path="dashboard/incidents/:id" element={<IncidentDetailPage />} />
          <Route path="dashboard/dispatch" element={<EmergencyDispatchPage />} />
          <Route path="dashboard/reports" element={<ReportsPage />} />
          <Route path="dashboard/settings" element={<SettingsPage />} />
          <Route path="cameras" element={<CameraManagementPage />} />
          <Route path="live" element={<LiveMonitoringPage />} />
          <Route path="offline" element={<OfflineAnalysisPage />} />
          <Route path="incidents" element={<IncidentHistoryPage />} />
          <Route path="incidents/:id" element={<IncidentDetailPage />} />
          <Route path="dispatch" element={<EmergencyDispatchPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="analytics" element={<DashboardPage />} />
          <Route path="health" element={<SettingsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<DashboardPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
