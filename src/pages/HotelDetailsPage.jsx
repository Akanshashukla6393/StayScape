import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  MapPin,
  Star,
  Heart,
  Share2,
  ArrowLeft,
  Check,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Waves,
  Utensils,
  Clock,
  Shield,
  X
} from 'lucide-react';
import { useHotel } from '../hooks/useHotels';
import Spinner from '../components/Spinner';

const FAVORITES_KEY = 'hotel_favorites';

const amenityIcons = {
  wifi: <Wifi className="w-5 h-5" />,
  parking: <Car className="w-5 h-5" />,
  breakfast: <Coffee className="w-5 h-5" />,
  gym: <Dumbbell className="w-5 h-5" />,
  pool: <Waves className="w-5 h-5" />,
  restaurant: <Utensils className="w-5 h-5" />,
  '24-hour service': <Clock className="w-5 h-5" />,
  security: <Shield className="w-5 h-5" />,
};

const defaultAmenities = ['wifi', 'parking', 'breakfast', 'pool', 'gym', '24-hour service'];

const HotelDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hotel, loading, error } = useHotel(Number(id));
  const [favorites, setFavorites] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

  const toggleFavorite = () => {
    if (!hotel) return;
    const updated = favorites.includes(hotel.id)
      ? favorites.filter((fid) => fid !== hotel.id)
      : [...favorites, hotel.id];
    setFavorites(updated);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f9f8f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Spinner />
        </div>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="min-h-screen bg-[#f9f8f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <X className="w-8 h-8 text-red-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Hotel not found</h2>
            <p className="text-gray-500 mb-6">{error || 'The hotel you are looking for does not exist.'}</p>
            <Link to="/" className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-700 font-medium">
              <ArrowLeft className="w-4 h-4" /> Back to home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isFavorite = favorites.includes(hotel.id);
  const amenities = hotel.amenities?.length > 0 ? hotel.amenities : defaultAmenities;

  return (
    <div className="min-h-screen bg-[#f9f8f6]">
      <div className="bg-white border-b border-gray-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to results
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-lg mb-8">
              <img
                src={hotel.image || 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1200'}
                alt={hotel.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1200';
                }}
              />
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={toggleFavorite}
                  className={`p-3 rounded-full transition-all ${
                    isFavorite ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-600 hover:bg-white hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button className="p-3 bg-white/90 rounded-full text-gray-600 hover:bg-white transition-all">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h1 className="text-3xl font-bold text-gray-900">{hotel.name}</h1>
                <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-full flex-shrink-0">
                  <Star className="w-4 h-4 text-amber-400 fill-current" />
                  <span className="font-semibold text-gray-800 text-sm">{hotel.rating?.toFixed(1) || '4.5'}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
                <MapPin className="w-4 h-4 text-gold-500" />
                <span>{hotel.location || 'Location not specified'}</span>
              </div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">About this property</h2>
              <p className="text-gray-600 leading-relaxed">
                {hotel.description ||
                  'Experience luxury and comfort at this exceptional property. With world-class amenities and impeccable service, your stay will be unforgettable. Perfect for both business and leisure travelers.'}
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100">
                    <div className="w-9 h-9 bg-gold-50 rounded-lg flex items-center justify-center text-gold-600">
                      {amenityIcons[amenity.toLowerCase()] || <Check className="w-4 h-4" />}
                    </div>
                    <span className="text-gray-700 text-sm font-medium capitalize">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-32 border border-gray-100">
              <div className="mb-6">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold text-gray-900">${hotel.price}</span>
                  <span className="text-gray-400 text-sm">/night</span>
                </div>
              </div>

              <div className="space-y-3 mb-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Check In</label>
                  <input
                    type="date" value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Check Out</label>
                  <input
                    type="date" value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Guests</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={() => setShowBookingModal(true)}
                className="w-full py-3.5 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gold-600 transition-colors text-sm"
              >
                Book Now
              </button>

              <div className="mt-5 pt-5 border-t border-gray-100 flex items-center gap-2 text-green-600 text-xs">
                <Shield className="w-4 h-4 flex-shrink-0" />
                <span>Free cancellation up to 24h before check-in</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-gray-900">Booking Confirmed!</h3>
              <button onClick={() => setShowBookingModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-gold-50 rounded-xl">
                <div className="w-9 h-9 bg-gold-500 rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{hotel.name}</p>
                  <p className="text-xs text-gray-500">{hotel.location}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Thank you for your booking! A confirmation email has been sent to your inbox.
              </p>
              <button
                onClick={() => setShowBookingModal(false)}
                className="w-full py-3 bg-gray-900 text-white font-medium rounded-xl hover:bg-gold-600 transition-colors text-sm"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotelDetailsPage;