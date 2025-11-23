import React from 'react';
import QRCode from 'react-qr-code';

const QRCodeView = () => {
  // In a real scenario, this would be the deployed URL.
  // For now, we use window.location.href which works if the device is on the same network
  // or if the app is deployed.
  const url = window.location.href;

  return (
    <div className="bg-white/80 backdrop-blur-xl p-12 rounded-3xl text-center border border-slate-200 shadow-xl flex flex-col items-center h-full justify-center">
      <h2 className="text-3xl font-bold text-secondary mb-2">Scan to Fill Later</h2>
      <p className="text-slate-500 mb-8">Use your phone camera to open this form.</p>
      
      <div className="bg-white p-4 rounded-xl shadow-lg mb-8 border border-slate-100">
        <QRCode value={url} size={256} />
      </div>

      <p className="text-sm text-slate-400 max-w-xs">
        Ensure your device is connected to the internet or the same network if running locally.
      </p>
    </div>
  );
};

export default QRCodeView;
