import { useState, useEffect } from 'react';

const SportsWidget = () => {
    // Mock Data for "Live" Games
    const games = [
        { id: 1, league: 'NBA', home: 'Lakers', away: 'Warriors', score: '102 - 98', time: '4th Qtr 2:30' },
        { id: 2, league: 'NFL', home: 'Chiefs', away: 'Bills', score: '24 - 21', time: 'Final' },
        { id: 3, league: 'MLB', home: 'Yankees', away: 'Red Sox', score: '5 - 3', time: 'Top 7th' },
        { id: 4, league: 'Premier League', home: 'Arsenal', away: 'Liverpool', score: '1 - 1', time: 'HALF' },
    ];

    return (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-6 h-full flex flex-col">
            <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-2">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    🏀 SportsCenter
                </h2>
                <span className="text-xs font-mono text-red-400 animate-pulse uppercase">● Live</span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
                {games.map((game) => (
                    <div key={game.id} className="bg-black/20 rounded-lg p-3 hover:bg-black/30 transition-colors cursor-pointer group">
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-bold text-white/50">{game.league}</span>
                            <span className="text-xs font-mono text-green-400">{game.time}</span>
                        </div>

                        <div className="flex justify-between items-center text-white">
                            <div className="flex flex-col">
                                <span className="font-semibold">{game.away}</span>
                                <span className="font-semibold">{game.home}</span>
                            </div>
                            <div className="text-lg font-bold tracking-widest bg-white/5 px-2 py-1 rounded">
                                {game.score}
                            </div>
                        </div>
                    </div>
                ))}

                {/* Mocking a "View All" link */}
                <div className="text-center pt-2">
                    <a href="#" className="text-xs text-white/60 hover:text-white underline decoration-white/30">View Full Schedule</a>
                </div>
            </div>
        </div>
    );
};

export default SportsWidget;
