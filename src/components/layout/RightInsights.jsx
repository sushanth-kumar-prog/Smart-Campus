import React from 'react';
/**
 * RightInsights panel displays contextual AI predictions, alerts, and actions
 * based on the currently active tab.
 */
const RightInsights = ({ activeTab }) => {
    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="p-4 space-y-4">
                        <h3 className="text-sm font-display text-gray-400 uppercase">AI Predictions</h3>
                        <div className="glass-panel p-3 border border-electric/20">
                            <p className="text-xs text-electric">Overall congestion likely to rise 12% in next 15 mins.</p>
                        </div>
                        <h3 className="text-sm font-display text-gray-400 uppercase mt-4">Recommended Actions</h3>
                        <ul className="list-disc list-inside text-xs text-gray-300">
                            <li>Redirect foot traffic from Zone A to Zone B.</li>
                            <li>Increase shuttle frequency on Route 3.</li>
                        </ul>
                    </div>
                );
            case 'mobility':
                return (
                    <div className="p-4">
                        <h3 className="text-sm font-display text-gray-400 uppercase">Mobility Insights</h3>
                        <p className="text-xs text-electric">Peak hour congestion expected at 5 PM.</p>
                    </div>
                );
            case 'utilities':
                return (
                    <div className="p-4">
                        <h3 className="text-sm font-display text-gray-400 uppercase">Utility Alerts</h3>
                        <p className="text-xs text-emerald-400">3 waste bins nearing capacity.</p>
                    </div>
                );
            case 'twin':
                return (
                    <div className="p-4">
                        <h3 className="text-sm font-display text-gray-400 uppercase">Digital Twin Metrics</h3>
                        <p className="text-xs text-gray-300">Utilization 78%, stress index moderate.</p>
                    </div>
                );
            case 'simulator':
                return (
                    <div className="p-4">
                        <h3 className="text-sm font-display text-gray-400 uppercase">Simulation Results</h3>
                        <p className="text-xs text-amber-400">Projected crowd surge 30% near Auditorium.</p>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <aside className="w-80 bg-[#0F172A] text-gray-100 border-l border-gray-700 p-4 overflow-y-auto">
            {renderContent()}
        </aside>
    );
};

export default RightInsights;
