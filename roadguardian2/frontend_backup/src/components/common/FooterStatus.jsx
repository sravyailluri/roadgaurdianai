import React from 'react';

const FooterStatus = () => {
  return (
    <footer className="h-10 bg-slate-200 border-t border-slate-300 px-6 flex items-center justify-between text-xs text-slate-800 font-semibold shrink-0">
      <div className="flex items-center gap-6">
        <div>
          <span className="text-slate-600 font-normal">Cameras Online:</span> <strong className="text-slate-900 ml-1">4/4</strong>
        </div>
        <div>
          <span className="text-slate-600 font-normal">Active Incidents:</span> <strong className="text-red-700 ml-1">1</strong>
        </div>
        <div>
          <span className="text-slate-600 font-normal">System Health:</span> <strong className="text-emerald-700 ml-1">OK</strong>
        </div>
      </div>
      <div>
        <span className="text-slate-600 font-normal">Last Sync:</span> <strong className="text-slate-900 ml-1">Live (1s)</strong>
      </div>
    </footer>
  );
};

export default FooterStatus;
