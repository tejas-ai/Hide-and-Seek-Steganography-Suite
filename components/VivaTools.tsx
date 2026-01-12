import React from 'react';
import { vivaQuestions, demoScript } from '../data/projectData';
import { Presentation, Mic, HelpCircle } from 'lucide-react';

const VivaTools: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 pb-24">
       <div className="text-center space-y-4 border-b border-cyber-700 pb-8">
        <h1 className="text-3xl font-bold text-cyber-accent font-mono">EXAM & VIVA PREPARATION</h1>
        <p className="text-cyber-muted">Resources to ace the final presentation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Viva Questions */}
        <div className="bg-cyber-800 rounded-lg p-6 border border-cyber-700">
          <div className="flex items-center gap-3 mb-6 text-cyber-accent">
            <HelpCircle />
            <h2 className="text-xl font-bold">Viva Questions & Answers</h2>
          </div>
          <div className="space-y-6">
            {vivaQuestions.map((vq, idx) => (
              <div key={idx} className="bg-cyber-900 p-4 rounded border-l-2 border-cyber-accent">
                <p className="font-bold text-white text-sm mb-2">Q: {vq.q}</p>
                <p className="text-cyber-muted text-sm">A: {vq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Demo Script */}
        <div className="bg-cyber-800 rounded-lg p-6 border border-cyber-700">
          <div className="flex items-center gap-3 mb-6 text-cyber-accent">
            <Mic />
            <h2 className="text-xl font-bold">Examiner Demo Script</h2>
          </div>
          <div className="bg-cyber-900 p-4 rounded font-mono text-sm text-gray-300 leading-relaxed whitespace-pre-line border border-cyber-700">
            {demoScript}
          </div>
        </div>
      </div>

      {/* Slide Outline */}
      <div className="bg-cyber-800 rounded-lg p-6 border border-cyber-700">
        <div className="flex items-center gap-3 mb-6 text-cyber-accent">
          <Presentation />
          <h2 className="text-xl font-bold">10-Slide Presentation Outline</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
                "1. Title Slide (Name, ID, Guide)",
                "2. Introduction (What is Steganography?)",
                "3. Problem Statement (Why do we need it?)",
                "4. Objectives & Scope",
                "5. System Architecture (Diagram)",
                "6. LSB Algorithm Explanation",
                "7. Technologies Used (Python/React)",
                "8. Implementation Details (Screenshots)",
                "9. Testing & Results",
                "10. Conclusion & Future Scope"
            ].map((slide, i) => (
                <div key={i} className="p-3 bg-cyber-900 rounded text-sm text-white border border-cyber-700">
                    {slide}
                </div>
            ))}
        </div>
      </div>

      {/* ASCII Logo */}
      <div className="bg-cyber-900 p-8 rounded-lg border border-cyber-700 text-center">
         <pre className="font-mono text-xs md:text-sm text-cyber-accent leading-none overflow-x-auto">
{`
  _   _ ___ ____  _____    ___   _   _ ____    ____  _____ _____ _  __
 | | | |_ _|  _ \\| ____|  / _ \\ | \\ | |  _ \\  / ___|| ____| ____| |/ /
 | |_| || || | | |  _|   / /_\\ \\|  \\| | | | | \\___ \\|  _| |  _| | ' / 
 |  _  || || |_| | |___ / _____ \\ |\\  | |_| |  ___) | |___| |___| . \\ 
 |_| |_|___|____/|_____/_/     \\_\\_| \\_|____/  |____/|_____|_____|_|\\_\\
                                                                       
            -- SECURITY THROUGH OBSCURITY --
`}
         </pre>
      </div>

    </div>
  );
};

export default VivaTools;