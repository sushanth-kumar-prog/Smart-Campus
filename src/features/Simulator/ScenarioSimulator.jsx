import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Play, RefreshCw, AlertTriangle, TrendingUp, BarChart, Users, Zap } from 'lucide-react';

const ScenarioSimulator = () => {
    const [isRunning, setRunning] = useState(false);
    const [activeScenario, setActiveScenario] = useState('none');
    const [impactData, setImpactData] = useState(null);

    const scenarios = [
        { id: 'event', label: 'Tech Symposium (2 PM)', impact: 'High Congestion @ Main Block', icon: <Users size={16} /> },
        { id: 'rain', label: 'Boremon/Rain Alert', impact: 'Shuttle Demand Surge +40%', icon: <AlertTriangle size={16} /> },
        { id: 'fire', label: 'Emergency Evacuation Drill', impact: 'Protocol SEC-RED // Hazard Routing', icon: <ShieldAlert size={16} /> },
        { id: 'power', label: 'Power Optimization Mode', impact: 'Load Redistribution @ Lab Complex', icon: <Zap size={16} /> }
    ];

    const handleRun = (id) => {
        setActiveScenario(id);
        setRunning(true);
        // Simulate impact calculation
        setTimeout(() => {
            if (id === 'fire') {
                setImpactData({
                    congestionDelay: 'N/A',
                    utilityStrain: 'Min',
                    mitigationSuccess: '100%'
                });
            } else {
                setImpactData({
                    congestionDelay: '+12m',
                    utilityStrain: '85%',
                    mitigationSuccess: '94%'
                });
            }
            setRunning(false);
        }, 2000);
    };

    return (
        <div className="p-6 h-full grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="space-y-6">
                <div className="glass-panel p-6 border-l-4 border-l-primary">
                    <h3 className="font-display text-sm uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                        <Settings size={18} className="text-primary" /> Simulator Controls
                    </h3>
                    <div className="space-y-3">
                        {scenarios.map(scene => (
                            <button
                                key={scene.id}
                                onClick={() => handleRun(scene.id)}
                                disabled={isRunning}
                                className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${activeScenario === scene.id ? 'bg-primary/20 border-primary/40' : 'bg-white/5 border-white/5 hover:border-white/10'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="text-primary">{scene.icon}</div>
                                    <div className="text-left">
                                        <p className="text-xs font-bold uppercase">{scene.label}</p>
                                        <p className="text-[10px] text-gray-500 mt-0.5">{scene.impact}</p>
                                    </div>
                                </div>
                                {isRunning && activeScenario === scene.id ? <RefreshCw className="animate-spin text-primary" size={14} /> : <Play size={14} className="text-gray-500" />}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="glass-panel p-6 border-l-4 border-l-accent">
                    <h3 className="font-display text-sm uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                        <AlertTriangle size={18} className="text-accent" /> Risk Assessment
                    </h3>
                    <div className="p-4 bg-accent/5 border border-accent/20 rounded-xl">
                        <p className="text-[10px] text-accent leading-relaxed font-bold uppercase">
                            Scenario Ripple Effect: Increased food demand @ South Canteen expected following main gate congestion. Recommend predictive load balance protocol 04.
                        </p>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-2 glass-panel p-8 relative overflow-hidden flex flex-col">
                <div className="flex justify-between items-center mb-12">
                    <h3 className="text-xl font-display uppercase tracking-widest text-glow flex items-center gap-3">
                        <TrendingUp size={24} className="text-primary" /> Impact Prediction Engine
                    </h3>
                    <span className="text-[8px] font-bold text-gray-500 tracking-[0.4em] uppercase">What-If Analysis Platform</span>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center relative">
                    <AnimatePresence mode="wait">
                        {isRunning ? (
                            <motion.div
                                key="running"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.1 }}
                                className="flex flex-col items-center text-center"
                            >
                                <div className="w-24 h-24 rounded-full border-t-2 border-primary animate-spin mb-6"></div>
                                <h4 className="font-display text-lg uppercase tracking-widest animate-pulse">Running Neural Prophecy...</h4>
                                <p className="text-xs text-gray-500 mt-2 font-bold uppercase tracking-tighter">Calculating ripple effects across 42 campus nodes</p>
                            </motion.div>
                        ) : impactData ? (
                            <motion.div
                                key="impact"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="w-full grid grid-cols-1 md:grid-cols-3 gap-8"
                            >
                                <SimulationResult label="Congestion Surge" value={impactData.congestionDelay} color="text-red-400" />
                                <SimulationResult label="Utility Strain" value={impactData.utilityStrain} color="text-yellow-400" />
                                <SimulationResult label="Optimization Efficacy" value={impactData.mitigationSuccess} color="text-green-400" />

                                <div className="md:col-span-3 p-8 bg-primary/5 rounded-2xl border border-primary/20 mt-8">
                                    <h5 className="font-display text-xs uppercase tracking-widest text-primary mb-6 flex items-center gap-2"><BarChart size={16} /> Projected Efficiency Curve</h5>
                                    <div className="h-32 flex items-end gap-2">
                                        {[40, 70, 45, 90, 65, 80, 55, 95].map((h, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ height: 0 }}
                                                animate={{ height: `${h}%` }}
                                                className="flex-1 bg-gradient-to-t from-primary/20 to-primary rounded-t-sm"
                                            ></motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="text-center opacity-30">
                                <Settings site={64} className="mx-auto mb-6 text-primary animate-pulse" />
                                <h4 className="font-display text-lg uppercase tracking-widest">Awaiting Simulation Selection</h4>
                                <p className="text-xs font-bold uppercase mt-2">Select a scenario to model future campus operations</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

const SimulationResult = ({ label, value, color }) => (
    <div className="text-center p-6 glass-panel border-white/5 hover:border-primary/30 transition-all">
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-2">{label}</p>
        <h4 className={`text-4xl font-display ${color} text-glow`}>{value}</h4>
    </div>
);

export default ScenarioSimulator;
