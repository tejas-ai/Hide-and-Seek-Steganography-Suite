import React from 'react';
import { reportSections } from '../data/projectData';
import { BookOpen, FileText, Code, GitBranch, Terminal, Server, Database, Layers } from 'lucide-react';

const ProjectReport: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 space-y-12 pb-32">
      {/* Header */}
      <div className="text-center space-y-6 border-b border-cyber-700 pb-12">
        <div className="inline-block p-4 rounded-full bg-cyber-800 border border-cyber-accent mb-4">
           <Layers className="text-cyber-accent" size={48} />
        </div>
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-blue-500 font-mono">PROJECT REPORT</h1>
        <h2 className="text-3xl text-white font-light tracking-wide">HIDE AND SEEK: EXPLORING STEGANOGRAPHY</h2>
        <p className="text-cyber-muted font-mono">Diploma in Computer Science & Engineering • Cybersecurity Final Year</p>
      </div>

      {/* Table of Contents */}
      <div className="bg-cyber-800/50 p-6 rounded-lg border border-cyber-700">
        <h3 className="text-lg font-bold text-cyber-accent mb-4 font-mono">TABLE OF CONTENTS</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-400">
            {reportSections.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                    <span className="text-cyber-accent/50">{i + 1}.</span> {s.title}
                </div>
            ))}
        </div>
      </div>

      {/* Sections */}
      {reportSections.map((section, idx) => (
        <section key={idx} className="bg-cyber-800 rounded-xl p-8 border border-cyber-700 shadow-xl transition-all hover:border-cyber-accent/30 group">
          <div className="flex items-center gap-4 mb-6 border-b border-cyber-700 pb-4">
            <div className="p-3 bg-cyber-900 rounded-lg text-cyber-accent group-hover:scale-110 transition-transform">
               {section.title.includes("Code") ? <Code size={24} /> :
                section.title.includes("Diagram") ? <GitBranch size={24} /> :
                section.title.includes("Architecture") ? <Server size={24} /> :
                section.title.includes("Data") ? <Database size={24} /> :
                <FileText size={24} />}
            </div>
            <h3 className="text-2xl font-bold text-white uppercase tracking-widest font-mono">{section.title}</h3>
          </div>

          <div className="prose prose-invert max-w-none text-gray-300">
            {/* Content Rendering */}
            {Array.isArray(section.content) ? (
              <div className="space-y-3">
                {section.content.map((item, i) => {
                    const isHeader = item.startsWith("**");
                    return (
                        <div key={i} className={`leading-relaxed ${isHeader ? 'mt-4' : ''}`}>
                            {item.split("**").map((part, j) => 
                            j % 2 === 1 ? <strong key={j} className="text-cyber-accent block mb-1 text-lg">{part}</strong> : part
                            )}
                        </div>
                    );
                })}
              </div>
            ) : (
              <p className="leading-relaxed whitespace-pre-line text-lg font-light">{section.content}</p>
            )}

            {/* Code Block */}
            {section.code && (
              <div className="mt-8 relative">
                <div className="absolute top-0 right-0 bg-cyber-700 text-xs px-2 py-1 rounded-bl text-white font-mono">Python</div>
                <div className="bg-[#0d1117] p-6 rounded-lg overflow-x-auto border border-cyber-700 shadow-inner">
                  <pre className="font-mono text-sm leading-6">
                    <code className="language-python text-gray-300">
                      {section.code.split('\n').map((line, i) => (
                        <div key={i} className="table-row">
                            <span className="table-cell select-none text-gray-600 text-right pr-4 w-8">{i+1}</span>
                            <span className="table-cell">{line}</span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
              </div>
            )}

            {/* Diagram Visualization Placeholder */}
            {section.diagramType && (
              <div className="mt-8 p-8 bg-cyber-900 rounded-lg border border-dashed border-cyber-600 flex flex-col items-center justify-center text-cyber-muted min-h-[200px]">
                {section.diagramType === 'DFD1' && (
                  <div className="w-full space-y-4">
                     <div className="flex justify-between items-center text-xs font-mono text-cyber-accent">
                        <span>USER</span>
                        <span>SYSTEM</span>
                        <span>OUTPUT</span>
                     </div>
                     <div className="h-2 w-full bg-cyber-700 rounded-full overflow-hidden">
                        <div className="h-full bg-cyber-accent w-2/3 animate-pulse"></div>
                     </div>
                     <div className="text-center text-xs opacity-70">Data Flow Visualization</div>
                  </div>
                )}
                {section.diagramType === 'CLASS' && (
                  <div className="flex gap-4 justify-center flex-wrap">
                      <div className="w-32 h-24 border border-white flex items-center justify-center text-xs font-mono bg-cyber-800">Flask App</div>
                      <div className="w-32 h-24 border border-cyber-accent flex items-center justify-center text-xs font-mono bg-cyber-900 text-cyber-accent">Stego Module</div>
                      <div className="w-32 h-24 border border-white flex items-center justify-center text-xs font-mono bg-cyber-800">OpenCV</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      ))}
      
      <div className="text-center pt-12 border-t border-cyber-700 text-cyber-muted font-mono text-sm">
        *** END OF REPORT ***
      </div>
    </div>
  );
};

export default ProjectReport;