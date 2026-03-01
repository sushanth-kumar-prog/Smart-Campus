import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TriangleAlert, Navigation, ShieldAlert, X, Radio, ArrowRight, MapPin } from 'lucide-react';
import { computeSafeRoute } from './EvacuationRouter';

const EmergencyHUD = ({ onClose }) => {
    const [routeInfo, setRouteInfo] = useState(null);
    useEffect(() => {
        const info = computeSafeRoute({ start: 'gate_main', hazards: [] });
        setRouteInfo(info);
    }, []);
    return (
        <div className="fixed inset-0 z-[100] bg-red-950/40 backdrop-blur-xl flex items-center justify-center p-6 font-sans">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:20px_20px]"></div>

            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass-panel w-full max-w-4xl border-red-500/50 bg-black/80 shadow-[0_0_50px_rgba(239,68,68,0.3)] overflow-hidden relative"
            >
                {/* Red Scanning Line */}
                <motion.div
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute h-0.5 left-0 right-0 bg-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.8)] z-10"
                />

                <div className="p-8 flex flex-col h-full">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-8 relative z-20">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center animate-pulse">
                                <ShieldAlert size={28} className="text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-display font-bold text-red-500 text-glow">CRITICAL EMERGENCY ACTIVE</h2>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">SEC_PROTOCOL_RED // AI EVACUATION ACTIVE</p>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-all">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-20">
                        {/* Map/Routing Simulation */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="relative aspect-video rounded-2xl glass-panel border-white/5 overflow-hidden bg-black/40">
                                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#444_1px,transparent_1px)] [background-size:15px_15px]"></div>

                                {/* Hazard Zone Pulse */}
                                <div className="absolute top-[30%] left-[40%]">
                                    <div className="w-24 h-24 bg-red-500/30 rounded-full animate-ping"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <TriangleAlert size={32} className="text-red-500" />
                                    </div>
                                </div>

                                {/* Safest Route Line */}
                                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                                    <motion.path
                                        d="M 50 200 Q 150 150, 250 250 T 450 100"
                                        fill="transparent"
                                        stroke="#10b981"
                                        strokeWidth="4"
                                        strokeDasharray="10 5"
                                        initial={{ strokeDashoffset: 100 }}
                                        animate={{ strokeDashoffset: 0 }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    />
                                    <circle cx="50" cy="200" r="6" fill="#10b981" />
                                    <circle cx="450" cy="100" r="8" fill="#10b981" className="animate-pulse" />
                                </svg>

                                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                                    <div className="glass-panel p-3 border-emerald-500/30 bg-black/60 backdrop-blur-md">
                                        <p className="text-[8px] text-emerald-400 font-bold uppercase mb-1 tracking-widest">Optimized Path Found</p>
                                        <p className="text-xs font-bold flex items-center gap-2">
                                            <Navigation size={12} /> EXIT_GATE_NORTH_2
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[8px] text-gray-500 font-bold uppercase mb-1">Estimated Time</p>
                                        <p className="text-2xl font-display text-white">4:20<span className="text-xs ml-1 text-gray-400">MINS</span></p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-4">
                                <Radio size={20} className="text-red-500 animate-pulse" />
                                <p className="text-[10px] text-red-200 font-bold uppercase leading-relaxed tracking-wider">
                                    Broadcast: All elevators disabled. Use exit stairwells. AI Nudge: Avoid Library Quad due to congestion buildup (Density: 88%).
                                </p>
                            </div>
                        </div>

                        {/* Right Panel: Checkpoints & Status */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-display uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2"><MapPin size={14} /> Evacuation Plan</h3>

                            <EvacStep status="done" label="Confirm Location" sub="GPS Lock: SRM-P-02" />
                            <EvacStep status="active" label="Route Computation" sub="Hazard Avoidance Active" />
                            <EvacStep status="pending" label="Exit Safe Zone" sub="Waiting for Check-in" />

                            <div className="mt-8 p-6 glass-panel border-white/5 bg-red-950/20">
                                <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">My Safety Score</p>
                                <div className="text-3xl font-display text-emerald-400 font-bold">94%</div>
                                <div className="h-1.5 w-full bg-white/5 rounded-full mt-4 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: '94%' }}
                                        className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                                    />
                                </div>
                            </div>

                            <button className="w-full bg-red-600 py-4 rounded-xl text-[10px] font-display uppercase tracking-[0.3em] font-bold shadow-[0_0_30px_rgba(239,68,68,0.4)] hover:bg-red-700 transition-all flex items-center justify-center gap-3">
                                Share Live Location <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const EvacStep = ({ status, label, sub }) => (
    <div className={`p-4 rounded-xl border flex items-center gap-4 transition-all ${status === 'done' ? 'bg-emerald-500/5 border-emerald-500/20' :
        status === 'active' ? 'bg-white/5 border-white/20' : 'bg-transparent border-white/5 opacity-40'
        }`}>
        <div className={`w-2 h-2 rounded-full ${status === 'done' ? 'bg-emerald-500' :
            status === 'active' ? 'bg-red-500 animate-pulse' : 'bg-gray-700'
            }`} />
        <div>
            <p className="text-[10px] font-bold uppercase tracking-widest">{label}</p>
            <p className="text-[8px] text-gray-500 font-bold uppercase mt-0.5">{sub}</p>
        </div>
    </div>
);

export default EmergencyHUD;
