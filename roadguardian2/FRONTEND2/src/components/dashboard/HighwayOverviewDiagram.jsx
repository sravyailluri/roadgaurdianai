import React from 'react';

const HighwayOverviewDiagram = () => {
  return (
    <div className="bg-white border border-slate-300 rounded p-3 space-y-2">
      <div className="flex justify-between items-center border-b border-slate-200 pb-1">
        <h3 className="font-semibold uppercase text-slate-800 text-xs">Module 2: Highway Overview Schematic (NH-44 Corridor)</h3>
        <span className="text-[10px] font-mono text-slate-500">Direction: Northbound → KM 210 to KM 219</span>
      </div>

      {/* Schematic Highway Diagram */}
      <div className="bg-slate-900 rounded p-4 text-white font-mono text-xs space-y-3">
        <div className="flex justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-1">
          <span>HIGHWAY: <strong>NH-44 CORRIDOR</strong></span>
          <span>SPEED LIMIT: <strong>80 KM/H</strong></span>
          <span>ACTIVE INCIDENT: <strong>KM 214 (CAM-02)</strong></span>
        </div>

        {/* Highway Lane Layout */}
        <div className="relative py-4 border-y-2 border-dashed border-amber-500/60 my-2 flex items-center justify-between px-6 bg-slate-950/80 rounded">
          {/* Northbound Lane Markers */}
          <div className="absolute top-1 left-4 text-[9px] text-slate-400 font-sans uppercase">Lane 1 (Shoulder) • Lane 2 (Express) • Lane 3 (Right)</div>
          
          {/* Camera Node 1 */}
          <div className="flex flex-col items-center space-y-1 z-10">
            <div className="px-2 py-1 bg-slate-800 border border-slate-600 rounded text-slate-200 text-[10px] font-bold text-center">
              CAM-01
              <span className="block text-[9px] text-slate-400 font-normal">KM 210.0</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[9px] text-emerald-400">ONLINE</span>
          </div>

          {/* Road Segment A */}
          <div className="flex-1 flex flex-col items-center justify-center px-4 relative">
            <div className="w-full h-0.5 bg-slate-700"></div>
            <span className="text-[9px] text-slate-400 bg-slate-900 px-2 my-1 rounded border border-slate-800">Segment 1 (4.0 KM) • In Transit</span>
          </div>

          {/* Camera Node 2 - ACTIVE INCIDENT */}
          <div className="flex flex-col items-center space-y-1 z-10">
            <div className="px-2 py-1 bg-red-950 border-2 border-red-500 rounded text-red-200 text-[10px] font-bold text-center shadow-sm">
              CAM-02 ★ ACTIVE
              <span className="block text-[9px] text-red-300 font-normal">KM 214.0 (INCIDENT)</span>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
            <span className="text-[9px] text-red-400 font-bold">HAZARD FLAG</span>
          </div>

          {/* Road Segment B */}
          <div className="flex-1 flex flex-col items-center justify-center px-4 relative">
            <div className="w-full h-0.5 bg-slate-700"></div>
            <span className="text-[9px] text-slate-400 bg-slate-900 px-2 my-1 rounded border border-slate-800">Segment 2 (5.0 KM) • Clear</span>
          </div>

          {/* Camera Node 3 */}
          <div className="flex flex-col items-center space-y-1 z-10">
            <div className="px-2 py-1 bg-slate-800 border border-slate-600 rounded text-slate-200 text-[10px] font-bold text-center">
              CAM-03
              <span className="block text-[9px] text-slate-400 font-normal">KM 219.0</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-[9px] text-emerald-400">ONLINE</span>
          </div>
        </div>

        <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1">
          <span>Operational Highway Schematic • Non-GIS Reference Diagram</span>
          <span className="text-slate-300 font-bold">Flow: South to North (KM 210 → KM 219)</span>
        </div>
      </div>
    </div>
  );
};

export default HighwayOverviewDiagram;
