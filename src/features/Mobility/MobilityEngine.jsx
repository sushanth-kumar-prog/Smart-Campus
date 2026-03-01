import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Navigation,
    Map as MapIcon,
    ArrowRight,
    MapPin,
    AlertTriangle,
    Info,
    Layers,
    Search,
    ChevronRight,
    Eye,
    Activity,
    BrainCircuit
} from 'lucide-react';
import ARNavigationView from './ARNavigationView';

const MobilityEngine = () => {
    const [selectedRoute, setSelectedRoute] = useState(null);
    const [isARMode, setARMode] = useState(false);
    const [congestionLevel, setCongestionLevel] = useState(65);

    const locations = [
        { id: 1, name: 'Main Library', status: 'Clear', eta: '4 min' },
        { id: 2, name: 'Engineering Block', status: 'Moderate', eta: '8 min' },
        { id: 3, name: 'Student Canteen', status: 'Congested', eta: '12 min' },
        { id: 4, name: 'North Gate', status: 'Clear', eta: '6 min' },
    ];

    return (
        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
            {/* Left Panel: Route Selection */}
            <div className="space-y-6">
                <div className="glass-panel p-6">
                    <h3 className="text-lg font-display mb-4 flex items-center gap-2">
                        <Search className="text-primary" size={18} /> Navigation Intent
                    </h3>
                    <div className="relative mb-4">
                        <input
                            type="text"
                            placeholder="Where to? (e.g. Lab 3 epdi povathu?)"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-all font-medium"
                        />
                        <Search className="absolute right-4 top-3 text-gray-500" size={18} />
                    </div>
                    <div className="space-y-3">
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Suggested Destinations</p>
                        {locations.map(loc => (
                            <button
                                key={loc.id}
                                onClick={() => setSelectedRoute(loc)}
                                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${selectedRoute?.id === loc.id
                                    ? 'bg-primary/20 border-primary/40'
                                    : 'bg-white/5 border-white/5 hover:border-white/10'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`p-1.5 rounded-md ${loc.status === 'Clear' ? 'bg-green-500/10 text-green-400' :
                                        loc.status === 'Moderate' ? 'bg-yellow-500/10 text-yellow-400' : 'bg-red-500/10 text-red-400'
                                        }`}>
                                        <MapPin size={14} />
                                    </div>
                                    <span className="text-sm font-medium">{loc.name}</span>
                                </div>
                                <ChevronRight size={14} className="text-gray-500" />
                            </button>
                        ))}
                    </div>
                </div>

                {selectedRoute && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-panel p-6 border-l-4 border-l-primary"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h4 className="font-display text-sm uppercase tracking-wider text-primary">Route Optimized</h4>
                                <p className="text-xl font-bold mt-1">To {selectedRoute.name}</p>
                            </div>
                            <div className="text-right">
                                <span className="text-xs text-gray-500">ETA</span>
                                <p className="text-lg font-display text-glow">{selectedRoute.eta}</p>
                            </div>
                        </div>

                        <div className="space-y-4 mb-6">
                            <div className="flex items-center gap-3 text-sm">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="text-gray-400">Current Path: <strong>Low Density</strong></span>
                            </div>

                            {/* Predictive Spike Alert */}
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="p-3 bg-accent/10 border border-accent/20 rounded-lg flex gap-3"
                            >
                                <BrainCircuit className="text-accent shrink-0" size={16} />
                                <div>
                                    <p className="text-[10px] text-accent leading-relaxed uppercase font-bold">
                                        Forecasting Surge: +35% density expected in 12 mins.
                                    </p>
                                    <p className="text-[8px] text-gray-400 mt-1 uppercase tracking-tighter">
                                        Inference from SEC-01 Edge Node (GRU-v2)
                                    </p>
                                </div>
                            </motion.div>

                            {selectedRoute.status === 'Congested' && (
                                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex gap-3">
                                    <AlertTriangle className="text-red-400 shrink-0" size={16} />
                                    <p className="text-[10px] text-red-300 leading-relaxed uppercase font-bold">
                                        Dynamic Load Balance: System suggests North Gate instead due to current surge.
                                    </p>
                                </div>
                            )}
                        </div>

                        <button
                            onClick={() => setARMode(!isARMode)}
                            className="w-full bg-primary hover:bg-primary/80 text-white font-display text-xs tracking-widest py-3 rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all flex items-center justify-center gap-2"
                        >
                            {isARMode ? 'EXIT AR VIEW' : 'LAUNCH AR OVERLAY'} <Eye size={16} />
                        </button>
                    </motion.div>
                )}
            </div>

            {/* Right Panel: Map / AR View */}
            <div className="lg:col-span-2 relative h-full">
                <div className="glass-panel h-full overflow-hidden relative flex items-center justify-center bg-black/40">
                    {isARMode ? (
                        <ARNavigationView
                            destination={selectedRoute?.name || "Campus Destination"}
                            onClose={() => setARMode(false)}
                        />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center p-8">
                            {/* Mock Heatmap Dashboard */}
                            <div className="w-full h-full flex flex-col">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-display uppercase tracking-widest text-glow flex items-center gap-3">
                                        <MapIcon className="text-primary" /> Global Heatmap
                                    </h3>
                                    <div className="flex gap-2">
                                        <button className="glass-panel px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest hover:bg-primary/20 transition-all border-primary/20 text-primary">Real-time</button>
                                        <button className="glass-panel px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all border-white/5">Trend Mode</button>
                                    </div>
                                </div>

                                <div className="flex-1 bg-surface rounded-2xl border border-white/5 relative overflow-hidden group">
                                    {/* Grid Background */}
                                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:20px_20px]"></div>

                                    {/* Heatmap Blobs */}
                                    <motion.div
                                        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="absolute top-1/4 left-1/3 w-48 h-48 bg-red-500 rounded-full blur-[60px]"
                                    ></motion.div>
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
                                        transition={{ duration: 6, repeat: Infinity }}
                                        className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-yellow-500 rounded-full blur-[80px]"
                                    ></motion.div>
                                    <motion.div
                                        animate={{ scale: [1, 1.05, 1], opacity: [0.4, 0.5, 0.4] }}
                                        transition={{ duration: 5, repeat: Infinity }}
                                        className="absolute top-1/2 left-1/2 w-32 h-32 bg-primary rounded-full blur-[50px]"
                                    ></motion.div>

                                    {/* Map Pins Overlay */}
                                    <div className="absolute inset-0 p-12">
                                        <div className="absolute top-[20%] left-[30%] group">
                                            <div className="w-4 h-4 bg-red-500 rounded-full animate-ping absolute top-0 left-0"></div>
                                            <div className="relative glass-panel px-3 py-1 text-[8px] font-bold uppercase tracking-widest flex items-center gap-1 border-red-500/30">
                                                <span className="w-1 h-1 rounded-full bg-red-500"></span> Main Gate // High
                                            </div>
                                        </div>
                                        <div className="absolute bottom-[30%] right-[40%]">
                                            <div className="relative glass-panel px-3 py-1 text-[8px] font-bold uppercase tracking-widest flex items-center gap-1 border-green-500/30">
                                                <span className="w-1 h-1 rounded-full bg-green-500"></span> Library // Low
                                            </div>
                                        </div>
                                    </div>

                                    {/* Floating HUD controls on map */}
                                    <div className="absolute bottom-6 left-6 flex flex-col gap-2">
                                        <div className="glass-panel p-3 border-white/10 text-[10px] font-medium text-gray-400">
                                            COORD: 13.0827° N, 80.2707° E<br />
                                            ALT: 12.5m ASL
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="glass-panel p-2 border-white/10 hover:bg-white/5"><Layers size={14} /></button>
                                            <button className="glass-panel p-2 border-white/10 hover:bg-white/5 text-primary"><Navigation size={14} /></button>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 flex flex-wrap gap-4 items-center">
                                    <div className="glass-panel px-4 py-2 border-white/5 flex items-center gap-4">
                                        <Activity size={16} className="text-gray-500" />
                                        <div className="flex gap-4 items-center">
                                            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500"></span> <span className="text-[10px] font-bold text-gray-500 uppercase">Clear</span></div>
                                            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> <span className="text-[10px] font-bold text-gray-500 uppercase">Moderate</span></div>
                                            <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500"></span> <span className="text-[10px] font-bold text-gray-500 uppercase">Surge</span></div>
                                        </div>
                                    </div>
                                    <div className="glass-panel px-4 py-2 border-white/5 flex items-center gap-4 ml-auto">
                                        <Info size={16} className="text-blue-400" />
                                        <span className="text-[10px] font-medium text-gray-400">Showing predictive data for the next 20 minutes based on historical event logs.</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
      `}</style>
        </div>
    );
};

export default MobilityEngine;
