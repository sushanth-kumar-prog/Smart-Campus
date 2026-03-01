import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard,
    Map as MapIcon,
    Zap,
    Trash2,
    ShieldAlert,
    Mic,
    Settings,
    Menu,
    X,
    TrendingUp,
    Users,
    Clock,
    Navigation,
    Activity,
    MapPin,
    Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Feature Components
import MobilityEngine from './features/Mobility/MobilityEngine';
import UtilityEngine from './features/Utilities/UtilityEngine';
import DigitalTwin from './features/DigitalTwin/DigitalTwin';
import ScenarioSimulator from './features/Simulator/ScenarioSimulator';
import LoginPage from './features/Auth/LoginPage';
import EmergencyHUD from './features/Safety/EmergencyHUD';
import VoiceAssistantHUD from './features/Intelligence/VoiceAssistantHUD';

const Dashboard = () => {
    const [showHeatmap, setShowHeatmap] = useState(true);

    return (
        <div className="flex flex-col h-full">
            {/* Middle Section: Interactive Map (60% Height) */}
            <div className="relative w-full h-[60vh] px-6 pt-6">
                <div className="w-full h-full glass-panel overflow-hidden relative border-primary/20">
                    {/* Main Map Background */}
                    <div className="absolute inset-0 bg-[#0f0f1a]">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:30px_30px]"></div>

                        {/* Heatmap Overlay */}
                        <AnimatePresence>
                            {showHeatmap && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 pointer-events-none"
                                >
                                    {/* High Congestion Pulse */}
                                    <div className="absolute top-[25%] left-[45%]">
                                        <div className="w-4 h-4 bg-red-500 rounded-full animate-ping opacity-75"></div>
                                        <div className="relative w-4 h-4 bg-red-600 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.5)]"></div>
                                    </div>
                                    <div className="absolute bottom-[35%] right-[25%]">
                                        <div className="w-3 h-3 bg-yellow-500 rounded-full animate-ping opacity-75"></div>
                                        <div className="relative w-3 h-3 bg-yellow-600 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.5)]"></div>
                                    </div>

                                    <motion.div
                                        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="absolute top-[20%] left-[40%] w-64 h-64 bg-red-500 rounded-full blur-[80px]"
                                    />
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                                        transition={{ duration: 5, repeat: Infinity }}
                                        className="absolute bottom-[20%] right-[30%] w-96 h-96 bg-yellow-500 rounded-full blur-[100px]"
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Floating UI: Heatmap Toggle */}
                    <button
                        onClick={() => setShowHeatmap(!showHeatmap)}
                        className={`absolute top-6 right-6 p-3 rounded-full glass-panel border-white/10 transition-all z-20 ${showHeatmap ? 'text-primary border-primary/50' : 'text-gray-500'}`}
                    >
                        <Layers size={20} />
                    </button>

                    {/* Floating UI: Legend */}
                    <div className="absolute bottom-6 left-6 glass-panel p-4 border-white/5 z-20 w-48 bg-surface/80">
                        <p className="text-[10px] font-display uppercase tracking-widest text-gray-500 mb-3">CONGESTION LEGEND</p>
                        <div className="space-y-2">
                            <LegendItem color="bg-green-500" label="Low Density" />
                            <LegendItem color="bg-yellow-500" label="Medium" />
                            <LegendItem color="bg-red-500" label="High Surge" />
                        </div>
                    </div>

                    {/* Map Interaction Simulation */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center">
                            <p className="text-[10px] font-display text-primary animate-pulse tracking-[0.5em] mb-2 uppercase">Syncing Edge Telemetry</p>
                            <div className="h-[2px] w-48 bg-primary/20 mx-auto rounded-full overflow-hidden">
                                <motion.div
                                    animate={{ x: [-200, 200] }}
                                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                    className="h-full w-1/2 bg-primary"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Quick View */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
                <MetricCard title="Live Footfall" value="1,240" icon={<Users className="text-blue-400" />} trend="+4%" />
                <MetricCard title="Shuttle A Status" value="On-Time" icon={<Navigation className="text-green-400" />} />
                <MetricCard title="Gate 1 Delay" value="8 min" icon={<Clock className="text-yellow-400" />} trend="+2 min" />
                <MetricCard title="Active Nudges" value="12" icon={<Activity className="text-purple-400" />} />
            </div>
        </div>
    );
};

