
import React, { useState } from 'react';
import { HiPhoto, HiFilm } from 'react-icons/hi2';

const OfflineAnalysisPage = () => {
  const [activeTab, setActiveTab] = useState('image');

  return (
    <div className="space-y-5 max-w-6xl mx-auto text-slate-900">
      {/* Page Title & Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-300 pb-3">
        <div>
          <h1 className="text-xl font-bold font-sans text-slate-900 flex items-center gap-2">
            OFFLINE MEDIA PERCEPTION EVALUATION
            {/* Changed from blue to brown */}
            <span className="text-xs px-2 py-0.5 rounded bg-[#f3ece7] text-[#6b4c3a] border border-[#d4c3b3] font-mono font-normal">
              VMS TOOL
            </span>
          </h1>
          <p className="text-xs text-slate-600 font-sans mt-1">
            Test vision perception, bounding box annotations, and vehicle/person statistics on offline CCTV footage.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 p-1 rounded bg-slate-200 border border-slate-900">
          <button
            onClick={() => setActiveTab('image')}
            className={`px-3 py-1.5 rounded font-mono text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'image'
                ? 'bg-slate-800 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <HiPhoto className="w-4 h-4" /> Image Analysis
          </button>
          <button
            onClick={() => setActiveTab('video')}
            className={`px-3 py-1.5 rounded font-mono text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'video'
                ? 'bg-slate-800 text-white shadow-xs'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <HiFilm className="w-4 h-4" /> Video Analysis
          </button>
        </div>
      </div>

      {/* Integrated Analysis UI - Separated Video and Image Analysis */}
      <div className="p-12 border-2 border-dashed border-slate-300 rounded-lg bg-white text-center flex flex-col items-center justify-center space-y-4">
        {activeTab === 'image' ? (
          // --- IMAGE ANALYSIS UI ---
          <>
            <div className="p-4 bg-[#f3ece7] rounded-md">
              <HiPhoto className="w-10 h-10 text-[#6b4c3a]" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-sm tracking-widest text-slate-900 uppercase">
                Select Highway CCTV Image For Evaluation
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                Supports JPG, JPEG, PNG
              </p>
            </div>
            {/* Brown Browse Button */}
            <button className="px-6 py-2 mt-2 font-bold text-white transition-colors rounded bg-[#7A5C43] hover:bg-[#5C4532]">
              Browse Files
            </button>
          </>
        ) : (
          // --- VIDEO ANALYSIS UI ---
          <>
            <div className="p-4 bg-[#f3ece7] rounded-md">
              <HiFilm className="w-10 h-10 text-[#6b4c3a]" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-sm tracking-widest text-slate-900 uppercase">
                Select Highway CCTV Video For Evaluation
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                Supports MP4, AVI, MKV, MOV
              </p>
            </div>
            {/* Brown Browse Button */}
            <button className="px-6 py-2 mt-2 font-bold text-white transition-colors rounded bg-[#7A5C43] hover:bg-[#5C4532]">
              Browse Files
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default OfflineAnalysisPage;