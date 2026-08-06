import React from 'react';
import { 
  HiShieldCheck, 
  HiTruck, 
  HiBuildingOffice2, 
  HiWrenchScrewdriver, 
  HiUserGroup, 
  HiClock
} from 'react-icons/hi2';
import Badge from '../common/Badge';

const DispatchPanel = ({ workflow }) => {
  const defaultServices = [
    { service_id: 'DSP-POL-01', service_type: 'Police', unit_name: 'NH Highway Police Control Unit 4', status: 'Accepted', eta_minutes: 6, icon: HiShieldCheck, color: 'text-blue-700 border-blue-200 bg-blue-50' },
    { service_id: 'DSP-AMB-02', service_type: 'Ambulance', unit_name: '108 Emergency Trauma Care Unit 12', status: 'En Route', eta_minutes: 8, icon: HiTruck, color: 'text-red-700 border-red-200 bg-red-50' },
    { service_id: 'DSP-HSP-03', service_type: 'Hospital', unit_name: 'Civil District Hospital Trauma Center', status: 'Accepted', eta_minutes: null, icon: HiBuildingOffice2, color: 'text-emerald-700 border-emerald-200 bg-emerald-50' },
    { service_id: 'DSP-PAT-04', service_type: 'Highway Patrol', unit_name: 'NHAI Highway Patrol Vehicle 9', status: 'Arrived', eta_minutes: 0, icon: HiUserGroup, color: 'text-cyan-700 border-cyan-200 bg-cyan-50' },
    { service_id: 'DSP-TOW-05', service_type: 'Tow Truck', unit_name: 'Heavy Crane & Recovery Vehicle 3', status: 'Pending', eta_minutes: 15, icon: HiWrenchScrewdriver, color: 'text-amber-700 border-amber-200 bg-amber-50' },
  ];

  const services = workflow?.dispatches || defaultServices;

  const statusBadgeMap = {
    'Pending': 'warning',
    'Accepted': 'info',
    'En Route': 'active',
    'Arrived': 'confirmed',
    'Completed': 'confirmed'
  };

  return (
    <div className="bg-white p-4 rounded border border-slate-300 space-y-3 shadow-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
        <div className="flex items-center gap-2">
          <HiTruck className="w-5 h-5 text-blue-600" />
          <h2 className="text-sm font-bold font-sans text-slate-900 uppercase tracking-wide">
            EMERGENCY DISPATCH RESPONSE WORKFLOW
          </h2>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800 font-bold">
          OPERATIONAL DISPATCH
        </span>
      </div>

      <div className="space-y-2.5">
        {services.map((srv, idx) => {
          const Icon = srv.icon || HiTruck;
          return (
            <div 
              key={srv.service_id || idx} 
              className={`p-2.5 rounded border flex items-center justify-between transition-all ${srv.color || 'border-slate-200 bg-slate-50'}`}
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded bg-white border border-slate-200 text-slate-700 shadow-2xs">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-mono font-bold text-slate-900">{srv.service_type}</h4>
                    <span className="text-[10px] font-mono text-slate-500">({srv.service_id})</span>
                  </div>
                  <p className="text-[11px] font-sans text-slate-700 mt-0.5">{srv.unit_name}</p>
                </div>
              </div>

              <div className="text-right font-mono">
                <Badge variant={statusBadgeMap[srv.status] || 'info'}>
                  {srv.status}
                </Badge>
                <div className="text-[10px] font-mono text-slate-600 mt-1 flex items-center justify-end gap-1 font-medium">
                  <HiClock className="w-3 h-3 text-slate-400" />
                  {srv.eta_minutes !== null && srv.eta_minutes !== undefined ? (
                    srv.eta_minutes === 0 ? 'ON SCENE' : `ETA: ${srv.eta_minutes} m`
                  ) : (
                    'ALERTED'
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DispatchPanel;