const LegendItem = ({ color, label }) => (
    <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${color} ${color === 'bg-red-500' ? 'animate-pulse' : ''}`}></div>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{label}</span>
    </div>
);

const MetricCard = ({ title, value, icon, trend }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="glass-panel p-5 flex flex-col justify-between border-l-4 border-l-primary"
    >
        <div className="flex justify-between items-start mb-2">
            <div className="p-2 bg-white/5 rounded-lg">{icon}</div>
            {trend && (
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${trend.startsWith('+') ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                    {trend}
                </span>
            )}
        </div>
        <div>
            <p className="text-gray-400 text-sm font-medium">{title}</p>
            <h2 className="text-2xl font-display font-bold mt-1 text-glow">{value}</h2>
        </div>
    </motion.div>
);

const PredictionItem = ({ label, time, probability }) => (
    <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5">
        <div>
            <p className="text-sm font-medium">{label}</p>
            <p className="text-xs text-gray-500 flex items-center gap-1"><Clock size={10} /> {time}</p>
        </div>
        <span className={`text-[10px] uppercase tracking-tighter font-bold px-1.5 py-0.5 rounded ${probability === 'High' ? 'bg-red-500/20 text-red-400' :
            probability === 'Med' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-blue-500/20 text-blue-400'
            }`}>
            {probability}
        </span>
    </div>
);

const App = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [isEmergencyActive, setEmergency] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isVoiceHUDOpen, setIsVoiceHUDOpen] = useState(false);

    if (!isAuthenticated) {
        return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
    }

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { id: 'mobility', label: 'Mobility Intelligence', icon: <MapIcon size={20} /> },
        { id: 'utilities', label: 'Utility Optimization', icon: <Zap size={20} /> },
        { id: 'twin', label: 'Digital Twin', icon: <Activity size={20} /> },
        { id: 'simulator', label: 'Scenario Simulator', icon: <Settings size={20} /> },
    ];

    return (
        <div className="min-h-screen flex text-gray-100 bg-[#0a0a0f]">
            {/* Voice Assistant HUD */}
            <AnimatePresence>
                {isVoiceHUDOpen && (
                    <VoiceAssistantHUD onClose={() => setIsVoiceHUDOpen(false)} />
                )}
            </AnimatePresence>

            {/* Global Emergency HUD */}
            <AnimatePresence>
                {isEmergencyActive && (
                    <EmergencyHUD onClose={() => setEmergency(false)} />
                )}
            </AnimatePresence>
            {/* Sidebar */}
            <LeftNav isEmergencyActive={isEmergencyActive} />

            {/* Main Content */}
            <main className="flex-1 flex flex-col relative overflow-hidden">
                {/* Background Visual Artifacts */}
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary/10 blur-[100px] rounded-full pointer-events-none"></div>

                {/* Header - Refined for Home Dashboard */}
                <header className="h-20 glass-panel rounded-none border-x-0 border-t-0 px-8 flex items-center justify-between relative z-40 bg-surface/50">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-white/5 rounded-lg lg:hidden">
                            <Menu size={20} />
                        </button>
                        <div className="flex items-center gap-2">
                            <Zap className="text-primary lg:hidden" size={20} />
                            <h1 className="text-lg font-display font-bold tracking-tight text-glow lg:hidden">CF <span className="text-accent">AI</span></h1>
                            <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                                <MapPin size={14} className="text-primary" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Current: Main Library Quad</span>
                            </div>
                        </div>
                    </div>

                    <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
                        <span className="text-[10px] font-display uppercase tracking-[0.4em] text-gray-500">Intelligence Node // 01</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-bold leading-none">ADMIN_USER_01</p>
                                <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest">Verified Edge Node</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-surface-light border border-white/10 flex items-center justify-center font-display text-xs hover:border-primary/50 cursor-pointer transition-all">
                                AU
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto relative z-30">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                        >
                            {activeTab === 'dashboard' && <Dashboard />}
                            {activeTab === 'mobility' && <MobilityEngine />}
                            {activeTab === 'utilities' && <UtilityEngine />}
                            {activeTab === 'twin' && <DigitalTwin />}
                            {activeTab === 'simulator' && <ScenarioSimulator />}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer Stats */}
                <footer className="h-10 px-8 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-500 uppercase tracking-widest bg-black/40">
                    <div className="flex gap-4">
                        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Edge Status: Online</span>
                        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Latency: 24ms</span>
                    </div>
                    <div>CampusFlow AI // Urban Laboratory Protocol v2.5</div>
                </footer>
            </main>

            {/* Bottom Section - Floating Mic and Quick Actions */}
            <div className="fixed bottom-0 right-0 left-0 lg:left-[260px] flex flex-col items-center pointer-events-none z-50 pb-8">
                <div className="flex gap-3 mb-6 pointer-events-auto">
                    <QuickActionChip label="Navigate to Lab" />
                    <QuickActionChip label="Check Shuttle" />
                    <QuickActionChip label="Avoid Crowds" />
                </div>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsVoiceHUDOpen(true)}
                    className="w-16 h-16 rounded-full bg-primary shadow-[0_0_30px_rgba(99,102,241,0.6)] flex items-center justify-center pointer-events-auto text-white"
                >
                    <div className="absolute inset-0 rounded-full border border-white/20 animate-ping opacity-40"></div>
                    <Mic size={28} />
                </motion.button>
            </div>
        </div>
    );
};

const QuickActionChip = ({ label }) => (
    <button className="glass-panel px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-primary/20 hover:border-primary/50 transition-all border-white/5 bg-surface-light text-gray-300 pointer-events-auto">
        {label}
    </button>
);

export default App;
