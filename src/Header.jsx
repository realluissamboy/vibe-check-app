const Header = ({ dateTime, weather, loading, locationName, timezone, isSearching, setIsSearching, searchQuery, setSearchQuery, handleSearch }) => {



    const getWeatherIcon = (code) => {
        // WMO Weather interpretation codes (https://open-meteo.com/en/docs)
        if (code === 0) return '☀️';
        if (code >= 1 && code <= 3) return '⛅';
        if (code >= 45 && code <= 48) return '🌫️';
        if (code >= 51 && code <= 67) return '🌧️';
        if (code >= 71 && code <= 77) return '❄️';
        if (code >= 80 && code <= 82) return '🌧️';
        if (code >= 95 && code <= 99) return '⛈️';
        return '🌡️';
    };

    return (
        <div className="flex flex-col items-center gap-2 z-50 mb-4 w-full max-w-2xl">
            <div className="flex justify-between w-full items-start">
                {/* Date & Time */}
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-2 text-white/90 shadow-lg text-sm md:text-base font-medium">
                    {dateTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: timezone })}
                    <span className="mx-2">•</span>
                    {dateTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: timezone })}
                </div>

                {/* Weather & Location Control */}
                <div className="flex items-center gap-2">
                    {isSearching ? (
                        <form onSubmit={handleSearch} className="flex bg-white/10 backdrop-blur-md rounded-lg border border-white/20 overflow-hidden">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="City..."
                                className="bg-transparent text-white px-3 py-2 outline-none w-32 text-sm placeholder-white/50"
                                autoFocus
                            />
                            <button type="submit" className="px-3 bg-white/10 hover:bg-white/20 text-white transition-colors">
                                🔍
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsSearching(false)}
                                className="px-2 text-white/70 hover:text-white"
                            >
                                ✕
                            </button>
                        </form>
                    ) : (
                        <div
                            onClick={() => setIsSearching(true)}
                            className="group cursor-pointer bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-4 py-2 text-white/90 shadow-lg text-sm md:text-base font-medium transition-all hover:bg-white/20 flex items-center gap-2"
                        >
                            {loading ? (
                                <span className="animate-pulse">Loading...</span>
                            ) : weather ? (
                                <>
                                    <div className="flex items-center gap-1">
                                        <span className="text-xl">{getWeatherIcon(weather.code)}</span>
                                        <span>{weather.temp}°F</span>
                                    </div>
                                    <span className="text-white/50 text-xs ml-1 border-l border-white/30 pl-2">
                                        {locationName}
                                    </span>
                                </>
                            ) : (
                                <span>🚀 Vibe Check</span>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

};

export default Header;
