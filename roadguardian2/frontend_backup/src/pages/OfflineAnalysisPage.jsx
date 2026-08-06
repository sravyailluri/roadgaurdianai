import React, { useState } from 'react';
import { HiPhoto, HiFilm } from 'react-icons/hi2';
import ImageAnalyzer from '../components/media/ImageAnalyzer';
import VideoAnalyzer from '../components/media/VideoAnalyzer';

const OfflineAnalysisPage = () => {
  const [activeTab, setActiveTab] = useState('image');

  return (
    <div className="space-y-5 max-w-6xl mx-auto text-slate-900">
      {/* Page Title & Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-300 pb-3">
        <div>
          <h1 className="text-xl font-bold font-sans text-slate-900 flex items-center gap-2">
            AI VISION PERCEPTION ANALYSIS & EVALUATION
            <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-300 font-mono font-normal">
              YOLO TELEMETRY
            </span>
          </h1>
          <p className="text-xs text-slate-600 font-sans mt-1">
            Execute vision perception, bounding box annotations, hazard categorization, and precise vehicle telemetry.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 p-1 rounded bg-slate-200 border border-slate-300">
          <button
            onClick={() => setActiveTab('image')}
            className={`px-3 py-1.5 rounded font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'image'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <HiPhoto className="w-4 h-4" /> Image Perception
          </button>
          <button
            onClick={() => setActiveTab('video')}
            className={`px-3 py-1.5 rounded font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'video'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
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
