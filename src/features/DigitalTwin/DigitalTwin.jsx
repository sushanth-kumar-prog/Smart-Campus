import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, LayoutGrid, Layers, Timer, BrainCircuit, ShieldCheck } from 'lucide-react';
import { predictCongestion, getLatencyMetrics } from '../Intelligence/PredictionEngine';

const DigitalTwin = () => {
    const [isForecastMode, setIsForecastMode] = useState(false);
    const [predictions, setPredictions] = useState([]);
    const [metrics, setMetrics] = useState(getLatencyMetrics());

    useEffect(() => {
        const updatePredictions = () => {
            setPredictions(predictCongestion(isForecastMode ? 15 : 0));
            setMetrics(getLatencyMetrics());
        };

        updatePredictions();
        const interval = setInterval(updatePredictions, 3000);
        return () => clearInterval(interval);
    }, [isForecastMode]);

    return (
        <div className="p-6 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div className="flex flex-col">
                    <h2 className="text-2xl font-display uppercase tracking-wider text-glow flex items-center gap-3">
                        <Activity className="text-primary" /> Campus Digital Twin
                    </h2>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Edge Intelligence Sync Mode</p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={() => setIsForecastMode(!isForecastMode)}
                        className={`glass-panel px-6 py-2 text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${isForecastMode ? 'border-accent text-accent shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'border-primary/30 text-primary'}`}
                    >
                        {isForecastMode ? <BrainCircuit size={14} /> : <Timer size={14} />}
                        {isForecastMode ? 'T+15m Forecast' : 'Real-Time Sync'}
                    </button>
                    <div className="glass-panel px-4 py-2 text-[10px] font-bold uppercase tracking-widest border-white/5 flex items-center gap-2 text-gray-400">
                        <ShieldCheck size={14} className="text-green-500" /> Secure Node
                    </div>
                </div>
            </div>

            <div className="flex-1 bg-surface/50 rounded-2xl border border-white/5 relative overflow-hidden flex items-center justify-center p-8">
                {/* Latency HUD */}
                <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
                    <div className="glass-panel p-3 border-white/5 bg-black/40 backdrop-blur-md">
                        <p className="text-[8px] font-bold text-gray-500 uppercase mb-1">Inference Latency</p>
                        <p className="text-lg font-display text-primary">{metrics.inferenceTime.toFixed(1)}<span className="text-[10px] ml-1">ms</span></p>
                    </div>
                    <div className="glass-panel p-3 border-white/5 bg-black/40 backdrop-blur-md">
                        <p className="text-[8px] font-bold text-gray-500 uppercase mb-1">Edge Memory</p>
                        <p className="text-sm font-display text-white">{metrics.memoryUsage}</p>
                    </div>
                </div>

                {/* Animated SVG Map of Campus */}
                <div className="w-full max-w-4xl relative">
                    <svg viewBox="0 0 800 500" className="w-full h-auto drop-shadow-[0_0_30px_rgba(99,102,241,0.15)]">
                        {/* Background Grid */}
                        <defs>
                            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />

                        {/* Buildings (Abstract Blocks) */}
                        <BuildingShape
                            d="M 100 100 L 300 100 L 300 250 L 100 250 Z"
                            label="Admin Gateway"
                            color={isForecastMode ? "#a855f7" : "#6366f1"}
                            score={predictions[0]?.score || 0}
                        />
                        <BuildingShape
                            d="M 400 50 L 700 50 L 700 200 L 400 200 Z"
                            label="Science Hub"
                            color={isForecastMode ? "#a855f7" : "#6366f1"}
                            score={predictions[1]?.score || 0}
                        />
                        <BuildingShape
                            d="M 150 350 L 450 350 L 450 450 L 150 450 Z"
                            label="Central Library"
                            color={isForecastMode ? "#a855f7" : "#6366f1"}
                            score={predictions[2]?.score || 0}
                        />

                        {/* Roadways / Connectors */}
                        <path d="M 300 175 L 400 125" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="5 5" />
                        <path d="M 300 400 L 100 175" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="5 5" />

                        {/* Prediction Pulse Rings */}
                        <AnimatePresence>
                            {isForecastMode && predictions.filter(p => p.score > 70).map((p, idx) => (
                                <motion.circle
                                    key={`pulse-${idx}`}
                                    initial={{ r: 0, opacity: 0.5 }}
                                    animate={{ r: 40, opacity: 0 }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    cx={idx === 0 ? 200 : idx === 1 ? 550 : 300}
                                    cy={idx === 0 ? 120 : idx === 1 ? 180 : 380}
                                    fill="none"
                                    stroke="#ec4899"
                                    strokeWidth="2"
                                />
                            ))}
                        </AnimatePresence>
                    </svg>

                    {/* Dynamic Overlays */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute top-0 right-0 glass-panel p-5 border-white/5 bg-black/60 min-w-[220px]"
                    >
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4">Inference Layers</p>
                        <div className="flex flex-col gap-4">
                            <PredictionLayer label="Flow Velocity" value="0.8 m/s" />
                            <PredictionLayer label="Spike Risk" value={isForecastMode ? "Extremely High" : "Nominal"} alert={isForecastMode} />
                            <PredictionLayer label="Edge Node" value="SEC-01-AMD" />
                        </div>
                    </motion.div>

                    <div className="absolute bottom-4 left-4 flex gap-4">
                        <div className="glass-panel p-4 border-white/5 bg-black/40">
                            <div className="flex gap-4 items-center mb-3">
                                <LayoutGrid size={14} className="text-primary" />
                                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Platform Integrity</span>
                            </div>
                            <div className="flex gap-6">
                                <TwinStat label="Active Assets" value="442" />
                                <TwinStat label="Sync Health" value="99.9%" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const BuildingShape = ({ d, label, color, score }) => (
    <g className="group cursor-pointer">
        <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2 }}
            d={d}
            fill={`${color}${Math.floor((score / 100) * 40).toString(16).padStart(2, '0')}`}
            stroke={color}
            strokeWidth="1.5"
            className="transition-colors duration-500"
        />
        <text
            x={d.split(' ')[1]}
            y={parseInt(d.split(' ')[2]) + 75}
            textAnchor="middle"
            fill={color}
            className="text-[10px] font-display uppercase tracking-widest opacity-60 font-bold"
        >
            {label} ({Math.round(score)}%)
        </text>
    </g>
);

const PredictionLayer = ({ label, value, alert }) => (
    <div className="flex justify-between items-center gap-6">
        <span className="text-[9px] font-bold uppercase text-gray-500">{label}</span>
        <span className={`text-[10px] font-display uppercase ${alert ? 'text-red-500 animate-pulse' : 'text-primary'}`}>{value}</span>
    </div>
);

const TwinStat = ({ label, value }) => (
    <div>
        <p className="text-[8px] font-bold text-gray-400 mb-0.5 uppercase tracking-tighter">{label}</p>
        <p className="text-sm font-display text-white tracking-widest">{value}</p>
    </div>
);

export default DigitalTwin;
