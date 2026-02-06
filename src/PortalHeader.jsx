import { useState } from 'react';

const PortalHeader = () => {
    const navItems = [
        { label: 'Mail', icon: '📧', active: false },
        { label: 'News', icon: '📰', active: false },
        { label: 'Sports', icon: '🏀', active: true },
        { label: 'Stocks', icon: '📈', active: false },
        { label: 'Chat', icon: '💬', active: false },
    ];

    return (
        <div className="w-full bg-white/5 backdrop-blur-sm border-b border-white/10 px-6 py-3 flex items-center justify-between z-50">
            {/* Branding */}
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                    V
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                    VibePortal
                </span>
            </div>

            {/* Mock Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
                <div className="relative w-full group">
                    <input
                        type="text"
                        placeholder="Search the web..."
                        className="w-full bg-black/20 border border-white/10 text-white rounded-full px-4 py-2 pl-10 focus:outline-none focus:bg-black/30 focus:border-white/30 transition-all text-sm"
                    />
                    <span className="absolute left-3 top-2.5 text-white/40 group-focus-within:text-white/80 transition-colors">
                        🔍
                    </span>
                </div>
            </div>

            {/* Navigation Icons */}
            <div className="flex items-center gap-1 md:gap-4">
                {navItems.map((item) => (
                    <button
                        key={item.label}
                        className={`flex flex-col items-center justify-center px-2 py-1 rounded-lg transition-all ${item.active
                                ? 'bg-white/10 text-white shadow-inner'
                                : 'text-white/60 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        <span className="text-lg md:text-xl mb-0.5">{item.icon}</span>
                        <span className="text-[10px] uppercase font-medium tracking-wide hidden md:block">
                            {item.label}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default PortalHeader;
