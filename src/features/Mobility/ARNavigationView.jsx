import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowUp,
    ArrowRight,
    MapPin,
    AlertTriangle,
    Zap,
    Clock,
    Mic,
    Navigation,
    EyeOff,
    Activity,
    Maximize2
} from 'lucide-react';

const ARNavigationView = ({ destination, onClose }) => {
    const [distance, setDistance] = useState(450);
    const [eta, setEta] = useState(6);
    const [showNudge, setShowNudge] = useState(false);
    const [pathProgress, setPathProgress] = useState(0);
    const [currentImgIndex, setImgIndex] = useState(0);

    const campusImages = [
        '/assets/campus/campus_main.png',
        '/assets/campus/campus_block.png',
        '/assets/campus/campus_garden.png',
        '/assets/campus/campus_auditorium.png'
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setDistance(prev => Math.max(0, prev - 1.5));
            setPathProgress(prev => Math.min(100, prev + 0.3));
        }, 100);

        // Rotate through SRM Easwari Campus locations every 8 seconds
        const imageSwitcher = setInterval(() => {
            setImgIndex(prev => (prev + 1) % campusImages.length);
        }, 8000);

        // Dynamic Nudge Simulation after 3 seconds
        const nudgeTimer = setTimeout(() => setShowNudge(true), 3000);

        return () => {
            clearInterval(timer);
            clearInterval(imageSwitcher);
            clearTimeout(nudgeTimer);
        };
    }, []);

    return (
        <div className="absolute inset-0 bg-black z-50 overflow-hidden flex flex-col font-sans">
            {/* Simulated Camera Background - SRM Easwari Campus Experience */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentImgIndex}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 0.6, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 2 }}
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url("${campusImages[currentImgIndex]}")` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-transparent to-[#0a0a1a] opacity-70"></div>
                </motion.div>
            </AnimatePresence>

            {/* AR Overlays (3D Effect) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {/* Floating AR Path Arrows */}
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.5 }}
                        animate={{
                            opacity: [0.4, 0.8, 0.4],
                            y: [100, -200, -300],
                            scale: [0.5, 1.2, 1.5],
                            rotateX: [60, 60, 60]
                        }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-20"
                    >
                        <ArrowUp size={80} className="text-primary drop-shadow-[0_0_20px_rgba(99,102,241,0.8)]" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.5 }}
                        animate={{
                            opacity: [0.4, 0.8, 0.4],
                            y: [100, -200, -300],
                            scale: [0.5, 1.2, 1.5],
                            rotateX: [60, 60, 60]
                        }}
                        transition={{ duration: 3, delay: 1, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-20"
                    >
                        <ArrowUp size={80} className="text-primary drop-shadow-[0_0_20px_rgba(99,102,241,0.8)]" />
                    </motion.div>

                    {/* Congestion Hotspot Floor Overlay */}
                    <motion.div
                        animate={{ opacity: [0.1, 0.3, 0.1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute top-[40%] left-[20%] w-[400px] h-[100px] bg-red-600/30 blur-[40px] rounded-full rotate-[-15deg]"
                    >
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-[10px] font-display text-red-400 uppercase tracking-[0.5em] animate-pulse">Congestion Surge Ahead</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Top HUD */}
            <div className="relative z-10 p-8 flex justify-between items-start">
                <div className="flex flex-col gap-4">
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={onClose}
                        className="glass-panel p-3 border-white/20 hover:bg-white/10 transition-all flex items-center gap-2 group w-fit"
                    >
                        <EyeOff size={18} className="text-gray-400 group-hover:text-white" />
                        <span className="text-xs font-display tracking-widest text-gray-400 group-hover:text-white uppercase">Exit AR</span>
                    </motion.button>

                    <div className="glass-panel p-5 border-l-4 border-l-primary max-w-xs">
                        <div className="flex items-center gap-2 mb-1">
                            <MapPin size={16} className="text-primary" />
                            <h4 className="font-display text-sm tracking-wider uppercase">{destination}</h4>
                        </div>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Optimized path via Science Lab</p>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-3">
                    <div className="glass-panel px-6 py-3 border-accent/30 text-right">
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest leading-none mb-1">Estimated Distance</p>
                        <h3 className="text-2xl font-display text-accent text-glow">{distance.toFixed(0)}m</h3>
                    </div>
                    <div className="glass-panel px-4 py-2 border-white/10 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Edge Signal: Strong</span>
                    </div>
                </div>
            </div>

            {/* Middle Alerts / Nudges */}
            <div className="flex-1 relative flex flex-col items-center justify-center pointer-events-none">
                <AnimatePresence>
                    {showNudge && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.8, y: -50 }}
                            className="glass-panel p-6 border-primary/50 bg-primary/10 shadow-[0_0_50px_rgba(99,102,241,0.3)] max-w-sm pointer-events-auto text-center"
                        >
                            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 neon-border animate-bounce">
                                <Navigation className="text-white fill-white" size={20} />
                            </div>
                            <h4 className="font-display text-sm uppercase mb-2 tracking-widest">Dynamic Reroute Suggestion</h4>
                            <p className="text-[10px] text-gray-400 uppercase leading-relaxed font-bold tracking-tight mb-4">
                                Crowd spike detected at Main Circle. Gate 2 is 40% less crowded. Reroute saving 4 minutes?
                            </p>
                            <div className="flex gap-3">
                                <button className="flex-1 bg-primary text-white py-2 rounded-lg text-[10px] font-display uppercase tracking-widest">Accept</button>
                                <button onClick={() => setShowNudge(false)} className="flex-1 bg-white/5 text-gray-400 py-2 rounded-lg text-[10px] font-display uppercase tracking-widest">Dismiss</button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom Interface */}
            <div className="relative z-10 p-8 pb-12 flex flex-col items-center gap-6">
                <div className="w-full flex justify-between items-end">
                    <div className="glass-panel p-4 max-w-[200px]">
                        <div className="flex justify-between mb-2">
                            <span className="text-[8px] font-bold text-gray-500 uppercase">Latency</span>
                            <span className="text-[8px] font-display text-primary">12ms</span>
                        </div>
                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                animate={{ width: ["20%", "45%", "30%"] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="h-full bg-primary"
                            />
                        </div>
                        <p className="text-[8px] text-gray-500 mt-2 uppercase">Local Neural Optimization Active</p>
                    </div>

                    <div className="flex flex-col items-center gap-4">
                        <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="glass-panel px-8 py-4 border-primary/40 text-center"
                        >
                            <span className="text-[10px] font-bold text-gray-500 uppercase mb-1 block">Safe Evacuation Route</span>
                            <h4 className="text-xl font-display text-glow">35% FASTER</h4>
                        </motion.div>
                        <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary animate-pulse">
                            <Mic size={32} />
                        </div>
                    </div>

                    <div className="glass-panel p-4 max-w-[200px] text-right">
                        <div className="flex justify-between items-center gap-4 mb-2">
                            <Activity size={12} className="text-accent" />
                            <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">System Health</span>
                        </div>
                        <div className="text-[10px] font-display text-accent uppercase tracking-widest">Optimized</div>
                        <p className="text-[8px] text-gray-500 mt-1 uppercase">Sub-second response</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ARNavigationView;
