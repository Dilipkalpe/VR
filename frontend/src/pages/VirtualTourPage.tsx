import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { propertyApi, tourApi } from '../services/api';
import VirtualTourViewer from '../three/VirtualTourViewer';
import { detectXRDevices } from '../three/xr/xrManager';
import type { Property, Room } from '../types';
import styles from './VirtualTourPage.module.css';

export default function VirtualTourPage() {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [currentRoomId, setCurrentRoomId] = useState('');
  const [mode, setMode] = useState<'orbit' | 'firstPerson'>('orbit');
  const [zoom, setZoom] = useState(1);
  const [xrSupported, setXrSupported] = useState(false);

  useEffect(() => {
    if (!id) return;
    propertyApi.get(id).then(({ data }) => {
      setProperty(data.property);
      const r = data.property.rooms;
      setRooms(r);
      if (r.length) setCurrentRoomId(r[0].id);
    });
    tourApi.get(id).then(({ data }) => {
      if (data.tour.rooms.length) {
        setRooms(data.tour.rooms);
        setCurrentRoomId(data.tour.rooms[0].id);
      }
    });
    detectXRDevices().then((info) => setXrSupported(info.supported));
  }, [id]);

  if (!property || !rooms.length) {
    return <div className="loading page">Loading virtual tour...</div>;
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <Link to={`/properties/${id}`} className="btn btn-secondary btn-sm">← Back</Link>
          <span className={styles.title}>{property.title} — Virtual Tour</span>
        </div>
        <div className={styles.controls}>
          <button className={`btn btn-sm ${mode === 'orbit' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode('orbit')}>
            🔄 Orbit View
          </button>
          <button className={`btn btn-sm ${mode === 'firstPerson' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode('firstPerson')}>
            🚶 First Person
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => setZoom(Math.min(zoom + 0.2, 2))}>🔍+</button>
          <button className="btn btn-secondary btn-sm" onClick={() => setZoom(Math.max(zoom - 0.2, 0.5))}>🔍−</button>
          {xrSupported && (
            <button className="btn btn-accent btn-sm" title="WebXR AR/VR support detected">🥽 XR Ready</button>
          )}
          <Link to={`/properties/${id}/staging`} className="btn btn-accent btn-sm">🛋️ Staging</Link>
        </div>
      </div>

      <div className={styles.viewer}>
        <VirtualTourViewer
          rooms={rooms}
          currentRoomId={currentRoomId}
          onRoomChange={setCurrentRoomId}
          mode={mode}
          zoom={zoom}
        />
        <div className={styles.help}>
          {mode === 'firstPerson' ? 'WASD / Arrow keys to move · Mouse to look' : 'Drag to rotate · Scroll to zoom · Click hotspots to navigate'}
        </div>
        <div className={styles.roomNav}>
          {rooms.map((r) => (
            <button
              key={r.id}
              className={`${styles.roomBtn} ${currentRoomId === r.id ? styles.roomActive : ''}`}
              onClick={() => setCurrentRoomId(r.id)}
            >
              {r.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
