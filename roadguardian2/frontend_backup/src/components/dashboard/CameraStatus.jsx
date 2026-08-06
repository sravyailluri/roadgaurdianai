import React from 'react';
import { HiVideoCamera, HiSignal, HiExclamationCircle } from 'react-icons/hi2';
import Badge from '../common/Badge';

const CameraStatus = ({ cameras = [] }) => {
  const defaultCameras = [
    { id: 1, camera_name: 'CAM-01 [I-95 North]', location: 'Exit 14 Interchange', status: 'ACTIVE', fps: 60, latency: '14ms' },
    { id: 2, camera_name: 'CAM-02 [I-95 South]', location: 'Toll Plaza Bridge', status: 'ACTIVE', fps: 60, latency: '18ms' },
    { id: 3, camera_name: 'CAM-03 [US-1 East]', location: 'Carriageway North', status: 'ACTIVE', fps: 30, latency: '22ms' },
    { id: 4, camera_name: 'CAM-04 [I-495 Beltway]', location: 'Overpass 9', status: 'OFFLINE', fps: 0, latency: 'N/A' },
  ];

  const camList = cameras.length > 0 ? cameras : defaultCameras;

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <HiVideoCamera className="w-5 h-5 text-emerald-400" />
          <h2 className="text-sm font-bold font-mono tracking-wider text-white">CAMERA NETWORK MATRIX</h2>
        </div>
        <span className="text-[11px] font-mono text-slate-400">RTSP INFRASTRUCTURE</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto max-h-[160px] pr-1">
        {camList.map((cam) => (
          <div 
            key={cam.id} 
            className="p-3 rounded-xl glass-card border border-slate-800 flex items-center justify-between hover:border-cyan-500/30 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <div className={`p-2 rounded-lg ${cam.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'}`}>
                <HiVideoCamera className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-200">{cam.camera_name}</h4>
                <p className="text-[10px] font-mono text-slate-400 truncate max-w-[120px]">{cam.location}</p>
              </div>
            </div>

            <div className="text-right font-mono">
              <Badge variant={cam.status === 'ACTIVE' ? 'active' : 'offline'}>
                {cam.status}
              </Badge>
              <div className="text-[9px] text-slate-400 mt-1">
                {cam.status === 'ACTIVE' ? '60 FPS // 18ms' : 'SIGNAL LOST'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CameraStatus;
