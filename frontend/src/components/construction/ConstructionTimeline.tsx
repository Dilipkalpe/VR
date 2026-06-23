import { useState } from 'react';
import type { ConstructionPhase } from '../../types';
import styles from './ConstructionTimeline.module.css';

interface Props {
  phases: ConstructionPhase[];
  overallProgress: number;
}

export default function ConstructionTimeline({ phases, overallProgress }: Props) {
  const [activePhase, setActivePhase] = useState(0);
  const phase = phases[activePhase];

  if (!phases.length) return null;

  return (
    <div className={styles.timeline}>
      <div className={styles.header}>
        <h3 className="section-title" style={{ margin: 0 }}>Construction Progress</h3>
        <span className="badge badge-under-construction">{overallProgress}% Complete</span>
      </div>

      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${overallProgress}%` }} />
      </div>

      <div className={styles.sliderWrap}>
        <input
          type="range"
          className={styles.slider}
          min={0}
          max={phases.length - 1}
          value={activePhase}
          onChange={(e) => setActivePhase(Number(e.target.value))}
        />
        <div className={styles.phaseLabels}>
          {phases.map((p, i) => (
            <span key={i} style={{ fontWeight: i === activePhase ? 600 : 400, color: i === activePhase ? 'var(--color-primary)' : undefined }}>
              {p.name}
            </span>
          ))}
        </div>
      </div>

      {phase && (
        <>
          <div className={styles.phaseInfo}>
            <div className={styles.phaseName}>{phase.name} — {phase.progressPercent}%</div>
            <div className={styles.phaseDesc}>{phase.description}</div>
          </div>

          <div className={styles.comparison}>
            <div className={styles.compareCard}>
              <div className={styles.compareLabel}>📋 Planned View</div>
              <img src={phase.plannedImage || 'https://via.placeholder.com/600x375?text=Planned'} alt="Planned" className={styles.compareImage} />
            </div>
            <div className={styles.compareCard}>
              <div className={styles.compareLabel}>✅ Completed View</div>
              <img src={phase.completedImage || 'https://via.placeholder.com/600x375?text=Completed'} alt="Completed" className={styles.compareImage} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
