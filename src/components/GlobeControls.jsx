import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Globe,
  RotateCw,
  Play,
  Pause,
  Compass,
  Volume2,
  VolumeX,
  Tv,
  Sliders,
  Zap,
  Sparkles,
  Layers,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { playClickSound, playModeSwitchSound, setMuted } from '../utils/soundEffects';

const GLOBE_THEMES = [
  {
    id: 'earth',
    name: 'Realistic Earth',
    icon: '🌍',
    desc: 'Photorealistic continents, day/night & clouds',
  },
  {
    id: 'hologram',
    name: 'Cyber Hologram',
    icon: '🔮',
    desc: 'Glowing neon wireframe grid & scanning radar',
  },
  {
    id: 'glass',
    name: 'Frosted Glass',
    icon: '✨',
    desc: 'Translucent refractive sphere & plasma core',
  },
  {
    id: 'obsidian',
    name: 'Sci-Fi Obsidian',
    icon: '🌌',
    desc: 'Glossy dark obsidian marble & gold rings',
  },
  {
    id: 'matrix',
    name: 'Matrix Cyber',
    icon: '⚡',
    desc: 'Terminal digital matrix & scanning pulses',
  },
];

export default function GlobeControls({
  globeStyle,
  onStyleChange,
  isRotating,
  onToggleRotate,
  rotationSpeed,
  onSpeedChange,
  isTourActive,
  onToggleTour,
  isAudioMuted,
  onToggleAudio,
  onResetView,
}) {
  const [expanded, setExpanded] = useState(false);

  const handleThemeSelect = themeId => {
    playModeSwitchSound();
    onStyleChange(themeId);
  };

  const handleToggleSound = () => {
    const nextMuted = !isAudioMuted;
    setMuted(nextMuted);
    onToggleAudio(nextMuted);
    if (!nextMuted) playClickSound();
  };

  return (
    <div className="spg-controls-wrapper">
      {/* Floating HUD Bar */}
      <div className="spg-hud-bar">
        {/* Style Switcher Dropdown Trigger */}
        <div className="spg-hud-group">
          <button
            className={`spg-hud-btn ${expanded ? 'active' : ''}`}
            onClick={() => {
              playClickSound();
              setExpanded(!expanded);
            }}
            title="Switch 3D Globe Visual Theme"
          >
            <Globe size={17} className="spg-hud-icon" />
            <span className="spg-hud-label">
              {GLOBE_THEMES.find(t => t.id === globeStyle)?.name || 'Theme'}
            </span>
            {expanded ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
          </button>
        </div>

        <div className="spg-hud-divider" />

        {/* Auto Rotation Play/Pause */}
        <div className="spg-hud-group">
          <button
            className={`spg-hud-btn ${isRotating ? 'spg-btn-highlight' : ''}`}
            onClick={() => {
              playClickSound();
              onToggleRotate();
            }}
            title={isRotating ? 'Pause Auto-Rotation' : 'Resume Auto-Rotation'}
          >
            {isRotating ? <Pause size={17} /> : <Play size={17} />}
            <span className="spg-hud-label">{isRotating ? 'Rotating' : 'Paused'}</span>
          </button>
        </div>

        {/* Rotation Speed quick slider / step */}
        <div className="spg-hud-group spg-speed-group">
          <span className="spg-speed-label">{rotationSpeed.toFixed(1)}x</span>
          <input
            type="range"
            min="0.2"
            max="3.0"
            step="0.2"
            value={rotationSpeed}
            onChange={e => onSpeedChange(parseFloat(e.target.value))}
            className="spg-speed-slider"
            title={`Rotation Speed: ${rotationSpeed.toFixed(1)}x`}
          />
        </div>

        <div className="spg-hud-divider" />

        {/* Presentation / Auto-Tour Mode */}
        <div className="spg-hud-group">
          <button
            className={`spg-hud-btn ${isTourActive ? 'spg-tour-active' : ''}`}
            onClick={() => {
              playClickSound();
              onToggleTour();
            }}
            title="Start Interactive Showcase Tour"
          >
            <Tv size={17} />
            <span className="spg-hud-label">{isTourActive ? 'End Tour' : 'Auto Tour'}</span>
          </button>
        </div>

        {/* Audio Mute/Unmute */}
        <div className="spg-hud-group">
          <button
            className="spg-hud-btn spg-icon-only"
            onClick={handleToggleSound}
            title={isAudioMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          >
            {isAudioMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        </div>

        {/* Reset Camera View */}
        <div className="spg-hud-group">
          <button
            className="spg-hud-btn spg-icon-only"
            onClick={() => {
              playClickSound();
              onResetView();
            }}
            title="Reset Camera Orientation"
          >
            <Compass size={17} />
          </button>
        </div>
      </div>

      {/* Expanded Globe Visual Themes Drawer */}
      {expanded && (
        <div className="spg-theme-selector-popover">
          <div className="spg-theme-popover-title">
            <Sparkles size={14} />
            <span>Choose 3D Globe Style</span>
          </div>
          <div className="spg-theme-grid">
            {GLOBE_THEMES.map(theme => {
              const isSelected = globeStyle === theme.id;
              return (
                <button
                  key={theme.id}
                  className={`spg-theme-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleThemeSelect(theme.id)}
                >
                  <div className="spg-theme-card-icon">{theme.icon}</div>
                  <div className="spg-theme-card-info">
                    <div className="spg-theme-card-name">{theme.name}</div>
                    <div className="spg-theme-card-desc">{theme.desc}</div>
                  </div>
                  {isSelected && <div className="spg-theme-card-check">✓</div>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

GlobeControls.propTypes = {
  globeStyle: PropTypes.string,
  onStyleChange: PropTypes.func,
  isRotating: PropTypes.bool,
  onToggleRotate: PropTypes.func,
  rotationSpeed: PropTypes.number,
  onSpeedChange: PropTypes.func,
  isTourActive: PropTypes.bool,
  onToggleTour: PropTypes.func,
  isAudioMuted: PropTypes.bool,
  onToggleAudio: PropTypes.func,
  onResetView: PropTypes.func,
};

GlobeControls.defaultProps = {
  globeStyle: 'earth',
  onStyleChange: () => {},
  isRotating: false,
  onToggleRotate: () => {},
  rotationSpeed: 1.0,
  onSpeedChange: () => {},
  isTourActive: false,
  onToggleTour: () => {},
  isAudioMuted: false,
  onToggleAudio: () => {},
  onResetView: () => {},
};
