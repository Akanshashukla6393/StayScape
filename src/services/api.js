const HOTELS_API_URL = 'https://demohotelsapi.pythonanywhere.com/hotels/';

let hotelsCache = null;

function normalizeHotel(item) {
  const parsedPrice = typeof item.price === 'number' ? item.price : Number(item.price ?? 0);
  const parsedRating = typeof item.rating === 'number' ? item.rating : Number(item.rating ?? 0);

  return {
    id: item.id,
    name: item.name,
    description: item.description ?? '',
    price: Number.isFinite(parsedPrice) ? parsedPrice : 0,
    rating: Number.isFinite(parsedRating) ? parsedRating : 0,
    image: item.thumbnail ?? item.photos?.[0] ?? '',
    thumbnail: item.thumbnail,
    photos: item.photos,
    amenities: item.amenities,
    location: item.location ?? '',
    address: item.address,
    city: item.city,
    country: item.country,
  };
}

async function loadHotels() {
  if (!hotelsCache) {
    hotelsCache = fetch(HOTELS_API_URL)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Failed to load hotels: ${response.status}`);
        }

        const payload = await response.json();
        const items = Array.isArray(payload) ? payload : payload.data ?? [];

        return items.map(normalizeHotel);
      })
      .catch((error) => {
        hotelsCache = null;
        throw error;
      });
  }

  return hotelsCache;
}

export const hotelService = {
  async getAllHotels() {
    const hotels = await loadHotels();
    return [...hotels].sort((left, right) => left.id - right.id);
  },

  async getHotelById(id) {
    const hotels = await loadHotels();
    const hotel = hotels.find((entry) => entry.id === id);

    if (!hotel) {
      throw new Error('Hotel not found');
    }

    return hotel;
  },

  async searchHotels(query) {
    const hotels = await loadHotels();
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return hotels;
    }

    return hotels.filter((hotel) => {
      const name = hotel.name.toLowerCase();
      const location = hotel.location.toLowerCase();
      return name.includes(normalizedQuery) || location.includes(normalizedQuery);
    });
  },
};

export default hotelService;