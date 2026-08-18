import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Play, Pause, SkipForward, X, ExternalLink, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/studentProjects';
import { playClickSound } from '../utils/soundEffects';

export default function PresentationTour({
  currentProject,
  currentIndex,
  totalProjects,
  onNext,
  onStop,
  duration = 6000,
}) {
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    setProgress(0);
    const intervalTime = 50;
    const step = (intervalTime / duration) * 100;

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          onNext();
          return 0;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [currentIndex, isPaused, duration, onNext]);

  if (!currentProject) return null;

  const categoryInfo = CATEGORIES[currentProject.category] || {
    color: '#06b6d4',
  };

  return (
    <div className="spg-tour-overlay">
      <div className="spg-tour-banner">
        {/* Progress bar line */}
        <div
          className="spg-tour-progress-bar"
          style={{ width: `${progress}%`, backgroundColor: categoryInfo.color }}
        />

        <div className="spg-tour-content">
          <div className="spg-tour-left">
            <div className="spg-tour-badge">
              <Sparkles size={13} />
              <span>
                LIVE SHOWCASE TOUR ({currentIndex + 1} / {totalProjects})
              </span>
            </div>
            <div className="spg-tour-title">{currentProject.projectTitle}</div>
            <div className="spg-tour-student">
              Built by <strong>{currentProject.studentName}</strong> • {currentProject.city}
            </div>
          </div>

          <div className="spg-tour-controls">
            <a
              href={currentProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="spg-tour-live-btn"
              style={{ backgroundColor: categoryInfo.color }}
              onClick={() => playClickSound()}
            >
              <span>Live Demo</span>
              <ExternalLink size={14} />
            </a>

            <button
              className="spg-tour-ctrl-btn"
              onClick={() => {
                playClickSound();
                setIsPaused(!isPaused);
              }}
              title={isPaused ? 'Resume Showcase' : 'Pause Showcase'}
            >
              {isPaused ? <Play size={16} /> : <Pause size={16} />}
            </button>

            <button
              className="spg-tour-ctrl-btn"
              onClick={() => {
                playClickSound();
                onNext();
              }}
              title="Next Student"
            >
              <SkipForward size={16} />
            </button>

            <button
              className="spg-tour-ctrl-btn spg-tour-close"
              onClick={() => {
                playClickSound();
                onStop();
              }}
              title="Exit Showcase Tour"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

PresentationTour.propTypes = {
  currentProject: PropTypes.object,
  currentIndex: PropTypes.number,
  totalProjects: PropTypes.number,
  onNext: PropTypes.func,
  onStop: PropTypes.func,
  duration: PropTypes.number,
};

PresentationTour.defaultProps = {
  currentProject: null,
  currentIndex: 0,
  totalProjects: 0,
  onNext: () => {},
  onStop: () => {},
  duration: 6000,
};
