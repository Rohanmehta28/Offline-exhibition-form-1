import React, { useState } from 'react';
import KioskLayout from './components/KioskLayout';
import Form from './components/Form';
import Dashboard from './components/Dashboard';
import QRCodeView from './components/QRCodeView';
import { Settings, QrCode, FileText, LayoutDashboard } from 'lucide-react';

function App() {
  const [view, setView] = useState('form'); // form, qr, dashboard
  const [showMenu, setShowMenu] = useState(false);

  const renderContent = () => {
    switch (view) {
      case 'dashboard':
        return <Dashboard />;
      default:
        return (
          <div className="w-full max-w-2xl mx-auto">
            <Form />
          </div>
        );
    }
  };

  const getTitle = () => {
    switch (view) {
      case 'dashboard':
        return 'Admin Dashboard';
      default:
        return 'Welcome to our Stall';
    }
  };

  const getSubtitle = () => {
    switch (view) {
      case 'dashboard':
        return 'Manage collected data';
      default:
        return 'Please enter your details';
    }
  };

  return (
    <>
      <KioskLayout title={getTitle()} subtitle={getSubtitle()}>
        {renderContent()}
      </KioskLayout>

      {/* Admin Controls */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="bg-white/80 text-slate-500 hover:text-slate-900 p-2 rounded-full backdrop-blur-sm transition-colors shadow-lg border border-slate-200"
        >
          <Settings size={20} />
        </button>

        {showMenu && (
          <div className="absolute bottom-12 right-0 bg-white rounded-xl shadow-xl overflow-hidden flex flex-col min-w-[150px] border border-slate-100">
            <button
              onClick={() => { setView('form'); setShowMenu(false); }}
              className={`px-4 py-3 text-left hover:bg-slate-50 flex items-center gap-2 ${view === 'form' ? 'text-primary' : 'text-slate-600'}`}
            >
              <FileText size={16} /> Kiosk Mode
            </button>
            <button
              onClick={() => { setView('dashboard'); setShowMenu(false); }}
              className={`px-4 py-3 text-left hover:bg-slate-50 flex items-center gap-2 ${view === 'dashboard' ? 'text-primary' : 'text-slate-600'}`}
            >
              <LayoutDashboard size={16} /> Dashboard
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
