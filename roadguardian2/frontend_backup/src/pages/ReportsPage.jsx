import React, { useState } from 'react';

const ReportsPage = () => {
  const [timeframe, setTimeframe] = useState('daily');

  const reportData = {
    daily: {
      period: 'Today (05 Aug 2026)',
      totalIncidents: 4,
      collisions: 1,
      stalledVehicles: 2,
      debris: 1,
      avgResponseTime: '6.4 mins',
      resolvedRate: '100%'
    },
    weekly: {
      period: 'This Week (30 Jul - 05 Aug 2026)',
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
    // Open the backend summary PDF/Print endpoint for the selected timeframe
    const reportUrl = `/api/v1/reports/summary/pdf?timeframe=${timeframe}`;
    window.open(reportUrl, '_blank', 'width=1000,height=800');
  };

  const handleExportCSV = () => {
    // Generate real downloadable CSV content
    const csvRows = [
      ['National Highways Authority of India (NHAI) - Incident Telemetry Report'],
      [`Timeframe Period: ${current.period}`],
      [`Generated Timestamp: ${new Date().toISOString()}`],
      [],
      ['Metric', 'Value'],
      ['Total Incidents', current.totalIncidents],
      ['Average Response Time', current.avgResponseTime],
      ['Vehicle Collisions', current.collisions],
      ['Stalled Vehicles / Shoulder Hazards', current.stalledVehicles],
      ['Carriageway Debris', current.debris],
      ['Resolution Rate', current.resolvedRate],
      [],
      ['Category Summary Breakdown'],
      ['Category', 'Count', 'Avg Dispatch ETA', 'Status'],
      ['Vehicle Collision', current.collisions, '6.0 mins', 'Resolved'],
      ['Stalled Vehicle / Shoulder Hazard', current.stalledVehicles, '7.2 mins', 'Resolved'],
      ['Carriageway Debris', current.debris, '8.5 mins', 'Resolved']
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map(e => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `NHAI_${timeframe.toUpperCase()}_Incident_Summary_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-5 max-w-5xl mx-auto text-slate-900">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-300 pb-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Highway Incident Reports
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Generate and export official NHAI incident summaries and response telemetry.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 rounded bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            📊 Export CSV Data
          </button>

          <button
            onClick={handleDownloadPDF}
            className="px-4 py-2 rounded bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            📄 Download PDF Report
          </button>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="flex items-center gap-2 p-1.5 bg-white border border-slate-300 rounded text-xs shadow-xs">
        <span className="text-slate-600 font-semibold px-2">Timeframe:</span>
        <button
          onClick={() => setTimeframe('daily')}
          className={`px-4 py-1.5 rounded font-semibold transition-all cursor-pointer ${
            timeframe === 'daily'
              ? 'bg-blue-700 text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          Daily Incidents
        </button>
        <button
          onClick={() => setTimeframe('weekly')}
          className={`px-4 py-1.5 rounded font-semibold transition-all cursor-pointer ${
            timeframe === 'weekly'
              ? 'bg-blue-700 text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          Weekly Incidents
        </button>
        <button
          onClick={() => setTimeframe('monthly')}
          className={`px-4 py-1.5 rounded font-semibold transition-all cursor-pointer ${
            timeframe === 'monthly'
              ? 'bg-blue-700 text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          Monthly Incidents
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="p-4 rounded bg-white border border-slate-300 space-y-1 shadow-xs">
          <span className="text-slate-500 uppercase font-semibold text-[11px]">Total Incidents</span>
          <p className="text-2xl font-bold text-slate-900">{current.totalIncidents}</p>
          <span className="text-slate-500">{current.period}</span>
        </div>

        <div className="p-4 rounded bg-white border border-slate-300 space-y-1 shadow-xs">
          <span className="text-slate-500 uppercase font-semibold text-[11px]">Avg Response Time</span>
          <p className="text-2xl font-bold text-blue-700">{current.avgResponseTime}</p>
          <span className="text-slate-500">Dispatch to Scene</span>
        </div>

        <div className="p-4 rounded bg-white border border-slate-300 space-y-1 shadow-xs">
          <span className="text-slate-500 uppercase font-semibold text-[11px]">Vehicle Collisions</span>
          <p className="text-2xl font-bold text-red-700">{current.collisions}</p>
          <span className="text-slate-500">Verified Collisions</span>
        </div>

        <div className="p-4 rounded bg-white border border-slate-300 space-y-1 shadow-xs">
          <span className="text-slate-500 uppercase font-semibold text-[11px]">Resolution Rate</span>
          <p className="text-2xl font-bold text-emerald-700">{current.resolvedRate}</p>
          <span className="text-slate-500">Closed & Cleared</span>
        </div>
      </div>

      {/* Summary Table */}
      <div className="bg-white border border-slate-300 rounded p-4 space-y-3 text-xs shadow-xs">
        <h3 className="font-semibold text-slate-900 uppercase tracking-wider text-xs border-b border-slate-200 pb-2">
          Incident Category Summary ({current.period})
        </h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-300 text-slate-700 font-semibold uppercase text-xs">
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Count</th>
              <th className="px-4 py-3">Avg Dispatch ETA</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-800">
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900">Vehicle Collision</td>
              <td className="px-4 py-3 font-bold text-red-700">{current.collisions}</td>
              <td className="px-4 py-3 text-slate-600">6.0 mins</td>
              <td className="px-4 py-3"><span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">Resolved</span></td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900">Stalled Vehicle / Shoulder Hazard</td>
              <td className="px-4 py-3 font-bold text-amber-700">{current.stalledVehicles}</td>
              <td className="px-4 py-3 text-slate-600">7.2 mins</td>
              <td className="px-4 py-3"><span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">Resolved</span></td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900">Carriageway Debris</td>
              <td className="px-4 py-3 font-bold text-blue-700">{current.debris}</td>
              <td className="px-4 py-3 text-slate-600">8.5 mins</td>
              <td className="px-4 py-3"><span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">Resolved</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportsPage;
