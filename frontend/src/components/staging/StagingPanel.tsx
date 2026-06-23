import { useState, useEffect } from 'react';
import { aiApi } from '../../services/api';
import { useStagingStore } from '../../store/stagingStore';
import type { FurnitureCatalogItem } from '../../types';
import { formatPrice } from '../../utils/formatters';
import styles from './StagingPanel.module.css';

const CATEGORIES = [
  { id: 'all', label: 'All', icon: '🏠' },
  { id: 'sofa', label: 'Sofa', icon: '🛋️' },
  { id: 'bed', label: 'Bed', icon: '🛏️' },
  { id: 'dining-table', label: 'Dining', icon: '🍽️' },
  { id: 'wardrobe', label: 'Wardrobe', icon: '🚪' },
  { id: 'lighting', label: 'Lighting', icon: '💡' },
  { id: 'chair', label: 'Chair', icon: '🪑' },
  { id: 'desk', label: 'Desk', icon: '🖥️' },
  { id: 'rug', label: 'Rug', icon: '🟫' },
  { id: 'plant', label: 'Plant', icon: '🌿' },
  { id: 'tv', label: 'TV', icon: '📺' },
];

const COLORS = ['#4A5568', '#E53E3E', '#38A169', '#D69E2E', '#3182CE', '#FFFFFF', '#1A202C', '#8B4513'];

const CATEGORY_ICONS: Record<string, string> = {
  sofa: '🛋️', bed: '🛏️', 'dining-table': '🍽️', wardrobe: '🚪', lighting: '💡',
  chair: '🪑', desk: '🖥️', rug: '🟫', plant: '🌿', tv: '📺',
};

interface Props {
  roomType?: string;
}

export default function StagingPanel({ roomType = 'living-room' }: Props) {
  const { catalog, setCatalog, addFurniture, furniture, selectedId, updateFurniture, removeFurniture, clearAll } = useStagingStore();
  const [category, setCategory] = useState('all');
  const [aiRecs, setAiRecs] = useState<FurnitureCatalogItem[]>([]);

  useEffect(() => {
    aiApi.furnitureCatalog().then(({ data }) => setCatalog(data.catalog));
  }, [setCatalog]);

  const filtered = category === 'all' ? catalog : catalog.filter((i) => i.category === category);
  const selected = furniture.find((f) => f.id === selectedId);

  const loadAiRecommendations = async () => {
    const existingCategories = furniture.map((f) => f.category);
    const { data } = await aiApi.furnitureRecommendations({
      roomType,
      style: 'modern',
      budget: 5000,
      existingCategories,
    });
    setAiRecs(data.recommendations);
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>🎨 Virtual Staging</div>

      <div className={styles.categories}>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={`${styles.catBtn} ${category === c.id ? styles.catActive : ''}`}
            onClick={() => setCategory(c.id)}
          >
            {c.icon} {c.label}
          </button>
        ))}
      </div>

      <div className={styles.items}>
        {filtered.map((item) => (
          <div key={item.id} className={styles.item} onClick={() => addFurniture(item)} draggable>
            <div className={styles.itemIcon} style={{ background: item.defaultColor + '33' }}>
              {CATEGORY_ICONS[item.category] || '📦'}
            </div>
            <div>
              <div className={styles.itemName}>{item.name}</div>
              <div className={styles.itemPrice}>{formatPrice(item.price)}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.aiSection}>
        <div className={styles.aiTitle}>✨ AI Recommendations</div>
        <button className="btn btn-primary btn-sm" onClick={loadAiRecommendations} style={{ width: '100%', marginBottom: '0.5rem' }}>
          Get Suggestions
        </button>
        {aiRecs.map((item) => (
          <div key={item.id} className={styles.item} onClick={() => addFurniture(item)}>
            <div className={styles.itemIcon}>{CATEGORY_ICONS[item.category] || '📦'}</div>
            <div>
              <div className={styles.itemName}>{item.name}</div>
              <div className={styles.itemPrice}>AI Pick · {formatPrice(item.price)}</div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className={styles.props}>
          <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{selected.name}</div>
          <label className="label">Color</label>
          <div className={styles.colorRow}>
            {COLORS.map((c) => (
              <div
                key={c}
                className={`${styles.colorSwatch} ${selected.color === c ? styles.colorActive : ''}`}
                style={{ background: c }}
                onClick={() => updateFurniture(selected.id, { color: c })}
              />
            ))}
          </div>
          <label className="label" style={{ marginTop: '0.75rem' }}>Finish</label>
          <select
            className="select"
            value={selected.finish}
            onChange={(e) => updateFurniture(selected.id, { finish: e.target.value })}
          >
            {catalog.find((c) => c.id === selected.catalogId)?.finishes.map((f) => (
              <option key={f} value={f}>{f}</option>
            )) || <option value="default">default</option>}
          </select>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
            <button className="btn btn-danger btn-sm" onClick={() => removeFurniture(selected.id)}>Remove</button>
          </div>
        </div>
      )}

      {furniture.length > 0 && (
        <div style={{ padding: '0.75rem 1rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={clearAll} style={{ width: '100%' }}>
            Clear All ({furniture.length})
          </button>
        </div>
      )}
    </div>
  );
}
