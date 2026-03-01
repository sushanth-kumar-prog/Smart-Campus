/**
 * RouteOptimizer.js (Mock)
 * Implements Congestion-Aware Dijkstra Logic.
 * Cost = Distance + (Congestion_Score * Penalty)
 */

export const calculateOptimalRoute = (startNode, endNode, congestionData) => {
    const CONGESTION_PENALTY = 0.5; // Weighting for congestion relative to distance

    // Simulating path computation
    const baseDistance = 450; // meters
    const avgCongestion = congestionData.reduce((acc, curr) => acc + curr.score, 0) / congestionData.length;

    const congestionImpact = avgCongestion * CONGESTION_PENALTY;
    const estimatedTime = (baseDistance / 1.4) + (congestionImpact * 2); // 1.4m/s walking speed + delay

    return {
        path: [startNode, 'Hub_Alpha', endNode],
        distance: baseDistance,
        eta: Math.round(estimatedTime / 60) + ' mins',
        congestionExposure: Math.round(avgCongestion),
        safetyScore: 100 - (avgCongestion / 2),
        alternatives: [
            { name: 'Avoid Crowds Path', eta: Math.round((estimatedTime + 120) / 60) + ' mins', score: 95 }
        ]
    };
};
