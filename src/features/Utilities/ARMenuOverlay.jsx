import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Info, Heart, ShoppingBag, Star, Zap } from 'lucide-react';

const ARMenuOverlay = ({ onClose }) => {
    const menuItems = [
        { id: 1, name: 'Paneer Tikka Bowl', price: '₹120', wait: '8m', nutrition: 'High Protein', rating: 4.8, x: '20%', y: '30%' },
        { id: 2, name: 'Chicken Biryani', price: '₹150', wait: '15m', nutrition: 'Balanced', rating: 4.9, x: '60%', y: '40%' },
        { id: 3, name: 'Crispy Corn', price: '₹80', wait: '5m', nutrition: 'Snack', rating: 4.5, x: '35%', y: '65%' },
    ];

    return (
        <div className="absolute inset-0 z-50 bg-black overflow-hidden flex flex-col font-sans">
            {/* Simulated Camera Background (SRM Campus View) */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-70"
                style={{ backgroundImage: 'url("/assets/campus/campus_main.png")' }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80"></div>

                {/* Simulated AR Scan Effect */}
                <motion.div
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute h-0.5 left-0 right-0 bg-accent/30 shadow-[0_0_15px_rgba(236,72,153,0.5)] z-10"
                />
            </div>

            {/* Header HUD */}
            <div className="relative z-20 p-6 flex justify-between items-start">
                <div className="flex flex-col">
                    <h2 className="text-xl font-display font-bold text-glow text-accent flex items-center gap-2">
                        <Zap size={18} className="animate-pulse" /> AR Menu Vision
                    </h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">SRM EC // Canteen Module v1.2</p>
                </div>
                <button
                    onClick={onClose}
                    className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md border border-white/10 transition-all"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Floating Food Cards (AR Elements) */}
            <div className="flex-1 relative z-20 pointer-events-none">
                <AnimatePresence>
                    {menuItems.map((item) => (
                        <motion.div
                            key={item.id}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: item.id * 0.2, type: "spring" }}
                            className="absolute pointer-events-auto"
                            style={{ left: item.x, top: item.y }}
                        >
                            <div className="glass-panel p-4 min-w-[180px] border-accent/30 bg-black/60 shadow-[0_0_30px_rgba(236,72,153,0.1)] group hover:scale-105 transition-transform cursor-pointer">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="px-2 py-0.5 bg-accent/20 rounded text-[8px] font-bold text-accent uppercase tracking-tighter flex items-center gap-1">
                                        <Heart size={8} /> {item.nutrition}
                                    </div>
                                    <div className="flex items-center gap-1 text-[10px] font-bold text-yellow-500">
                                        <Star size={10} fill="currentColor" /> {item.rating}
                                    </div>
                                </div>
                                <h4 className="text-xs font-display uppercase tracking-widest mb-1 group-hover:text-glow transition-all">{item.name}</h4>
                                <p className="text-lg font-bold text-white mb-3">{item.price}</p>

                                <div className="pt-3 border-t border-white/5 flex justify-between items-center">
                                    <div className="flex items-center gap-1.5">
                                        <Clock size={12} className="text-gray-500" />
                                        <span className="text-[10px] font-bold text-gray-500 uppercase">{item.wait} wait</span>
                                    </div>
                                    <button className="p-1.5 bg-accent/20 rounded-lg text-accent hover:bg-accent hover:text-white transition-all">
                                        <ShoppingBag size={14} />
                                    </button>
                                </div>
                            </div>

                            {/* Connecting Line to "Real World" */}
                            <div className="w-[1px] h-12 bg-gradient-to-b from-accent/50 to-transparent mx-auto"></div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Footer Summary */}
            <div className="relative z-20 p-8">
                <div className="glass-panel p-6 border-white/5 bg-black/60 backdrop-blur-2xl flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-6">
                        <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Items Selected</span>
                            <span className="text-xl font-display text-white">0</span>
                        </div>
                        <div className="w-[1px] h-8 bg-white/10 hidden md:block"></div>
                        <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Estimated Ready Time</span>
                            <span className="text-xl font-display text-accent">T+18m</span>
                        </div>
                    </div>

                    <button className="w-full md:w-auto bg-accent py-4 px-10 rounded-xl text-xs font-display tracking-[0.3em] uppercase transition-all hover:scale-[1.05] hover:shadow-[0_0_30px_rgba(236,72,153,0.4)] flex items-center justify-center gap-3">
                        Proceed to Secure Checkout <ArrowRight size={18} />
                    </button>
                </div>
            </div>

            {/* Decorative Corner Accents */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
        </div>
    );
};

export default ARMenuOverlay;
