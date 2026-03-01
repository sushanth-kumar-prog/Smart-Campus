import React from 'react';
import CampusMap from '../maps/CampusMap'; // placeholder map component
import DashboardKPIs from '../../pages/DashboardKPIs'; // placeholder KPI component

/**
 * Central visualization canvas that switches content based on the active tab.
 * It provides the main map/visual area for each feature.
 */
const MainCanvas = ({ activeTab }) => {
    switch (activeTab) {
        case 'dashboard':
            return (
                <div className="flex-1 p-4 space-y-6">
                    <DashboardKPIs />
                    <CampusMap />
                </div>
            );
        case 'mobility':
        case 'utilities':
        case 'twin':
        case 'simulator':
            return (
                <div className="flex-1 p-4">
                    {/* Placeholder for feature-specific visualizations */}
                    <h2 className="text-xl font-display text-gray-200">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} View (Coming Soon)</h2>
                </div>
            );
        default:
            return null;
    }
};

export default MainCanvas;
