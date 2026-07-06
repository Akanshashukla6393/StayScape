import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowLeft, Trash2 } from 'lucide-react';
import HotelCard from '../components/HotelCard';
import Spinner from '../components/Spinner';
import { useHotels } from '../hooks/useHotels';

const FAVORITES_KEY = 'hotel_favorites';

const FavoritesPage = () => {
  const { hotels, loading } = useHotels();
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [favoriteHotels, setFavoriteHotels] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) setFavoriteIds(JSON.parse(stored));
  }, []);

  useEffect(() => {
    if (hotels.length > 0 && favoriteIds.length > 0) {
      setFavoriteHotels(hotels.filter((h) => favoriteIds.includes(h.id)));
    }
  }, [hotels, favoriteIds]);

  const toggleFavorite = (id) => {
    const updated = favoriteIds.filter((fid) => fid !== id);
    setFavoriteIds(updated);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    setFavoriteHotels((prev) => prev.filter((h) => h.id !== id));
  };

  const clearAllFavorites = () => {
    setFavoriteIds([]);
    setFavoriteHotels([]);
    localStorage.removeItem(FAVORITES_KEY);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f9f8f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Spinner />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f8f6]">
      <div className="bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <Heart className="w-7 h-7 fill-current text-gold-400" />
            <h1 className="text-3xl font-bold">Saved Hotels</h1>
          </div>
          <p className="text-gray-400 text-sm">
            {favoriteHotels.length} {favoriteHotels.length === 1 ? 'property' : 'properties'} saved
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {favoriteHotels.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-gray-300" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">No saved hotels yet</h2>
            <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">
              Click the heart icon on any hotel to save it here for later.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-medium rounded-full hover:bg-gold-600 transition-colors text-sm"
            >
              Explore Hotels
            </Link>
          </div>
        ) : (
          <>
            <div className="flex justify-end mb-6">
              <button
                onClick={clearAllFavorites}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteHotels.map((hotel) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                  isFavorite={true}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;