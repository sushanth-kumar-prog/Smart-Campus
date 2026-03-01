import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map as MapIcon, Zap, Activity, Settings, ShieldAlert } from 'lucide-react';

const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'mobility', label: 'Mobility Intelligence', icon: <MapIcon size={20} /> },
    { id: 'utilities', label: 'Utility Optimization', icon: <Zap size={20} /> },
    { id: 'twin', label: 'Digital Twin', icon: <Activity size={20} /> },
    { id: 'simulator', label: 'Scenario Simulator', icon: <Settings size={20} /> },
    { id: 'emergency', label: 'Emergency Mode', icon: <ShieldAlert size={20} /> },
];

const LeftNav = ({ isEmergencyActive }) => {
    return (
        <aside className="w-64 bg-[#0F172A] text-gray-300 flex flex-col fixed h-full z-20">
            <div className="p-6 text-2xl font-display font-bold text-white">
                CAMPUSFLOW <span className="text-electric">AI</span>
            </div>
            <nav className="flex-1 px-4 space-y-2">
                {navItems.map(item => (
                    <NavLink
                        key={item.id}
                        to={`/${item.id}`}
                        className={({ isActive }) =>
                            `flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-electric/10 text-electric border border-electric' : 'hover:bg-white/5'} `
                        }
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="p-4 border-t border-white/5">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs">Edge Node</span>
                    <span className="w-3 h-3 rounded-full bg-green-500" title="Online"></span>
                </div>
                <div className="flex items-center justify-between text-xs">
                    <span>Latency</span>
                    <span>24ms</span>
                </div>
                <div className="mt-4 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-sm">AU</div>
                    <div className="text-sm">Admin</div>
                </div>
            </div>
        </aside>
    );
};

export default LeftNav;
