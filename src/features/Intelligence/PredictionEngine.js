/**
 * PredictionEngine.js (Mock)
 * Simulates an edge-inference GRU model for campus congestion.
 */

export const ZONES = [
    { id: 'zone_lib', name: 'Main Library', baseDensity: 45 },
    { id: 'zone_sci', name: 'Science Block', baseDensity: 30 },
    { id: 'zone_caf', name: 'Student Canteen', baseDensity: 65 },
    { id: 'zone_gate', name: 'North Gate', baseDensity: 20 },
    { id: 'zone_hostel', name: 'Hostel Block', baseDensity: 40 },
];

// Enhanced factors from AI Design Prompts
const getScheduleFactor = () => {
    const hour = new Date().getHours();
    return (hour >= 8 && hour <= 10) || (hour >= 16 && hour <= 18) ? 1.4 : 1.0;
};

const getWeatherFactor = () => 'clear' === 'rainy' ? 1.25 : 1.0; // Mock

export const predictCongestion = (minutesAhead = 15) => {
    const schedMult = getScheduleFactor();
    const weatherMult = getWeatherFactor();

    return ZONES.map(zone => {
        const hour = new Date().getHours();
        const isPeak = hour >= 12 && hour <= 14;

        let predictedDensity = (zone.baseDensity * schedMult * weatherMult) + (Math.random() * 20 - 10);

        if (isPeak && zone.id === 'zone_caf') {
            predictedDensity += 30; // Lunch peak
        }

        const spikeProb = predictedDensity > 75 ? Math.random() * 0.4 + 0.6 : Math.random() * 0.3;

        return {
            ...zone,
            score: Math.min(100, Math.max(0, predictedDensity + (minutesAhead * 0.5))),
            label: predictedDensity > 70 ? 'High' : predictedDensity > 40 ? 'Medium' : 'Low',
            spikeProbability: spikeProb,
            lastInference: Date.now(),
            node: 'SEC-01-AMD'
        };
    });
};

export const getLatencyMetrics = () => ({
    inferenceTime: Math.random() * 15 + 35, // 35-50ms target
    memoryUsage: '4.2MB',
    optimization: 'INT8 Quantized (XNNPACK)'
});
