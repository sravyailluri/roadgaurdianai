import React, { useState } from 'react';

const HighwaySelectorHeader = ({ onHighwayChange, onRoleChange }) => {
  const [selectedHighway, setSelectedHighway] = useState('NH-44');
  const [selectedRole, setSelectedRole] = useState('NHAI Operator');

  const highways = [
    { code: 'NH-44', name: 'NH-44 (Srinagar → Kanyakumari)' },
    { code: 'NH-48', name: 'NH-48 (Delhi → Chennai)' },
    { code: 'NH-16', name: 'NH-16 (Kolkata → Chennai)' },
    { code: 'NH-66', name: 'NH-66 (Panvel → Kanyakumari)' },
  ];

  const roles = [
    'NHAI Operator',
    'Traffic Police',
    'District Administrator',
    'System Administrator'
  ];

  const handleHighwaySelect = (code) => {
    setSelectedHighway(code);
    if (onHighwayChange) onHighwayChange(code);
  };

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    if (onRoleChange) onRoleChange(role);
  };

  return (
    <div className="bg-slate-900 text-white px-4 py-2 flex flex-wrap items-center justify-between gap-3 text-xs font-mono border-b border-slate-800">
      {/* Highway Selector */}
      <div className="flex items-center gap-2">
        <span className="text-slate-400 font-bold uppercase text-[10px]">CORRIDOR:</span>
        <select
          value={selectedHighway}
          onChange={(e) => handleHighwaySelect(e.target.value)}
          className="bg-slate-800 text-slate-100 border border-slate-700 rounded px-2 py-1 focus:outline-none focus:border-blue-500 font-bold text-xs"
        >
          {highways.map(hw => (
            <option key={hw.code} value={hw.code}>{hw.name}</option>
          ))}
        </select>
        <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold">
          Edge Mesh Operational
        </span>
      </div>

      {/* RBAC Role Selector */}
      <div className="flex items-center gap-2">
        <span className="text-slate-400 font-bold uppercase text-[10px]">RBAC ROLE:</span>
        <select
          value={selectedRole}
          onChange={(e) => handleRoleSelect(e.target.value)}
          className="bg-slate-800 text-amber-300 border border-slate-700 rounded px-2 py-1 focus:outline-none focus:border-amber-500 font-bold text-xs"
        >
          {roles.map(r => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <span className="text-[10px] text-slate-400 font-sans">
          Operator ID: <strong>OP-8492</strong>
        </span>
      </div>
    </div>
  );
};

export default HighwaySelectorHeader;
