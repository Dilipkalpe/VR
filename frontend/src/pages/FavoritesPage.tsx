import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { favoriteApi } from '../services/api';
import PropertyCard from '../components/properties/PropertyCard';
import type { Property } from '../types';

export default function FavoritesPage() {
  const { user } = useAuthStore();
  const [favorites, setFavorites] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      favoriteApi.list().then(({ data }) => {
        setFavorites(data.favorites);
        setLoading(false);
      });
    }
  }, [user]);

  if (!user) return <Navigate to="/login" />;

  const toggleFavorite = async (id: string) => {
    await favoriteApi.toggle(id);
    setFavorites((prev) => prev.filter((f) => f._id !== id));
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-title">My Favorites</h1>
        <p className="section-subtitle">{favorites.length} saved properties</p>
        {loading ? (
          <div className="loading">Loading favorites...</div>
        ) : favorites.length === 0 ? (
          <div className="loading">No favorites yet. Browse properties and save the ones you like!</div>
        ) : (
          <div className="grid grid-3">
            {favorites.map((p) => (
              <PropertyCard key={p._id} property={p} isFavorite onToggleFavorite={toggleFavorite} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
