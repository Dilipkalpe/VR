import type { PropertyFilters as Filters } from '../../types';
import styles from './PropertyFilters.module.css';

interface Props {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onSearch: () => void;
}

export default function PropertyFiltersBar({ filters, onChange, onSearch }: Props) {
  const update = (key: keyof Filters, value: string | number | undefined) => {
    onChange({ ...filters, [key]: value || undefined, page: 1 });
  };

  return (
    <div className={styles.filters}>
      <div className={styles.row}>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="label">Search</label>
          <input
            className="input"
            placeholder="Search by title, city..."
            value={filters.search || ''}
            onChange={(e) => update('search', e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSearch()}
          />
        </div>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="label">Type</label>
          <select className="select" value={filters.type || ''} onChange={(e) => update('type', e.target.value)}>
            <option value="">All Types</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="villa">Villa</option>
            <option value="commercial">Commercial</option>
            <option value="land">Land</option>
          </select>
        </div>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="label">Status</label>
          <select className="select" value={filters.status || ''} onChange={(e) => update('status', e.target.value)}>
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="under-construction">Under Construction</option>
            <option value="reserved">Reserved</option>
            <option value="sold">Sold</option>
          </select>
        </div>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="label">Min Price</label>
          <input className="input" type="number" placeholder="0" value={filters.minPrice || ''} onChange={(e) => update('minPrice', Number(e.target.value))} />
        </div>
        <div className="form-group" style={{ margin: 0 }}>
          <label className="label">Bedrooms</label>
          <select className="select" value={filters.bedrooms || ''} onChange={(e) => update('bedrooms', Number(e.target.value))}>
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>
        </div>
        <button className="btn btn-primary" onClick={onSearch}>Search</button>
      </div>
    </div>
  );
}
