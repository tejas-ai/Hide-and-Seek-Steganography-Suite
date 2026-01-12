import React, { useState } from 'react';
import { AppView } from './types';
import SteganographyTool from './components/SteganographyTool';
import ProjectReport from './components/ProjectReport';
import VivaTools from './components/VivaTools';
import { Shield, FileText, Layout, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.TOOL);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-cyber-900 border-b border-cyber-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Shield className="text-cyber-accent" size={32} />
              <div className="flex flex-col">
                <span className="text-white font-bold tracking-wider font-mono">HIDE & SEEK</span>
                <span className="text-[10px] text-cyber-muted uppercase tracking-[0.2em]">Steganography Suite</span>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <button
                  onClick={() => setView(AppView.TOOL)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${view === AppView.TOOL ? 'bg-cyber-800 text-cyber-accent' : 'text-gray-300 hover:text-white hover:bg-cyber-800'}`}
                >
                  <Layout size={16} /> Live Tool
                </button>
                <button
                  onClick={() => setView(AppView.REPORT)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${view === AppView.REPORT ? 'bg-cyber-800 text-cyber-accent' : 'text-gray-300 hover:text-white hover:bg-cyber-800'}`}
                >
                  <FileText size={16} /> Project Report
                </button>
                <button
                  onClick={() => setView(AppView.VIVA)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${view === AppView.VIVA ? 'bg-cyber-800 text-cyber-accent' : 'text-gray-300 hover:text-white hover:bg-cyber-800'}`}
                >
                  <GraduationCap size={16} /> Viva Prep
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Mobile menu simple fallback */}
        <div className="md:hidden flex justify-around p-2 bg-cyber-800">
           <button onClick={() => setView(AppView.TOOL)} className={`p-2 ${view === AppView.TOOL ? 'text-cyber-accent' : 'text-gray-400'}`}><Layout /></button>
           <button onClick={() => setView(AppView.REPORT)} className={`p-2 ${view === AppView.REPORT ? 'text-cyber-accent' : 'text-gray-400'}`}><FileText /></button>
           <button onClick={() => setView(AppView.VIVA)} className={`p-2 ${view === AppView.VIVA ? 'text-cyber-accent' : 'text-gray-400'}`}><GraduationCap /></button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 bg-cyber-900 text-white relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
            <div className="absolute top-10 left-10 text-9xl font-mono text-cyber-accent animate-pulse">01</div>
            <div className="absolute bottom-20 right-20 text-9xl font-mono text-cyber-accent animate-pulse delay-700">10</div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-accent blur-[150px] rounded-full opacity-20"></div>
        </div>

        <div className="relative z-10">
            {view === AppView.TOOL && <SteganographyTool />}
            {view === AppView.REPORT && <ProjectReport />}
            {view === AppView.VIVA && <VivaTools />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-cyber-900 border-t border-cyber-800 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-cyber-muted text-sm font-mono">
                © {new Date().getFullYear()} Hide & Seek Project. Built for Educational Purposes.
            </p>
        </div>
      </footer>
    </div>
  );
};

export default App;