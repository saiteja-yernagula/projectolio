import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Globe2, UploadCloud, Tv, Layers, Sparkles, Volume, VolumeX } from 'lucide-react';
import { playClickSound, setMuted, getMuted } from '../utils/soundEffects';

export default function Header({ totalProjects, onOpenImport, onStartTour, isTourActive }) {
  const [muted, setMutedState] = useState(false);

  useEffect(() => {
    const saved = getMuted();
    setMutedState(!!saved);
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
    if (!next) playClickSound();
  };
  return (
    <header className="spg-header">
      <div className="spg-header-brand">
        <div className="spg-logo-icon">
          <Globe2 size={22} className="spg-brand-globe" />
          <span className="spg-logo-glow" />
        </div>
        <div>
          <div className="spg-brand-title">
            <span>Projectolio</span>
            <span className="spg-badge-live">3D LIVE</span>
          </div>
          <div className="spg-brand-sub">Global Student Project Showcase Globe</div>
        </div>
      </div>

      <div className="spg-header-actions">
        {/* Live Project Count Indicator */}
        <div className="spg-live-stat">
          <span className="spg-pulse-dot" />
          <span className="spg-stat-text">
            <strong>{totalProjects}</strong> Projects Active
          </span>
        </div>

        {/* Start Presentation Tour Button */}
        {/* Mute Toggle */}
        <button
          className="spg-btn-secondary"
          aria-pressed={muted}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          onClick={() => {
            toggleMute();
          }}
        >
          {muted ? <VolumeX size={16} /> : <Volume size={16} />}
          <span>{muted ? 'Muted' : 'Audio'}</span>
        </button>
        <button
          className={`spg-btn-secondary ${isTourActive ? 'active' : ''}`}
          onClick={() => {
            playClickSound();
            onStartTour();
          }}
        >
          <Tv size={16} />
          <span>{isTourActive ? 'Stop Tour' : 'Showcase Tour'}</span>
        </button>

        {/* Add / Import Projects Button */}
        <button
          className="spg-btn-primary"
          onClick={() => {
            playClickSound();
            onOpenImport();
          }}
        >
          <UploadCloud size={16} />
          <span>Import Sheet / Add Project</span>
        </button>
      </div>
    </header>
  );
}

Header.propTypes = {
  totalProjects: PropTypes.number,
  onOpenImport: PropTypes.func,
  onStartTour: PropTypes.func,
  isTourActive: PropTypes.bool,
};

Header.defaultProps = {
  totalProjects: 0,
  onOpenImport: () => {},
  onStartTour: () => {},
  isTourActive: false,
};
