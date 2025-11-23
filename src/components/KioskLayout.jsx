import React from 'react';
import { motion } from 'framer-motion';

const KioskLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-hidden relative font-sans">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        <header className="flex flex-col items-center justify-center mb-8 text-center">
          <div className="h-32 mb-6 flex items-center justify-center">
            <img src="/logo.png" alt="MSCAmino Pharma" className="h-full w-auto object-contain" />
          </div>
          <div className="bg-white/80 backdrop-blur-md px-8 py-4 rounded-2xl shadow-sm border border-slate-100 inline-block">
            <h1 className="text-3xl font-bold text-secondary">
              {title || 'Exhibition Kiosk'}
            </h1>
            {subtitle && <p className="text-slate-500 mt-2 text-lg">{subtitle}</p>}
          </div>
        </header>

        <main className="flex-grow flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-7xl"
          >
            {children}
          </motion.div>
        </main>

        <footer className="text-center text-slate-400 text-sm mt-8">
          <p>© {new Date().getFullYear()} MSCAmino Pharma Pvt. Ltd. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default KioskLayout;
