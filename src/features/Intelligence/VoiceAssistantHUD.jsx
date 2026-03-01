import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Zap, MessageSquareQuote, Volume2, X, BrainCircuit, Waves } from 'lucide-react';

const VoiceAssistantHUD = ({ onClose }) => {
    const [status, setStatus] = useState('listening'); // listening, processing, responding
    const [transcript, setTranscript] = useState('');
    const [response, setResponse] = useState('');

    const simulations = [
        { query: "Canteen crowd epdi? Enga sapudalam?", response: "Current Canteen occupancy is 74%. Surge predicted in 15 mins. Annex Canteen inner 80% clear-ah iruku. Route map-la update panten." },
        { query: "Lab-ku short-route sollunga, crowd avoid pannanum.", response: "Processing congestion-aware path. Path via Hub-Alpha is optimized for zero-crowd. Total 6 mins walking duration." },
        { query: "Emergency! Fire exit enga iruku?", response: "PROTOCOL RED ACTIVE. Next evacuation exit 40 meters behind you. Safe zone reached in 2 mins." }
    ];

    useEffect(() => {
        const timer = setTimeout(() => {
            setStatus('processing');
            const randomPick = simulations[Math.floor(Math.random() * simulations.length)];
            setTranscript(randomPick.query);

            setTimeout(() => {
                setStatus('responding');
                setResponse(randomPick.response);
            }, 1500);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-md flex items-end justify-center pb-24 px-6 font-sans">
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="glass-panel w-full max-w-2xl border-primary/30 bg-black/80 shadow-[0_0_50px_rgba(99,102,241,0.3)] overflow-hidden"
            >
                <div className="p-8 flex flex-col items-center">
                    <div className="w-full flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <BrainCircuit className="text-primary animate-pulse" size={20} />
                            <span className="text-[10px] font-display font-bold uppercase tracking-[0.3em] text-gray-500">Multilingual Intent Engine v4.0</span>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
                            <X size={18} />
                        </button>
                    </div>

                    {/* Voice Waveform SImulation */}
                    <div className="flex items-center justify-center gap-1 h-12 mb-8">
                        {[...Array(12)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{ height: status === 'listening' ? [15, 40, 15] : status === 'responding' ? [20, 30, 20] : 8 }}
                                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                                className={`w-1 rounded-full ${status === 'listening' ? 'bg-primary' : status === 'responding' ? 'bg-secondary' : 'bg-gray-700'}`}
                            />
                        ))}
                    </div>

                    <div className="w-full space-y-6">
                        <AnimatePresence mode="wait">
                            {status === 'listening' || status === 'processing' ? (
                                <motion.div
                                    key="transcript"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="text-center"
                                >
                                    <p className="text-gray-400 text-xs italic font-medium">
                                        {status === 'listening' ? "Listening for Tamil/English mixed queries..." : `"${transcript}"`}
                                    </p>
                                    {status === 'processing' && (
                                        <p className="text-primary text-[10px] font-bold uppercase tracking-widest mt-4 animate-pulse">Detecting Intent...</p>
                                    )}
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="response"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-6 bg-primary/5 rounded-2xl border border-primary/20 flex gap-4"
                                >
                                    <div className="p-3 bg-primary/10 rounded-xl h-fit">
                                        <Volume2 className="text-primary" size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">CampusFlow AI Response</p>
                                        <p className="text-sm leading-relaxed text-gray-200 uppercase font-bold tracking-tight">{response}</p>
                                        <div className="flex gap-2 mt-4">
                                            <span className="px-2 py-1 bg-white/5 rounded text-[8px] font-bold text-gray-400 uppercase">Intent: {transcript.includes('Fire') ? 'Emergency' : transcript.includes('Lab') ? 'Navigation' : 'Canteen'}</span>
                                            <span className="px-2 py-1 bg-white/5 rounded text-[8px] font-bold text-gray-400 uppercase">Lang: Tanglish</span>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/5 w-full flex justify-center">
                        <div className="flex items-center gap-2 text-primary">
                            <Waves size={16} className="animate-bounce" />
                            <span className="text-[10px] font-bold uppercase tracking-widest">AMD Ryzen™ AI Processing Active</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default VoiceAssistantHUD;
