import React, { useState } from 'react';

const ReportsPage = () => {
  const [timeframe, setTimeframe] = useState('daily');

  const reportData = {
    daily: {
      period: 'Today (06 Aug 2026)',
      totalIncidents: 4,
      collisions: 1,
      stalledVehicles: 2,
      debris: 1,
      avgResponseTime: '6.4 mins',
      resolvedRate: '100%'
    },
    weekly: {
      period: 'This Week (31 Jul - 06 Aug 2026)',
      totalIncidents: 22,
      collisions: 5,
      stalledVehicles: 12,
      debris: 5,
      avgResponseTime: '7.1 mins',
      resolvedRate: '95.4%'
    },
    monthly: {
      period: 'This Month (August 2026)',
      totalIncidents: 89,
      collisions: 18,
      stalledVehicles: 48,
      debris: 23,
      avgResponseTime: '6.8 mins',
      resolvedRate: '97.8%'
    }
  };

  const current = reportData[timeframe] || reportData.daily;

  const handleDownloadPDF = () => {
    window.open('/api/v1/reports/INC-SUMMARY/pdf?severity=HIGH', '_blank');
  };

  const handleExportCSV = () => {
    const csvRows = [
      ["Incident ID", "Category", "Location", "Camera ID", "Severity", "Confidence Score", "Status", "Timestamp"],
      ["INC-8921", "Vehicle Collision & Explosion", "NH-44 KM 214", "CAM-02", "CRITICAL", "96.8%", "VERIFIED", "2026-08-06 10:42:10 UTC"],
      ["INC-FIRE-01", "Vehicle / Roadway Fire Hazard", "NH-44 KM 214", "CAM-02", "CRITICAL", "98.2%", "VERIFIED", "2026-08-06 10:35:00 UTC"],
      ["INC-SMK-02", "Highway Heavy Smoke Obstruction", "NH-44 KM 210", "CAM-01", "MEDIUM", "86.4%", "VERIFIED", "2026-08-06 10:15:00 UTC"],
      ["INC-FOG-03", "Dense Fog Low Visibility Hazard", "NH-48 KM 180", "CAM-03", "MEDIUM", "88.0%", "VERIFIED", "2026-08-06 09:50:00 UTC"],
      ["INC-WTR-05", "Torrential Weather & Aquaplaning", "NH-16 KM 95", "CAM-04", "MEDIUM", "90.1%", "VERIFIED", "2026-08-06 09:20:00 UTC"],
      ["INC-CLEAR", "No Incident (Normal Traffic Flow)", "NH-44 KM 200", "CAM-02", "NONE", "3.2%", "CLEAR ROAD", "2026-08-06 09:00:00 UTC"]
    ];
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "NHAI_Incident_Telemetry_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-5 max-w-5xl mx-auto text-slate-900 font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif]">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-300 pb-3">
        <div>
          <h1 className="text-base font-semibold text-slate-900 tracking-tight">
            Highway Incident Reports & Telemetry Dossiers
          </h1>
          <p className="text-sm text-slate-600 mt-0.5 leading-5">
            Generate and export official NHAI incident summaries, severity breakdown, and response telemetry.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 rounded bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-sm font-semibold transition-colors cursor-pointer shadow-xs"
          >
            Export CSV Data
          </button>

          <button
            onClick={handleDownloadPDF}
            className="px-4 py-2 rounded bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer shadow-xs"
          >
            📄 Download Official PDF Report
          </button>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="flex items-center gap-2 p-1.5 bg-white border border-slate-300 rounded text-sm shadow-xs">
        <span className="text-slate-600 font-semibold px-2">Timeframe:</span>
        <button
          onClick={() => setTimeframe('daily')}
          className={`px-4 py-1.5 rounded font-semibold transition-all cursor-pointer ${
            timeframe === 'daily'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          Daily Incidents
        </button>
        <button
          onClick={() => setTimeframe('weekly')}
          className={`px-4 py-1.5 rounded font-semibold transition-all cursor-pointer ${
            timeframe === 'weekly'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          Weekly Incidents
        </button>
        <button
          onClick={() => setTimeframe('monthly')}
          className={`px-4 py-1.5 rounded font-semibold transition-all cursor-pointer ${
            timeframe === 'monthly'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          Monthly Incidents
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
        <div className="p-4 rounded bg-white border border-slate-300 space-y-1 shadow-xs">
          <span className="text-slate-500 uppercase font-semibold text-[11px]">Total Incidents</span>
          <p className="text-xl font-semibold text-slate-900">{current.totalIncidents}</p>
          <span className="text-slate-500">{current.period}</span>
        </div>

        <div className="p-4 rounded bg-white border border-slate-300 space-y-1 shadow-xs">
          <span className="text-slate-500 uppercase font-semibold text-[11px]">Avg Response Time</span>
          <p className="text-xl font-semibold text-blue-700">{current.avgResponseTime}</p>
          <span className="text-slate-500">Dispatch to Scene</span>
        </div>

        <div className="p-4 rounded bg-white border border-slate-300 space-y-1 shadow-xs">
          <span className="text-slate-500 uppercase font-semibold text-[11px]">Vehicle Collisions</span>
          <p className="text-xl font-semibold text-red-700">{current.collisions}</p>
          <span className="text-slate-500">Verified Collisions</span>
        </div>

        <div className="p-4 rounded bg-white border border-slate-300 space-y-1 shadow-xs">
          <span className="text-slate-500 uppercase font-semibold text-[11px]">Resolution Rate</span>
          <p className="text-xl font-semibold text-emerald-700">{current.resolvedRate}</p>
          <span className="text-slate-500">Closed & Cleared</span>
        </div>
      </div>

      {/* Summary Table */}
      <div className="bg-white border border-slate-300 rounded p-4 space-y-3 text-xs shadow-xs">
        <h3 className="font-semibold text-slate-900 uppercase tracking-wider text-sm border-b border-slate-200 pb-2">
          Incident Category Summary ({current.period})
        </h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-semibold uppercase text-sm">
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Count</th>
              <th className="px-4 py-3">Avg Dispatch ETA</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-800">
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900 text-sm">Vehicle Collision</td>
              <td className="px-4 py-3 font-semibold text-slate-900 text-sm">{current.collisions}</td>
              <td className="px-4 py-3 text-slate-600 text-sm">6.0 mins</td>
              <td className="px-4 py-3"><span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold border border-emerald-300">Resolved</span></td>
              <td className="px-4 py-3">
                <a href="/api/v1/reports/INC-COL-8921/pdf?severity=HIGH" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded bg-blue-700 text-white font-semibold text-xs hover:bg-blue-800 transition-colors">
                  📄 PDF Report
                </a>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900 text-sm">Vehicle / Roadway Fire Hazard</td>
              <td className="px-4 py-3 font-semibold text-slate-900 text-sm">1</td>
              <td className="px-4 py-3 text-slate-600 text-sm">3.0 mins</td>
              <td className="px-4 py-3"><span className="px-2.5 py-0.5 rounded bg-red-100 text-red-800 font-semibold border border-red-300">Active Response</span></td>
              <td className="px-4 py-3">
                <a href="/api/v1/reports/INC-FIRE-01/pdf?severity=HIGH" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded bg-blue-700 text-white font-semibold text-xs hover:bg-blue-800 transition-colors">
                  📄 PDF Report
                </a>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900 text-sm">Stalled Vehicle / Shoulder Hazard</td>
              <td className="px-4 py-3 font-semibold text-slate-900 text-sm">{current.stalledVehicles}</td>
              <td className="px-4 py-3 text-slate-600 text-sm">7.2 mins</td>
              <td className="px-4 py-3"><span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold border border-emerald-300">Resolved</span></td>
              <td className="px-4 py-3">
                <a href="/api/v1/reports/INC-8919/pdf?severity=LOW" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded bg-blue-700 text-white font-semibold text-xs hover:bg-blue-800 transition-colors">
                  📄 PDF Report
                </a>
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900 text-sm">Carriageway Debris & Obstruction</td>
              <td className="px-4 py-3 font-semibold text-slate-900 text-sm">{current.debris}</td>
              <td className="px-4 py-3 text-slate-600 text-sm">8.5 mins</td>
              <td className="px-4 py-3"><span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold border border-emerald-300">Resolved</span></td>
              <td className="px-4 py-3">
                <a href="/api/v1/reports/INC-8920/pdf?severity=MEDIUM" target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded bg-blue-700 text-white font-semibold text-xs hover:bg-blue-800 transition-colors">
                  📄 PDF Report
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportsPage;
