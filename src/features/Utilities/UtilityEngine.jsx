import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Zap,
    Trash2,
    Coffee,
    TrendingUp,
    ArrowRight,
    Clock,
    CheckCircle2,
    AlertCircle,
    BarChart3,
    Calendar,
    LayoutGrid,
    Navigation,
    Utensils
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import CanteenIntelligence from './CanteenIntelligence';
import ARMenuOverlay from './ARMenuOverlay';

const UtilityEngine = () => {
    const [activeSubTab, setSubTab] = useState('bins');
    const [isARMenuOpen, setIsARMenuOpen] = useState(false);

    const binData = [
        { id: 1, location: 'Library South', fill: 85, status: 'Near Full', type: 'Recycle' },
        { id: 2, location: 'Science Block', fill: 92, status: 'Urgent', type: 'General' },
        { id: 3, location: 'Cafeteria', fill: 45, status: 'Optimal', type: 'General' },
        { id: 4, location: 'Main Gate', fill: 15, status: 'Optimal', type: 'Organic' },
        { id: 5, location: 'Hostel A', fill: 78, status: 'Watch', type: 'General' },
    ];

    return (
        <div className="p-6 h-full flex flex-col relative overflow-hidden">
            <AnimatePresence>
                {isARMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100]"
                    >
                        <ARMenuOverlay onClose={() => setIsARMenuOpen(false)} />
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col">
                    <h2 className="text-2xl font-display uppercase tracking-wider text-glow flex items-center gap-3">
                        <Zap className="text-secondary" /> Utility Intelligence
                    </h2>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Telemetry Sync: Node-X4</p>
                </div>
                <div className="flex glass-panel p-1 border-white/10">
                    <button
                        onClick={() => setSubTab('bins')}
                        className={`px-6 py-2 rounded-lg text-xs font-display tracking-widest transition-all ${activeSubTab === 'bins' ? 'bg-secondary text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]' : 'text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        WASTE MGMT
                    </button>
                    <button
                        onClick={() => setSubTab('canteen')}
                        className={`px-6 py-2 rounded-lg text-xs font-display tracking-widest transition-all ${activeSubTab === 'canteen' ? 'bg-secondary text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]' : 'text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        CANTEEN FLOW
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {activeSubTab === 'bins' ? (
                    <motion.div
                        key="bins"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                    >
                        {/* Smart Bin Overview */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="glass-panel p-6 border-l-4 border-l-secondary">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="font-display text-sm uppercase tracking-[0.2em] flex items-center gap-2">
                                        <Trash2 size={18} className="text-secondary" /> Waste Monitor Status
                                    </h3>
                                    <span className="text-[10px] font-bold text-secondary uppercase bg-secondary/10 px-2 py-1 rounded">5 Managed Nodes</span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {binData.map(bin => (
                                        <div key={bin.id} className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-all flex flex-col gap-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">{bin.location}</span>
                                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${bin.fill > 80 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                                                    }`}>{bin.status}</span>
                                            </div>
                                            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${bin.fill}%` }}
                                                    className={`h-full rounded-full ${bin.fill > 80 ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' :
                                                        bin.fill > 60 ? 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]' : 'bg-primary shadow-[0_0_10px_rgba(99,102,241,0.5)]'
                                                        }`}
                                                ></motion.div>
                                            </div>
                                            <div className="flex justify-between text-[10px] font-bold uppercase text-gray-500">
                                                <span>{bin.type}</span>
                                                <span className={bin.fill > 80 ? 'text-red-400' : ''}>{bin.fill}% CAPACITY</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="glass-panel p-6">
                                <h3 className="font-display text-sm uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                    <BarChart3 size={18} className="text-secondary" /> Sustainability Scoring
                                </h3>
                                <div className="grid grid-cols-3 gap-6">
                                    <SustainabilityMetric label="Waste Efficiency" value="94%" color="text-green-400" />
                                    <SustainabilityMetric label="Recycling Rate" value="68%" color="text-blue-400" />
                                    <SustainabilityMetric label="Carbon Saved" value="1.2t" color="text-purple-400" />
                                </div>
                            </div>
                        </div>

                        {/* Collection Routing */}
                        <div className="glass-panel p-6 border-l-4 border-l-primary flex flex-col">
                            <h3 className="font-display text-sm uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                <ArrowRight size={18} className="text-primary" /> Collection Route Optimization
                            </h3>
                            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-black/20 rounded-xl border border-white/5 mb-6">
                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 neon-border">
                                    <Navigation className="text-primary animate-pulse" />
                                </div>
                                <h4 className="font-display text-xs uppercase tracking-widest text-primary mb-2">Optimal Path Generated</h4>
                                <p className="text-[10px] text-gray-500 font-bold uppercase leading-relaxed">
                                    3 Nodes require immediate attention. Route weighted by mobility congestion factor.
                                </p>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                                    <div className="w-6 h-6 rounded flex items-center justify-center bg-white/5 text-[10px] font-bold">1</div>
                                    <div className="text-[10px] font-bold uppercase">Engineering Block <span className="text-gray-500 ml-2">92%</span></div>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                                    <div className="w-6 h-6 rounded flex items-center justify-center bg-white/5 text-[10px] font-bold">2</div>
                                    <div className="text-[10px] font-bold uppercase">Library South <span className="text-gray-500 ml-2">85%</span></div>
                                </div>
                            </div>
                            <button className="mt-8 w-full bg-white/5 hover:bg-white/10 py-3 rounded-xl border border-white/10 font-display text-[10px] tracking-[0.2em] uppercase transition-all">
                                SYNC TO COLLECTOR APP
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="canteen"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="h-full"
                    >
                        <CanteenIntelligence onOpenARMenu={() => setIsARMenuOpen(true)} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const SustainabilityMetric = ({ label, value, color }) => (
    <div className="text-center">
        <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest mb-1">{label}</p>
        <h4 className={`text-xl font-display font-bold ${color} text-glow`}>{value}</h4>
    </div>
);

const ImpactBar = ({ label, value }) => (
    <div>
        <div className="flex justify-between text-[8px] font-bold uppercase text-gray-500 mb-1">
            <span>{label}</span>
            <span>{value}</span>
        </div>
        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-accent" style={{ width: value }}></div>
        </div>
    </div>
);

export default UtilityEngine;
