import React, { useState } from 'react';

const OperatorDecisionPanel = ({ onAuthorize }) => {
  const [selectedActions, setSelectedActions] = useState({
    dispatchAmbulance: true,
    notifyPolice: true,
    notifyPatrol: true,
    activateVMS: true,
    trafficDiversion: false
  });
  const [authorized, setAuthorized] = useState(false);

  const toggleAction = (key) => {
    setSelectedActions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleConfirmAuthorization = () => {
    setAuthorized(true);
    if (onAuthorize) onAuthorize(selectedActions);
    setTimeout(() => setAuthorized(false), 4000);
  };

  return (
    <div className="bg-white border border-slate-300 rounded p-3 space-y-3">
      <div className="flex justify-between items-center border-b border-slate-200 pb-1">
        <h3 className="font-semibold uppercase text-slate-800 text-xs">Module 4: Operator Emergency Decision Panel</h3>
        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 font-bold">Recommended Protocol (High Severity)</span>
      </div>

      <p className="text-[11px] text-slate-600">
        Review AI system recommendations below. Select or unselect items as necessary. <strong>Operator authorization is required prior to emergency dispatch.</strong>
      </p>

      <div className="space-y-2 font-mono text-xs">
        <label className="flex items-center gap-2 p-2 rounded bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100">
          <input
            type="checkbox"
            checked={selectedActions.dispatchAmbulance}
            onChange={() => toggleAction('dispatchAmbulance')}
            className="rounded text-red-600 focus:ring-red-500"
          />
          <span className="font-bold text-slate-900">✓ Dispatch 108 Emergency Trauma Ambulance</span>
          <span className="text-[10px] text-red-700 font-bold ml-auto">[CRITICAL RECOMMENDED]</span>
        </label>

        <label className="flex items-center gap-2 p-2 rounded bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100">
          <input
            type="checkbox"
            checked={selectedActions.notifyPolice}
            onChange={() => toggleAction('notifyPolice')}
            className="rounded text-blue-600 focus:ring-blue-500"
          />
          <span className="font-bold text-slate-900">✓ Notify Highway Police Control Room (Unit 4)</span>
          <span className="text-[10px] text-blue-700 font-bold ml-auto">[HIGH RECOMMENDED]</span>
        </label>

        <label className="flex items-center gap-2 p-2 rounded bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100">
          <input
            type="checkbox"
            checked={selectedActions.notifyPatrol}
            onChange={() => toggleAction('notifyPatrol')}
            className="rounded text-emerald-600 focus:ring-emerald-500"
          />
          <span className="font-bold text-slate-900">✓ Alert NHAI Highway Patrol Vehicle 9</span>
          <span className="text-[10px] text-emerald-700 font-bold ml-auto">[PATROL RECOMMENDED]</span>
        </label>

        <label className="flex items-center gap-2 p-2 rounded bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100">
          <input
            type="checkbox"
            checked={selectedActions.activateVMS}
            onChange={() => toggleAction('activateVMS')}
            className="rounded text-amber-600 focus:ring-amber-500"
          />
          <span>✓ Broadcast Speed Reduction Warning on VMS Display Board (KM 212)</span>
        </label>
      </div>

      <div className="flex justify-between items-center pt-2 border-t border-slate-200">
        <span className="text-[11px] text-slate-500 font-mono">Operator ID: <strong>OP-8492 (Desk 4)</strong></span>
        <button
          onClick={handleConfirmAuthorization}
          className={`px-4 py-2 rounded font-bold text-xs shadow-xs transition-colors ${
            authorized
              ? 'bg-emerald-700 text-white'
              : 'bg-red-700 hover:bg-red-800 text-white'
          }`}
        >
          {authorized ? '✓ EMERGENCY DISPATCH AUTHORIZED' : 'Authorize Emergency Dispatch'}
        </button>
      </div>
    </div>
  );
};

export default OperatorDecisionPanel;
