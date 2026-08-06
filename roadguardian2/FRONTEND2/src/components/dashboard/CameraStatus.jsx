import React from 'react';
import { HiVideoCamera } from 'react-icons/hi2';
import Badge from '../common/Badge';

const CameraStatus = ({ cameras = [] }) => {
  const defaultCameras = [
    { id: 1, camera_name: 'CAM-01 [NH-44 Sector 1]', location: 'NH-44 KM 210', status: 'ACTIVE', fps: 60, latency: '14ms' },
    { id: 2, camera_name: 'CAM-02 [NH-44 Sector 2]', location: 'NH-44 KM 214', status: 'ACTIVE', fps: 60, latency: '18ms' },
    { id: 3, camera_name: 'CAM-03 [NH-48 Sector 1]', location: 'NH-48 KM 45', status: 'ACTIVE', fps: 30, latency: '22ms' },
    { id: 4, camera_name: 'CAM-04 [NH-16 Sector 4]', location: 'NH-16 KM 180', status: 'OFFLINE', fps: 0, latency: 'N/A' },
  ];

  const camList = cameras.length > 0 ? cameras : defaultCameras;

  return (
    <div className="bg-[#FCF8F2] p-5 rounded-xl border border-[#E3D4C4] flex flex-col justify-between shadow-sm font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif] text-[#4B3628]">
      <div className="flex items-center justify-between mb-4 border-b border-[#D5C2B1] pb-3">
        <div className="flex items-center gap-2">
          <HiVideoCamera className="w-5 h-5 text-[#6B4E3D]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#6B4E3D]">CAMERA NETWORK MATRIX</h2>
        </div>
        <span className="text-[11px] font-mono text-[#7A5A43]">RTSP INFRASTRUCTURE</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto max-h-[160px] pr-1">
        {camList.map((cam) => (
          <div 
            key={cam.id} 
            className="p-3 rounded-lg bg-white border border-[#D5C2B1] flex items-center justify-between hover:border-[#6B4E3D] transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <div className={`p-2 rounded-lg ${cam.status === 'ACTIVE' ? 'bg-[#E6F4EA] text-[#166534]' : 'bg-[#EFE3D3] text-[#7A5A43]'}`}>
                <HiVideoCamera className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-[#6B4E3D]">{cam.camera_name}</h4>
                <p className="text-[10px] font-sans text-[#7A5A43] truncate max-w-[120px]">{cam.location}</p>
              </div>
            </div>

            <div className="text-right font-mono">
              <Badge variant={cam.status === 'ACTIVE' ? 'active' : 'offline'}>
                {cam.status}
              </Badge>
              <div className="text-[9px] text-[#7A5A43] mt-1">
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
