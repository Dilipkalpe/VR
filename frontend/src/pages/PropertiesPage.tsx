import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { propertyApi } from '../services/api';
import { favoriteApi } from '../services/api';
import { useAuthStore } from '../store/authStore';
import PropertyCard from '../components/properties/PropertyCard';
import PropertyFiltersBar from '../components/properties/PropertyFilters';
import type { Property, PropertyFilters as Filters } from '../types';

export default function PropertiesPage() {
  const [searchParams] = useSearchParams();
  const { user } = useAuthStore();
  const [properties, setProperties] = useState<Property[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<Filters>({
    search: searchParams.get('search') || '',
    type: searchParams.get('type') || '',
    status: searchParams.get('status') || '',
    featured: searchParams.get('featured') === 'true' ? true : undefined,
    page: 1,
  });

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await propertyApi.list(filters);
      setProperties(data.properties);
      setTotal(data.total);
      setPages(data.pages);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchProperties(); }, [fetchProperties]);

  useEffect(() => {
    if (user) {
      favoriteApi.list().then(({ data }) => {
        setFavorites(new Set(data.favorites.map((f: Property) => f._id)));
      }).catch(() => {});
    }
  }, [user]);

  const toggleFavorite = async (id: string) => {
    if (!user) return;
    const { data } = await favoriteApi.toggle(id);
    setFavorites(new Set(data.favorites.map(String)));
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-title">Properties</h1>
        <p className="section-subtitle">{total} properties found</p>

        <PropertyFiltersBar filters={filters} onChange={setFilters} onSearch={fetchProperties} />

        {loading ? (
          <div className="loading">Loading properties...</div>
        ) : properties.length === 0 ? (
          <div className="loading">No properties match your filters.</div>
        ) : (
          <>
            <div className="grid grid-3">
              {properties.map((p) => (
                <PropertyCard
                  key={p._id}
                  property={p}
                  isFavorite={favorites.has(p._id)}
                  onToggleFavorite={user ? toggleFavorite : undefined}
                />
              ))}
            </div>
            {pages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
                {Array.from({ length: pages }, (_, i) => (
                  <button
                    key={i}
                    className={`btn btn-sm ${filters.page === i + 1 ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setFilters({ ...filters, page: i + 1 })}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
