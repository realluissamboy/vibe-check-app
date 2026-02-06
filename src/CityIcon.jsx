import cityNyc from './assets/city_nyc.png';
import cityLa from './assets/city_la.png';
import cityTokyo from './assets/city_tokyo.png';
import cityDefault from './assets/city_default.png';

const CityIcon = ({ city }) => {
    const getCityIcon = (cityName) => {
        const lowerCity = (cityName || '').toLowerCase();
        if (lowerCity.includes('new york') || lowerCity.includes('nyc')) return cityNyc;
        if (lowerCity.includes('los angeles') || lowerCity.includes('la') || lowerCity.includes('hollywood')) return cityLa;
        if (lowerCity.includes('tokyo')) return cityTokyo;
        return cityDefault;
    };

    return (
        <div className="mt-8 transition-all duration-500 animate-fade-in hover:scale-105">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-3xl shadow-2xl">
                <img
                    src={getCityIcon(city)}
                    alt={city}
                    className="w-48 h-48 object-contain drop-shadow-2xl"
                />
            </div>
        </div>
    );
};

export default CityIcon;
