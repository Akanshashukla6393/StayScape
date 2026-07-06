import { useState, useEffect, useMemo } from 'react';
import { hotelService } from '../services/api';

export function useHotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);
        const data = await hotelService.getAllHotels();
        setHotels(data);
        setError(null);
      } catch (err) {
        setError('Failed to load hotels. Please try again later.');
        console.error('Error fetching hotels:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  return { hotels, loading, error };
}

export function useHotel(id) {
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        setLoading(true);
        const data = await hotelService.getHotelById(id);
        setHotel(data);
        setError(null);
      } catch (err) {
        setError('Failed to load hotel details.');
        console.error('Error fetching hotel:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchHotel();
    }
  }, [id]);

  return { hotel, loading, error };
}

export function useSearch(hotels, query, minPrice, maxPrice, minRating) {
  return useMemo(() => {
    return hotels.filter((hotel) => {
      const matchesQuery = query
        ? hotel.name.toLowerCase().includes(query.toLowerCase()) ||
          hotel.location.toLowerCase().includes(query.toLowerCase())
        : true;

      const matchesPrice = hotel.price >= minPrice && hotel.price <= maxPrice;
      const matchesRating = hotel.rating >= minRating;

      return matchesQuery && matchesPrice && matchesRating;
    });
  }, [hotels, query, minPrice, maxPrice, minRating]);
}