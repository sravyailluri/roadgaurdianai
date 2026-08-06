import React from 'react';

const FooterStatus = () => {
  return (
    <footer className="h-10 bg-[#EBDCCB] border-t border-[#D1BEAB] px-6 flex items-center justify-between text-xs text-[#553F31] font-semibold shrink-0">
      <div className="flex items-center gap-6">
        <div>
          <span className="text-[#7A5A43] font-normal">Cameras Online:</span> <strong className="text-[#3F2C22] ml-1">4/4</strong>
        </div>
        <div>
          <span className="text-[#7A5A43] font-normal">Active Incidents:</span> <strong className="text-[#9A4E3A] ml-1">1</strong>
        </div>
        <div>
          <span className="text-[#7A5A43] font-normal">System Health:</span> <strong className="text-[#2E7D5B] ml-1">OK</strong>
        </div>
      </div>
      <div>
        <span className="text-[#7A5A43] font-normal">Last Sync:</span> <strong className="text-[#3F2C22] ml-1">Live (1s)</strong>
      </div>
    </footer>
  );
};

export default FooterStatus;
