import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { propertyApi, uploadApi } from '../services/api';
import { formatPrice } from '../utils/formatters';
import type { Property } from '../types';
import styles from './AdminDashboard.module.css';

const EMPTY_FORM = {
  title: '', description: '', type: 'apartment', status: 'available', price: 0,
  currency: 'USD', address: '', city: '', state: '', country: 'USA', zipCode: '',
  bedrooms: 2, bathrooms: 1, area: 1000, parking: 1, amenities: '', featured: false,
};

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const [tab, setTab] = useState<'list' | 'create'>('list');
  const [properties, setProperties] = useState<Property[]>([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [images, setImages] = useState<string[]>([]);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    propertyApi.list({ limit: 50 }).then(({ data }) => setProperties(data.properties));
  }, []);

  if (!user || user.role !== 'admin') return <Navigate to="/login" />;

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const { data } = await uploadApi.multiple(Array.from(files));
    setImages([...images, ...data.files.map((f) => f.url)]);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await propertyApi.create({
      title: form.title,
      description: form.description,
      type: form.type as Property['type'],
      status: form.status as Property['status'],
      price: form.price,
      currency: form.currency,
      location: { address: form.address, city: form.city, state: form.state, country: form.country, zipCode: form.zipCode },
      features: { bedrooms: form.bedrooms, bathrooms: form.bathrooms, area: form.area, areaUnit: 'sqft', parking: form.parking },
      amenities: form.amenities.split(',').map((a) => a.trim()).filter(Boolean),
      images: images.length ? images : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'],
      constructionPhases: [],
      constructionProgress: 100,
      rooms: [
        { id: 'living-room', name: 'Living Room', position: { x: 0, y: 0, z: 0 }, hotspots: [] },
      ],
      tags: [],
      featured: form.featured,
    });
    setMsg('Property created successfully!');
    setForm(EMPTY_FORM);
    setImages([]);
    const { data } = await propertyApi.list({ limit: 50 });
    setProperties(data.properties);
    setTab('list');
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this property?')) return;
    await propertyApi.delete(id);
    setProperties(properties.filter((p) => p._id !== id));
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="section-title">Admin Dashboard</h1>
        <p className="section-subtitle">Manage properties and uploads</p>

        <div className={styles.tabs}>
          <button className={`${styles.tab} ${tab === 'list' ? styles.tabActive : ''}`} onClick={() => setTab('list')}>
            All Properties ({properties.length})
          </button>
          <button className={`${styles.tab} ${tab === 'create' ? styles.tabActive : ''}`} onClick={() => setTab('create')}>
            Add Property
          </button>
        </div>

        {msg && <p style={{ color: 'var(--color-success)', marginBottom: '1rem' }}>{msg}</p>}

        {tab === 'list' && (
          <div style={{ overflowX: 'auto' }}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>City</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((p) => (
                  <tr key={p._id}>
                    <td>{p.title}</td>
                    <td>{p.type}</td>
                    <td>{formatPrice(p.price, p.currency)}</td>
                    <td><span className={`badge badge-${p.status}`}>{p.status}</span></td>
                    <td>{p.location.city}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'create' && (
          <form className={styles.form} onSubmit={handleCreate}>
            <div className={styles.formGrid}>
              <div className="form-group">
                <label className="label">Title</label>
                <input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="label">Price</label>
                <input className="input" type="number" required value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
              </div>
              <div className="form-group">
                <label className="label">Type</label>
                <select className="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="villa">Villa</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>
              <div className="form-group">
                <label className="label">Status</label>
                <select className="select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="available">Available</option>
                  <option value="under-construction">Under Construction</option>
                  <option value="reserved">Reserved</option>
                  <option value="sold">Sold</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="label">Description</label>
              <textarea className="textarea" rows={4} required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className={styles.formGrid}>
              <div className="form-group">
                <label className="label">Address</label>
                <input className="input" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="label">City</label>
                <input className="input" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="label">State</label>
                <input className="input" required value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="label">Zip Code</label>
                <input className="input" required value={form.zipCode} onChange={(e) => setForm({ ...form, zipCode: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="label">Bedrooms</label>
                <input className="input" type="number" value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: Number(e.target.value) })} />
              </div>
              <div className="form-group">
                <label className="label">Bathrooms</label>
                <input className="input" type="number" value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: Number(e.target.value) })} />
              </div>
            </div>
            <div className="form-group">
              <label className="label">Amenities (comma-separated)</label>
              <input className="input" value={form.amenities} onChange={(e) => setForm({ ...form, amenities: e.target.value })} placeholder="Pool, Gym, Parking" />
            </div>
            <div className="form-group">
              <label className="label">Upload Images</label>
              <input type="file" multiple accept="image/*" onChange={handleUpload} />
              {images.length > 0 && <p style={{ fontSize: '0.8rem', color: 'var(--color-success)', marginTop: '0.25rem' }}>{images.length} image(s) uploaded</p>}
            </div>
            <div className="form-group">
              <label><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured listing</label>
            </div>
            <button type="submit" className="btn btn-primary btn-lg">Create Property</button>
          </form>
        )}
      </div>
    </div>
  );
}
