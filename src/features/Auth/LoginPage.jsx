import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import Aurora from './Aurora';

const LoginPage = ({ onLogin }) => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock authentication
        if (credentials.username && credentials.password) {
            onLogin();
        }
    };

    return (
        <div className="relative w-full h-screen bg-[#020205] overflow-hidden flex items-center justify-center font-sans">
            {/* Background Shader Component */}
            <div className="absolute inset-0 opacity-40">
                <Aurora
                    colorStops={['#6366f1', '#a855f7', '#ec4899']}
                    amplitude={1.2}
                    speed={0.5}
                />
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none"></div>

            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 w-full max-w-md px-4"
            >
                <div className="glass-panel p-8 md:p-12 border-white/10 shadow-[0_0_100px_rgba(99,102,241,0.1)] backdrop-blur-2xl">
                    <div className="flex flex-col items-center mb-10 text-center">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-primary to-accent p-0.5 mb-6 neon-border group">
                            <div className="w-full h-full bg-[#0a0a1a] rounded-2xl flex items-center justify-center transition-all group-hover:scale-95">
                                <ShieldCheck size={40} className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
                            </div>
                        </div>
                        <h1 className="text-3xl font-display uppercase tracking-[0.3em] text-glow mb-2">CampusFlow</h1>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Urban Intelligence Protocol v2.5</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Identity Access</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-glow transition-all">
                                    <User size={18} />
                                </div>
                                <input
                                    type="text"
                                    required
                                    placeholder="NODE_ID_OR_NAME"
                                    className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-primary/50 rounded-xl py-4 pl-12 pr-4 text-xs font-display tracking-widest text-white transition-all outline-none"
                                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Security Key</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-glow transition-all">
                                    <Lock size={18} />
                                </div>
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••••••"
                                    className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-accent/50 rounded-xl py-4 pl-12 pr-4 text-xs font-display tracking-widest text-white transition-all outline-none"
                                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-primary to-accent py-4 rounded-xl text-xs font-display tracking-[0.3em] uppercase transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] flex items-center justify-center gap-3 group px-4"
                        >
                            Establish Link <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/5 pt-8">
                        <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">Authorized Personnel Only</p>
                        <div className="flex gap-6">
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                                <span className="text-[8px] text-gray-500 uppercase font-bold">Edge Status: Optimal</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                                <span className="text-[8px] text-gray-500 uppercase font-bold">Enc: AES-256-GCM</span>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Decorative Corner Accents */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 blur-[120px] rounded-full"></div>
        </div>
    );
};

export default LoginPage;
