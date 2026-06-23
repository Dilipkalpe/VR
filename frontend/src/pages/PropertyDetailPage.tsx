import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { propertyApi, favoriteApi, inquiryApi, bookingApi } from '../services/api';
import { useAuthStore } from '../store/authStore';
import PropertyCard from '../components/properties/PropertyCard';
import ConstructionTimeline from '../components/construction/ConstructionTimeline';
import ChatBot from '../components/ai/ChatBot';
import { formatPrice, statusLabel } from '../utils/formatters';
import type { Property } from '../types';
import styles from './PropertyDetailPage.module.css';

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuthStore();
  const [property, setProperty] = useState<Property | null>(null);
  const [recommendations, setRecommendations] = useState<Property[]>([]);
  const [activeImage, setActiveImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [bookingForm, setBookingForm] = useState({ type: 'viewing', scheduledDate: '', notes: '', contactPhone: '' });
  const [submitMsg, setSubmitMsg] = useState('');

  useEffect(() => {
    if (!id) return;
    propertyApi.get(id).then(({ data }) => setProperty(data.property));
    propertyApi.recommendations(id).then(({ data }) => setRecommendations(data.recommendations));
  }, [id]);

  useEffect(() => {
    if (user && id) {
      favoriteApi.list().then(({ data }) => {
        setIsFavorite(data.favorites.some((f: Property) => f._id === id));
      }).catch(() => {});
    }
  }, [user, id]);

  const toggleFavorite = async () => {
    if (!user || !id) return;
    const { data } = await favoriteApi.toggle(id);
    setIsFavorite(data.isFavorite);
  };

  const submitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    await inquiryApi.create({ ...inquiryForm, property: id });
    setSubmitMsg('Inquiry submitted successfully!');
    setInquiryForm({ name: '', email: '', phone: '', message: '' });
  };

  const submitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !id) return;
    await bookingApi.create({ ...bookingForm, property: id });
    setSubmitMsg('Booking request submitted!');
    setBookingForm({ type: 'viewing', scheduledDate: '', notes: '', contactPhone: '' });
  };

  if (!property) return <div className="loading page">Loading property...</div>;

  return (
    <div className="page">
      <div className="container">
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            <img src={property.images[activeImage] || 'https://via.placeholder.com/800x450'} alt={property.title} />
          </div>
          <div className={styles.thumbs}>
            {property.images.map((img, i) => (
              <div key={i} className={`${styles.thumb} ${i === activeImage ? styles.thumbActive : ''}`} onClick={() => setActiveImage(i)}>
                <img src={img} alt={`View ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.layout}>
          <div className={styles.info}>
            <div className={styles.priceRow}>
              <span className={styles.price}>{formatPrice(property.price, property.currency)}</span>
              <span className={`badge badge-${property.status}`}>{statusLabel(property.status)}</span>
              {user && (
                <button className="btn btn-secondary btn-sm" onClick={toggleFavorite}>
                  {isFavorite ? '❤️ Saved' : '🤍 Save'}
                </button>
              )}
            </div>
            <h1 className="section-title">{property.title}</h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
              📍 {property.location.address}, {property.location.city}, {property.location.state} {property.location.zipCode}
            </p>

            <div className={styles.meta}>
              <div className={styles.metaItem}>
                <div className={styles.metaValue}>{property.features.bedrooms || '—'}</div>
                <div className={styles.metaLabel}>Bedrooms</div>
              </div>
              <div className={styles.metaItem}>
                <div className={styles.metaValue}>{property.features.bathrooms}</div>
                <div className={styles.metaLabel}>Bathrooms</div>
              </div>
              <div className={styles.metaItem}>
                <div className={styles.metaValue}>{property.features.area}</div>
                <div className={styles.metaLabel}>{property.features.areaUnit}</div>
              </div>
            </div>

            <h3 style={{ marginBottom: '0.75rem' }}>Description</h3>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8 }}>{property.description}</p>

            {property.amenities.length > 0 && (
              <>
                <h3 style={{ margin: '1.5rem 0 0.75rem' }}>Amenities</h3>
                <div className={styles.amenities}>
                  {property.amenities.map((a) => <span key={a} className={styles.amenity}>{a}</span>)}
                </div>
              </>
            )}

            {property.status === 'under-construction' && property.constructionPhases.length > 0 && (
              <ConstructionTimeline phases={property.constructionPhases} overallProgress={property.constructionProgress} />
            )}
          </div>

          <div className={styles.sidebar}>
            <div className={styles.actionCard}>
              <div className={styles.actionTitle}>Explore in 3D</div>
              <Link to={`/properties/${id}/tour`} className="btn btn-primary" style={{ width: '100%', marginBottom: '0.5rem' }}>
                🔄 Virtual Tour
              </Link>
              <Link to={`/properties/${id}/staging`} className="btn btn-accent" style={{ width: '100%' }}>
                🛋️ Virtual Staging
              </Link>
            </div>

            <div className={styles.actionCard}>
              <div className={styles.actionTitle}>Send Inquiry</div>
              <form onSubmit={submitInquiry}>
                <div className="form-group">
                  <input className="input" placeholder="Your name" required value={inquiryForm.name} onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <input className="input" type="email" placeholder="Email" required value={inquiryForm.email} onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <textarea className="textarea" placeholder="Your message" rows={3} required value={inquiryForm.message} onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Inquiry</button>
              </form>
            </div>

            {user && (
              <div className={styles.actionCard}>
                <div className={styles.actionTitle}>Book a Viewing</div>
                <form onSubmit={submitBooking}>
                  <div className="form-group">
                    <select className="select" value={bookingForm.type} onChange={(e) => setBookingForm({ ...bookingForm, type: e.target.value })}>
                      <option value="viewing">Property Viewing</option>
                      <option value="reservation">Reservation</option>
                      <option value="purchase-inquiry">Purchase Inquiry</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <input className="input" type="datetime-local" required value={bookingForm.scheduledDate} onChange={(e) => setBookingForm({ ...bookingForm, scheduledDate: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <textarea className="textarea" placeholder="Notes (optional)" rows={2} value={bookingForm.notes} onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })} />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Request Booking</button>
                </form>
              </div>
            )}

            {submitMsg && <p style={{ color: 'var(--color-success)', fontSize: '0.875rem', textAlign: 'center' }}>{submitMsg}</p>}
          </div>
        </div>

        {recommendations.length > 0 && (
          <section style={{ marginTop: '3rem' }}>
            <h2 className="section-title">Similar Properties</h2>
            <div className="grid grid-4" style={{ marginTop: '1.5rem' }}>
              {recommendations.map((p) => <PropertyCard key={p._id} property={p} />)}
            </div>
          </section>
        )}
      </div>
      <ChatBot propertyId={id} />
    </div>
  );
}
