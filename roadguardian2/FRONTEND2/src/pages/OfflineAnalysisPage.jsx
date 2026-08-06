import React, { useState } from 'react';
import { HiPhoto, HiFilm } from 'react-icons/hi2';
import ImageAnalyzer from '../components/media/ImageAnalyzer';
import VideoAnalyzer from '../components/media/VideoAnalyzer';

const OfflineAnalysisPage = () => {
  const [activeTab, setActiveTab] = useState('image');

  return (
    <div className="space-y-5 max-w-6xl mx-auto text-[#4B3628] font-[IBM_Plex_Sans,'Segoe_UI',Arial,sans-serif]">
      {/* Page Title & Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D8C3AF] pb-3">
        <div>
          <h1 className="text-xl font-bold uppercase text-[#6B4E3D] flex items-center gap-2 tracking-tight">
            AI VISION PERCEPTION ANALYSIS & EVALUATION
            <span className="text-xs px-2.5 py-0.5 rounded bg-[#8A634C] text-white font-mono font-normal">
              YOLO TELEMETRY
            </span>
          </h1>
          <p className="text-xs text-[#7A5A43] mt-1">
            Execute vision perception, bounding box annotations, hazard categorization, and precise vehicle telemetry.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 p-1 rounded bg-[#EFE3D3] border border-[#D5C2B1]">
          <button
            onClick={() => setActiveTab('image')}
            className={`px-3.5 py-1.5 rounded text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'image'
                ? 'bg-[#6B4E3D] text-white shadow-xs'
                : 'text-[#6B4E3D] hover:text-[#4B3628] hover:bg-[#E8DAC8]'
            }`}
          >
            <HiPhoto className="w-4 h-4" /> Image Perception
          </button>
          <button
            onClick={() => setActiveTab('video')}
            className={`px-3.5 py-1.5 rounded text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'video'
                ? 'bg-[#6B4E3D] text-white shadow-xs'
                : 'text-[#6B4E3D] hover:text-[#4B3628] hover:bg-[#E8DAC8]'
            }`}
          >
            <HiFilm className="w-4 h-4" /> Video Perception
          </button>
        </div>
      </div>

      {activeTab === 'image' ? <ImageAnalyzer /> : <VideoAnalyzer />}
    </div>
  );
};

export default OfflineAnalysisPage;