import React, { useState } from 'react';
import { HiCloudArrowUp, HiDocumentCheck, HiXMark, HiFilm, HiPhoto, HiPlay } from 'react-icons/hi2';
import dashboardService from '../../services/dashboardService';

const MediaUploader = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setError(null);
      setUploadResult(null);

      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setError(null);

    try {
      const result = await dashboardService.uploadMedia(selectedFile);
      setUploadResult(result);
    } catch (err) {
      setError(err.response?.data?.detail || 'Upload failed. Ensure backend service is reachable.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setUploadResult(null);
    setError(null);
  };

  return (
    <div className="bg-white p-5 rounded border border-slate-300 space-y-5 shadow-xs font-sans text-xs">
      <div className="border-b border-slate-200 pb-3">
        <h2 className="text-sm font-bold text-slate-900 uppercase">
          OFFLINE MEDIA INGESTION & PERCEPTION EVALUATION
        </h2>
        <p className="text-xs text-slate-600 font-sans mt-0.5">
          Upload pre-recorded CCTV footage (MP4, AVI) or static highway snapshots (PNG, JPG) to run YOLO object detection and ByteTrack tracking pipelines offline.
        </p>
      </div>

      {/* File Ingestion Dropzone */}
      {!selectedFile ? (
        <label className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded p-8 flex flex-col items-center justify-center cursor-pointer transition-colors bg-slate-50 hover:bg-blue-50/50">
          <input 
            type="file" 
            accept="image/*,video/*" 
            onChange={handleFileChange} 
            className="hidden" 
          />
          <div className="w-12 h-12 rounded bg-blue-100 border border-blue-300 flex items-center justify-center text-blue-700 mb-3">
            <HiCloudArrowUp className="w-6 h-6" />
          </div>
          <h4 className="text-xs font-bold text-slate-900 font-sans">
            SELECT OR DROP CCTV MEDIA FILE HERE
          </h4>
          <p className="text-xs text-slate-500 font-sans mt-1">
            Supports MP4, AVI, MOV, JPG, PNG
          </p>
          <span className="mt-4 px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold text-xs shadow-xs transition-colors">
            Browse Files
          </span>
        </label>
      ) : (
        <div className="space-y-4">
          {/* File Information */}
          <div className="p-3.5 rounded bg-slate-100 border border-slate-300 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-white border border-slate-300 flex items-center justify-center text-blue-700 font-bold shrink-0">
                {selectedFile.type.startsWith('video') ? <HiFilm className="w-5 h-5" /> : <HiPhoto className="w-5 h-5" />}
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 font-sans">{selectedFile.name}</h4>
                <p className="text-xs text-slate-500 font-mono">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • {selectedFile.type || 'Media File'}
                </p>
              </div>
            </div>

            <button 
              onClick={handleClear}
              className="p-1.5 rounded bg-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-300 transition-colors"
            >
              <HiXMark className="w-5 h-5" />
            </button>
          </div>

          {/* Media Preview Player / Image Viewer */}
          <div className="rounded bg-black border border-slate-800 overflow-hidden flex items-center justify-center min-h-[260px] max-h-[400px]">
            {selectedFile.type.startsWith('video') ? (
              <video src={previewUrl} controls className="max-h-[380px] w-full object-contain" />
            ) : (
              <img src={previewUrl} alt="Preview" className="max-h-[380px] w-full object-contain" />
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              onClick={handleClear}
              className="px-4 py-2 rounded border border-slate-300 text-slate-700 hover:bg-slate-100 font-sans font-bold text-xs transition-colors"
            >
              Reset
            </button>
            <button
              onClick={handleUpload}
              disabled={isUploading}
              className="px-5 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold text-xs flex items-center gap-2 shadow-xs disabled:opacity-50 transition-colors"
            >
              {isUploading ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  Analyzing Media...
                </>
              ) : (
                <>
                  <HiPlay className="w-4 h-4" />
                  Run Perception Pipeline
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Error Message Display */}
      {error && (
        <div className="p-3.5 rounded bg-red-50 border border-red-300 text-red-800 font-sans text-xs flex items-center gap-2">
          <HiXMark className="w-4 h-4 text-red-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Success Result Receipt */}
      {uploadResult && (
        <div className="p-4 rounded bg-emerald-50 border border-emerald-300 font-sans text-xs space-y-1 text-emerald-900">
          <div className="flex items-center gap-2 font-bold text-sm text-emerald-800">
            <HiDocumentCheck className="w-5 h-5 text-emerald-600" />
            <span>{uploadResult.message || 'Media uploaded and analyzed successfully'}</span>
          </div>
          <div className="pl-7 text-slate-700 font-mono text-[11px] space-y-0.5">
            <p>File: {uploadResult.filename}</p>
            <p>Path: {uploadResult.file_path}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaUploader;
