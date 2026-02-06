import { useState, useEffect } from 'react'
import Header from './Header'
import CityIcon from './CityIcon'
import SportsWidget from './SportsWidget'
import PortalHeader from './PortalHeader'

function App() {
  // Vibe Check State
  const [mood, setMood] = useState(50)
  const [advice, setAdvice] = useState('')

  // Header/Weather State (Lifted from Header.jsx)
  const [dateTime, setDateTime] = useState(new Date());
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [locationName, setLocationName] = useState('My Location');
  const [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Time update effect
  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchWeather = async (lat, lon, tz) => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=${encodeURIComponent(tz)}`
      );
      const data = await response.json();
      setWeather({
        temp: Math.round(data.current.temperature_2m),
        code: data.current.weather_code,
      });
      setTimezone(tz);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch weather:", error);
      setLoading(false);
    }
  };

  // Initial Location Fetch
  useEffect(() => {
    if (!navigator.geolocation) {
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        // We stick with local timezone for initial load
        fetchWeather(latitude, longitude, Intl.DateTimeFormat().resolvedOptions().timeZone);
      },
      (error) => {
        console.error("Geolocation error:", error);
        setLoading(false);
      }
    );
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      setLoading(true);
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery)}&count=1&language=en&format=json`
      );
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        const { latitude, longitude, name, timezone } = data.results[0];
        setLocationName(name);
        fetchWeather(latitude, longitude, timezone);
        setIsSearching(false);
        setSearchQuery('');
      } else {
        alert("Location not found");
        setLoading(false);
      }
    } catch (error) {
      console.error("Geocoding error:", error);
      setLoading(false);
    }
  };

  const generateAdvice = () => {
    let category
    let adviceOptions = []

    if (mood >= 0 && mood <= 20) {
      // Frustrated
      category = 'frustrated'
      adviceOptions = [
        "Take a deep breath. Your code isn't broken, you just haven't found the bug yet.",
        "Remember: Stack Overflow has seen this error before. You're not alone!",
        "When in doubt, console.log() everything. It's debugging, not procrastination.",
        "The bug you're looking for is probably a typo. It's always a typo.",
        "Coffee break time! Your future self will thank you for the fresh perspective."
      ]
    } else if (mood >= 21 && mood <= 40) {
      // Stressed
      category = 'stressed'
      adviceOptions = [
        "One function at a time. You've got this!",
        "Copy-paste from Stack Overflow is valid. Just make sure you understand it.",
        "Git commit often. Your past self is your best documentation.",
        "The best code is code that works. Perfect can wait.",
        "Remember: 'It works on my machine' is a valid excuse until production."
      ]
    } else if (mood >= 41 && mood <= 60) {
      // Neutral
      category = 'neutral'
      adviceOptions = [
        "Time to refactor? Maybe. But does it work? Yes? Ship it!",
        "Comments are for future you who forgot why this code exists.",
        "Naming variables is hard. 'data' and 'stuff' are perfectly valid names.",
        "DRY (Don't Repeat Yourself) is a suggestion, not a law.",
        "Premature optimization is the root of all evil. But so is premature pessimization."
      ]
    } else if (mood >= 61 && mood <= 80) {
      // Good
      category = 'good'
      adviceOptions = [
        "You're in the zone! Time to tackle that feature you've been putting off.",
        "Great vibes! Perfect time to write some tests. Future you will be grateful.",
        "Feeling good? Share your knowledge! Write a blog post or help a colleague.",
        "This is the perfect mood to refactor that one function you've been avoiding.",
        "High energy = perfect time to learn something new. Try that new framework!"
      ]
    } else {
      // Excellent (81-100)
      category = 'excellent'
      adviceOptions = [
        "You're unstoppable! Time to build that side project you've been dreaming about.",
        "Excellent vibes! This is when breakthrough moments happen. Keep coding!",
        "You're on fire! Perfect time to mentor someone or contribute to open source.",
        "With vibes this good, you could probably fix that legacy codebase single-handedly.",
        "Legendary mood! Time to write that elegant solution you've been envisioning."
      ]
    }

    const randomAdvice = adviceOptions[Math.floor(Math.random() * adviceOptions.length)]
    setAdvice(randomAdvice)
  }

  const getMoodLabel = () => {
    if (mood >= 0 && mood <= 20) return '😤 Frustrated'
    if (mood >= 21 && mood <= 40) return '😰 Stressed'
    if (mood >= 41 && mood <= 60) return '😐 Neutral'
    if (mood >= 61 && mood <= 80) return '😊 Good'
    return '🔥 Excellent'
  }

  const getMoodColor = () => {
    if (mood >= 0 && mood <= 20) return { start: '#ef4444', end: '#f97316' } // red-500 to orange-500
    if (mood >= 21 && mood <= 40) return { start: '#f97316', end: '#eab308' } // orange-500 to yellow-500
    if (mood >= 41 && mood <= 60) return { start: '#9ca3af', end: '#6b7280' } // gray-400 to gray-500
    if (mood >= 61 && mood <= 80) return { start: '#4ade80', end: '#22c55e' } // green-400 to green-500
    return { start: '#a855f7', end: '#ec4899' } // purple-500 to pink-500
  }

  const getMoodLabelColor = () => {
    if (mood >= 0 && mood <= 20) return 'text-red-400'
    if (mood >= 21 && mood <= 40) return 'text-orange-400'
    if (mood >= 41 && mood <= 60) return 'text-gray-400'
    if (mood >= 61 && mood <= 80) return 'text-green-400'
    return 'text-purple-400'
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex flex-col font-sans overflow-hidden">

      {/* 1. Global Navigation Portal */}
      <PortalHeader />

      {/* 2. Dashboard Grid */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

          {/* Column 1: Weather & Widgets */}
          <div className="lg:col-span-1 space-y-6">
            {/* Weather Widget */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-6">
              <h2 className="text-white/70 font-semibold mb-4 uppercase tracking-wider text-sm">Local Weather</h2>
              <Header
                dateTime={dateTime}
                weather={weather}
                loading={loading}
                locationName={locationName}
                timezone={timezone}
                isSearching={isSearching}
                setIsSearching={setIsSearching}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                handleSearch={handleSearch}
              />
            </div>

            {/* City Icon (Moved here effectively as a 'Place' widget) */}
            <div className="flex justify-center items-center py-8">
              <CityIcon city={locationName} />
            </div>
          </div>

          {/* Column 2: Vibe Check (Middle, Hero) */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 h-full">
              <h1 className="text-3xl md:text-5xl font-bold text-center text-white mb-2">
                Vibe Check
              </h1>
              <p className="text-center text-white/80 mb-8 text-lg">
                How's your mood?
              </p>

              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-white font-semibold">Level</span>
                  <span className={`text-2xl font-bold ${getMoodLabelColor()}`}>
                    {getMoodLabel()}
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={mood}
                  onChange={(e) => setMood(Number(e.target.value))}
                  className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, ${getMoodColor().start} 0%, ${getMoodColor().end} ${mood}%, #374151 ${mood}%, #374151 100%)`
                  }}
                />

                <div className="flex justify-between text-white/60 text-sm mt-2">
                  <span>0</span>
                  <span className="font-semibold text-white">{mood}</span>
                  <span>100</span>
                </div>
              </div>

              <button
                onClick={generateAdvice}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl mb-6"
              >
                Generate ✨
              </button>

              {advice && (
                <div className="mt-6 p-4 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30 animate-fade-in">
                  <p className="text-white text-lg leading-relaxed text-center">
                    {advice}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Column 3: Sports & Info */}
          <div className="lg:col-span-1 space-y-6">
            <SportsWidget />

            {/* Placeholder for future widgets like Stocks or News */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[150px] flex items-center justify-center text-white/30 italic">
              More widgets coming soon...
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

export default App
