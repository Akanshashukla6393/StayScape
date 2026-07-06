import { Link } from 'react-router-dom';
import { MapPin, Star, Heart } from 'lucide-react';

const HotelCard = ({ hotel, isFavorite, onToggleFavorite }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={hotel.image || 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.src =
              'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        <button
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(hotel.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-200 ${
            isFavorite
              ? 'bg-red-500 text-white'
              : 'bg-white/90 text-gray-500 hover:bg-white hover:text-red-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-full flex items-center gap-1 shadow-sm">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
          <span className="text-xs font-semibold text-gray-800">{hotel.rating?.toFixed(1) || '4.5'}</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-gray-900 text-base leading-snug mb-1.5 line-clamp-1 group-hover:text-gold-600 transition-colors">
          {hotel.name}
        </h3>

        <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-4">
          <MapPin className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
          <span className="line-clamp-1">{hotel.location || 'Location not specified'}</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <span className="text-xl font-bold text-gray-900">${hotel.price}</span>
            <span className="text-gray-400 text-xs ml-1">/night</span>
          </div>
          <Link
            to={`/hotel/${hotel.id}`}
            className="px-4 py-2 bg-gray-900 text-white text-xs font-semibold rounded-full hover:bg-gold-600 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;