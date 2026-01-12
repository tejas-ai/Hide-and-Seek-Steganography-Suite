import React, { useState, useRef } from 'react';
import { encodeMessage, decodeMessage } from '../utils/steganography';
import { Upload, Lock, Unlock, Download, RefreshCw, AlertCircle, Eye, EyeOff, ShieldCheck } from 'lucide-react';

const SteganographyTool: React.FC = () => {
  const [mode, setMode] = useState<'ENCODE' | 'DECODE'>('ENCODE');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [decodedMessage, setDecodedMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResultUrl(null);
      setDecodedMessage(null);
      setError(null);
    }
  };

  const handleEncode = async () => {
    if (!selectedFile || !message) return;
    setLoading(true);
    setError(null);
    try {
      const result = await encodeMessage(selectedFile, message);
      setResultUrl(result);
    } catch (err: any) {
      setError(err.message || "Encoding failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDecode = async () => {
    if (!selectedFile) return;
    setLoading(true);
    setError(null);
    try {
      const result = await decodeMessage(selectedFile);
      setDecodedMessage(result);
    } catch (err: any) {
      setError(err.message || "Decoding failed");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setMessage('');
    setResultUrl(null);
    setDecodedMessage(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="max-w-4xl mx-auto mt-12 p-1">
      <div className="text-center mb-10 space-y-2">
         <h1 className="text-4xl font-black text-white tracking-tight font-sans">
            CIPHER<span className="text-cyber-accent">LENS</span>
         </h1>
         <p className="text-cyber-muted font-mono text-sm tracking-widest uppercase">Secrets hidden in plain sight</p>
      </div>

      <div className="bg-cyber-800/80 backdrop-blur-sm rounded-2xl border border-cyber-700 shadow-2xl overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-cyber-700">
          <button
            onClick={() => { setMode('ENCODE'); reset(); }}
            className={`flex-1 py-6 text-sm font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-3 ${mode === 'ENCODE' ? 'bg-cyber-900/50 text-cyber-accent border-b-2 border-cyber-accent' : 'text-gray-500 hover:text-gray-300 hover:bg-cyber-800'}`}
          >
            <EyeOff size={20} /> Cloak (Encode)
          </button>
          <button
            onClick={() => { setMode('DECODE'); reset(); }}
            className={`flex-1 py-6 text-sm font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-3 ${mode === 'DECODE' ? 'bg-cyber-900/50 text-cyber-accent border-b-2 border-cyber-accent' : 'text-gray-500 hover:text-gray-300 hover:bg-cyber-800'}`}
          >
            <Eye size={20} /> Reveal (Decode)
          </button>
        </div>

        <div className="p-8 md:p-12 space-y-8">
            {/* Step 1: Upload */}
            <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-cyber-muted uppercase tracking-widest">
                    <span>Step 1: Carrier Selection</span>
                    {selectedFile && <span className="text-green-400">Ready</span>}
                </div>
                
                <div 
                    className={`border-2 border-dashed rounded-xl p-10 text-center transition-all cursor-pointer group relative overflow-hidden ${selectedFile ? 'border-cyber-accent bg-cyber-900/80' : 'border-cyber-700 hover:border-cyber-500 hover:bg-cyber-800'}`}
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/png, image/jpeg"
                        className="hidden"
                    />
                    
                    {previewUrl ? (
                        <div className="relative z-10">
                            <img src={previewUrl} alt="Preview" className="h-48 mx-auto rounded-lg shadow-2xl object-contain" />
                            <div className="mt-4 inline-flex items-center gap-2 text-sm text-cyber-accent font-bold bg-cyber-900/90 px-3 py-1 rounded-full">
                                <ShieldCheck size={14} /> {selectedFile?.name}
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4 group-hover:scale-105 transition-transform duration-300">
                            <div className="w-16 h-16 bg-cyber-700/50 rounded-full flex items-center justify-center mx-auto text-cyber-muted group-hover:text-white group-hover:bg-cyber-600">
                                <Upload size={32} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg">Drop Image Here</h3>
                                <p className="text-cyber-muted text-sm mt-1">PNG is recommended for lossless security</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Step 2: Action */}
            {selectedFile && (
                <div className="space-y-4 animate-fade-in-up">
                    <div className="flex items-center justify-between text-xs font-mono text-cyber-muted uppercase tracking-widest">
                        <span>Step 2: {mode === 'ENCODE' ? 'Inject Payload' : 'Extraction'}</span>
                    </div>

                    {mode === 'ENCODE' && (
                        <div className="space-y-6">
                            <div className="relative">
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Enter your secret message here..."
                                    className="w-full bg-cyber-900 border border-cyber-700 rounded-lg p-6 text-white focus:border-cyber-accent focus:ring-1 focus:ring-cyber-accent outline-none font-mono min-h-[150px] resize-none transition-all"
                                />
                                <div className="absolute bottom-4 right-4 text-xs font-mono text-cyber-muted">
                                    {message.length} chars
                                </div>
                            </div>
                            
                            <button
                                onClick={handleEncode}
                                disabled={!message || loading}
                                className="w-full group relative overflow-hidden bg-cyber-accent hover:bg-emerald-400 text-cyber-900 font-bold py-5 rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all uppercase tracking-widest"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-3">
                                    {loading ? <RefreshCw className="animate-spin" /> : <Lock />} 
                                    Encrypt & Embed Data
                                </span>
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                            </button>
                        </div>
                    )}

                    {mode === 'DECODE' && (
                        <button
                            onClick={handleDecode}
                            disabled={loading}
                            className="w-full group relative overflow-hidden bg-cyber-accent hover:bg-emerald-400 text-cyber-900 font-bold py-5 rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all uppercase tracking-widest"
                        >
                             <span className="relative z-10 flex items-center justify-center gap-3">
                                {loading ? <RefreshCw className="animate-spin" /> : <Unlock />}
                                Analyze & Extract
                            </span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </button>
                    )}
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-lg flex items-center gap-3 animate-pulse">
                    <AlertCircle size={20} />
                    {error}
                </div>
            )}

            {/* Success Results */}
            {(resultUrl || decodedMessage) && (
                <div className="border-t border-cyber-700 pt-8 animate-slide-up">
                     <div className="flex items-center justify-between text-xs font-mono text-cyber-accent uppercase tracking-widest mb-6">
                        <span>Step 3: Operation Successful</span>
                    </div>

                    {resultUrl && (
                        <div className="bg-cyber-900 p-8 rounded-xl border border-cyber-accent/30 text-center space-y-6">
                            <div className="inline-block relative">
                                <img src={resultUrl} alt="Stego Result" className="max-h-64 rounded-lg shadow-2xl border border-cyber-700" />
                                <div className="absolute top-2 right-2 bg-green-500 text-black text-xs font-bold px-2 py-1 rounded">ENCODED</div>
                            </div>
                            <div>
                                <a
                                    href={resultUrl}
                                    download="secure_stego_image.png"
                                    className="inline-flex items-center gap-2 bg-cyber-700 hover:bg-cyber-600 text-white px-8 py-3 rounded-lg font-bold transition-all hover:scale-105"
                                >
                                    <Download size={18} /> Download Protected Image
                                </a>
                            </div>
                        </div>
                    )}

                    {decodedMessage !== null && (
                        <div className="bg-cyber-900 rounded-xl border border-cyber-accent/30 overflow-hidden">
                            <div className="bg-black/50 p-3 border-b border-cyber-700 flex items-center gap-2">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <span className="text-xs font-mono text-gray-500 ml-2">decrypted_payload.txt</span>
                            </div>
                            <div className="p-6 font-mono text-green-400 whitespace-pre-wrap break-words text-lg leading-relaxed">
                                > {decodedMessage}
                                <span className="animate-pulse inline-block w-2 h-5 bg-green-400 ml-1 align-middle"></span>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default SteganographyTool;