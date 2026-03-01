// DigitalTwinEngine.jsx
// Placeholder component for Digital Twin Simulation Engine.
// Provides a simple UI to start a simulation and display mock results.

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RefreshCw } from 'lucide-react';

const mockRunSimulation = () => {
    // Simulate a short delay and return mock data.
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                durationMs: 850,
                result: 'Simulation completed: 42% crowd density, 3% utility strain.'
            });
        }, 1500);
    });
};

export default function DigitalTwinEngine() {
    const [running, setRunning] = useState(false);
    const [output, setOutput] = useState(null);

    const handleRun = async () => {
        setRunning(true);
        const res = await mockRunSimulation();
        setOutput(res);
        setRunning(false);
    };

    return (
        <div className="p-6 glass-panel border-l-4 border-l-primary">
            <h3 className="font-display text-lg uppercase mb-4 flex items-center gap-2">
                Digital Twin Simulation Engine
            </h3>
            <button
                onClick={handleRun}
                disabled={running}
                className="flex items-center gap-2 px-4 py-2 bg-primary/20 hover:bg-primary/30 rounded-xl transition"
            >
                {running ? <RefreshCw className="animate-spin" size={16} /> : <Play size={16} />}
                {running ? 'Running...' : 'Run Simulation'}
            </button>
            <AnimatePresence>
                {output && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-4 p-4 bg-white/5 rounded-xl"
                    >
                        <p className="text-sm">{output.result}</p>
                        <p className="text-xs text-gray-400">took {output.durationMs}ms</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
