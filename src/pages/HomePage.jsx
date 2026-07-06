import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useHotels, useSearch } from '../hooks/useHotels';
import HotelCard from '../components/HotelCard';
import Spinner from '../components/Spinner';

const FAVORITES_KEY = 'hotel_favorites';

const HomePage = () => {
  const { hotels, loading, error } = useHotels();
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [minRating, setMinRating] = useState(0);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

  const toggleFavorite = (id) => {
    const updated = favorites.includes(id)
      ? favorites.filter((fid) => fid !== id)
      : [...favorites, id];
    setFavorites(updated);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  };

  const handleSearch = () => {
    setSearchQuery(inputValue);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const filteredHotels = useSearch(hotels, searchQuery, minPrice, maxPrice, minRating);
  const maxHotelPrice = Math.max(...hotels.map((h) => h.price), 1000);

  return (
    <div className="min-h-screen bg-[#f9f8f6]">
      <div className="relative h-[88vh] min-h-[560px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1920')",
          }}
        />
        <div className="absolute inset-0 bg-gray-900/60" />

        <div className="relative h-full flex flex-col justify-end pb-28 px-6 sm:px-10 lg:px-16">
          <p className="text-xs font-semibold tracking-[0.25em] text-gold-400 uppercase mb-4">
            Handpicked &nbsp;·&nbsp; Elegant &nbsp;·&nbsp; Unforgettable
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-2">
            Discover stays that feel
          </h1>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold italic text-gold-400 leading-tight mb-6">
            crafted just for you.
          </h1>
          <p className="text-white/80 text-base sm:text-lg max-w-md leading-relaxed">
            Curated hotels, honest prices, and effortless booking — the way travel was meant to be.
          </p>
        </div>

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-4xl px-4 sm:px-6 z-10">
          <div className="bg-white rounded-full shadow-2xl flex items-center pr-2 py-2 pl-6 gap-3">
            <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search hotels by name or city..."
              className="flex-1 text-gray-700 placeholder-gray-400 text-sm bg-transparent focus:outline-none"
            />

            {inputValue && (
              <button
                onClick={() => { setInputValue(''); setSearchQuery(''); }}
                className="p-1 hover:bg-gray-100 rounded-full"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}

            <div className="h-6 w-px bg-gray-200 mx-1" />

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full transition-colors ${
                showFilters ? 'text-gold-600 bg-gold-50' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            <button
              onClick={handleSearch}
              className="bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors flex-shrink-0"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {showFilters && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-20 mb-0">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Min Price: ${minPrice}
              </label>
              <input
                type="range" min={0} max={maxHotelPrice} value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Max Price: ${maxPrice}
              </label>
              <input
                type="range" min={0} max={maxHotelPrice} value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Min Rating: {minRating}+
              </label>
              <input
                type="range" min={0} max={5} step={0.5} value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
          </div>
        </div>
      )}

      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${showFilters ? 'pt-8 pb-16' : 'pt-24 pb-16'}`}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-gold-500 uppercase mb-1">
              Our Collection
            </p>
            <h2 className="text-2xl font-bold text-gray-900">
              {searchQuery ? `Results for "${searchQuery}"` : 'Handpicked Hotels'}
            </h2>
          </div>
          <span className="text-sm text-gray-500">
            {loading ? '...' : `${filteredHotels.length} properties`}
          </span>
        </div>

        {loading ? (
          <Spinner />
        ) : error ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
            <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <X className="w-7 h-7 text-red-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Something went wrong</h3>
            <p className="text-gray-500 text-sm">{error}</p>
          </div>
        ) : filteredHotels.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-7 h-7 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">No hotels found</h3>
            <p className="text-gray-500 text-sm mb-5">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setInputValue(''); setSearchQuery('');
                setMinPrice(0); setMaxPrice(10000); setMinRating(0);
              }}
              className="text-sm text-gold-600 hover:text-gold-700 font-medium"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHotels.map((hotel) => (
              <HotelCard
                key={hotel.id}
                hotel={hotel}
                isFavorite={favorites.includes(hotel.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;