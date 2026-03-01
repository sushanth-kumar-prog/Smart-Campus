import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, TrendingUp, Clock, ArrowRight, Utensils, Info, BrainCircuit, ExternalLink, Camera } from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    ReferenceArea
} from 'recharts';

const CanteenIntelligence = ({ onOpenARMenu }) => {
    const [occupancy, setOccupancy] = useState(74);
    const [waitTime, setWaitTime] = useState(12);
    const [isSpikePredicted, setIsSpikePredicted] = useState(true);

    const historyData = [
        { time: '15:10', value: 45 },
        { time: '15:20', value: 48 },
        { time: '15:30', value: 52 },
        { time: '15:40', value: 65 },
        { time: '15:50', value: 72 },
        { time: '16:00', value: 74 },
        { time: '16:10', value: 78, isPredict: true },
        { time: '16:20', value: 85, isPredict: true },
    ];

    return (
        <div className="flex flex-col gap-6 h-full">
            {/* Top Section: Live Stats & Gauge */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="col-span-1 glass-panel p-6 flex flex-col items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    <h3 className="text-sm font-display uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                        <Coffee size={14} className="text-orange-400" /> Student Canteen
                    </h3>

                    {/* Circular Crowd Gauge */}
                    <div className="relative w-40 h-40">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle
                                cx="80"
                                cy="80"
                                r="70"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                className="text-white/5"
                            />
                            <motion.circle
                                cx="80"
                                cy="80"
                                r="70"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="transparent"
                                strokeDasharray={440}
                                initial={{ strokeDashoffset: 440 }}
                                animate={{ strokeDashoffset: 440 - (440 * occupancy) / 100 }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-4xl font-display font-bold text-glow">{occupancy}%</span>
                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Occupancy</span>
                        </div>
                    </div>

                    <div className="mt-6 flex gap-3">
                        <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-[10px] font-bold uppercase tracking-widest border border-orange-500/20">Moderate</span>
                        <span className="px-3 py-1 bg-white/5 text-gray-400 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10 flex items-center gap-1">
                            <Clock size={10} /> Live
                        </span>
                    </div>
                </div>

                {/* Middle: Line Graph Section */}
                <div className="col-span-1 md:col-span-2 glass-panel p-6 border-l-4 border-l-orange-500/50">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h4 className="font-display text-sm uppercase tracking-widest flex items-center gap-2">
                                <TrendingUp size={18} className="text-orange-400" /> Canteen Load Forecast
                            </h4>
                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mt-1">Dotted line = T+20 min prediction</p>
                        </div>
                        <div className="text-right">
                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Wait Time Estimate</span>
                            <p className="text-3xl font-display text-glow text-orange-400">{waitTime}<span className="text-xs ml-1">mins</span></p>
                        </div>
                    </div>

                    <div className="h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={historyData}>
                                <XAxis
                                    dataKey="time"
                                    stroke="#4b5563"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{ fill: '#9ca3af', fontWeight: 'bold' }}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '10px' }}
                                    itemStyle={{ color: '#f97316' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#f97316"
                                    strokeWidth={3}
                                    dot={{ fill: '#f97316', strokeWidth: 2, r: 4 }}
                                    activeDot={{ r: 6, strokeWidth: 0 }}
                                    strokeDasharray={(props) => props.payload.isPredict ? "5 5" : "0"}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center gap-3">
                        <BrainCircuit size={16} className="text-blue-400" />
                        <p className="text-[10px] text-blue-300 font-bold uppercase tracking-widest">
                            AI Predicts: Spike to 85% expected by 16:20 PM. Pre-order now to bypass.
                        </p>
                    </div>
                </div>
            </div>

            {/* Quick Actions Footer */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <button className="glass-panel p-4 flex items-center justify-between hover:bg-orange-500/10 border-white/5 transition-all group">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400"><Utensils size={18} /></div>
                        <div className="text-left">
                            <p className="text-xs font-display uppercase tracking-widest group-hover:text-glow">Pre-Order Now</p>
                            <p className="text-[8px] text-gray-500 font-bold uppercase">Skip the line</p>
                        </div>
                    </div>
                    <ArrowRight size={16} className="text-gray-600 group-hover:text-orange-400 group-hover:translate-x-1 transition-all" />
                </button>

                <button className="glass-panel p-4 flex items-center justify-between hover:bg-primary/10 border-white/5 transition-all group">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary"><ExternalLink size={18} /></div>
                        <div className="text-left">
                            <p className="text-xs font-display uppercase tracking-widest group-hover:text-glow">Suggest Alternate</p>
                            <p className="text-[8px] text-gray-500 font-bold uppercase">Annex Canteen: 22%</p>
                        </div>
                    </div>
                    <ArrowRight size={16} className="text-gray-600 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </button>

                <button
                    onClick={onOpenARMenu}
                    className="glass-panel p-4 flex items-center justify-between hover:bg-accent/10 border-white/5 transition-all group"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-accent/10 rounded-lg text-accent"><Camera size={18} /></div>
                        <div className="text-left">
                            <p className="text-xs font-display uppercase tracking-widest group-hover:text-glow">View AR Menu</p>
                            <p className="text-[8px] text-gray-500 font-bold uppercase">Visual Overlay</p>
                        </div>
                    </div>
                    <ArrowRight size={16} className="text-gray-600 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </button>
            </div>

            {/* AI Interaction Simulation Section */}
            <div className="glass-panel p-6 border-t-4 border-t-accent bg-accent/5 backdrop-blur-3xl">
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center neon-border shrink-0">
                        <BrainCircuit size={20} className="text-accent animate-pulse" />
                    </div>
                    <div className="space-y-4 flex-1">
                        <div>
                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Incoming Query (Tanglish)</p>
                            <p className="text-sm font-medium italic text-gray-300">"Canteen crowd epdi? Enga sapudalam?"</p>
                        </div>
                        <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                            <p className="text-[10px] text-accent font-bold uppercase tracking-widest mb-2">Protocol Response</p>
                            <p className="text-xs leading-relaxed text-gray-300 uppercase font-bold tracking-tight">
                                Current Canteen occupancy is at 74%. Surge predicted in 15 mins. <span className="text-accent">Recommendation:</span> Annex Canteen is 80% clearer right now. Path is optimized in your Digital Twin.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CanteenIntelligence;
