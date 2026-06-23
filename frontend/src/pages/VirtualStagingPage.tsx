import { useParams, Link } from 'react-router-dom';
import StagingViewer from '../three/StagingViewer';
import StagingPanel from '../components/staging/StagingPanel';
import styles from './VirtualStagingPage.module.css';

export default function VirtualStagingPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to={`/properties/${id}`} className="btn btn-secondary btn-sm">← Back</Link>
          <span style={{ fontWeight: 600 }}>Virtual Staging</span>
        </div>
        <Link to={`/properties/${id}/tour`} className="btn btn-primary btn-sm">🔄 Virtual Tour</Link>
      </div>
      <div className={styles.content}>
        <StagingPanel roomType="living-room" />
        <div className={styles.viewer}>
          <StagingViewer />
        </div>
      </div>
    </div>
  );
}
