import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  X,
  ExternalLink,
  Heart,
  ChevronLeft,
  ChevronRight,
  Share2,
  CheckCircle2,
  MapPin,
  GraduationCap,
  Sparkles,
  Layers,
  Code2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CATEGORIES } from '../data/studentProjects';
import { playClickSound, playSuccessSound } from '../utils/soundEffects';

function GithubIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function ProjectDrawer({ project, onClose, onNext, onPrev, onLike }) {
  const [copied, setCopied] = useState(false);
  const [hasLiked, setHasLiked] = useState(false);

  useEffect(() => {
    setHasLiked(false);
    setCopied(false);
  }, [project?.id]);

  if (!project) return null;

  const categoryInfo = CATEGORIES[project.category] || {
    color: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.6)',
  };

  const handleLike = () => {
    if (!hasLiked) {
      setHasLiked(true);
      if (onLike) onLike(project.id);
      playSuccessSound();

      // Trigger celebratory confetti burst
      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.7, x: 0.85 },
          colors: [categoryInfo.color, '#38bdf8', '#a855f7', '#f59e0b'],
        });
      } catch (e) {}
    }
  };

  const handleShare = () => {
    playClickSound();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(project.liveUrl || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="spg-drawer-backdrop" onClick={onClose}>
      <aside
        className="spg-drawer-panel"
        onClick={e => e.stopPropagation()}
        style={{
          borderLeft: `2px solid ${categoryInfo.color}44`,
        }}
      >
        {/* Navigation Bar */}
        <div className="spg-drawer-nav">
          <div className="spg-drawer-nav-arrows">
            <button
              className="spg-nav-btn"
              onClick={() => {
                playClickSound();
                onPrev();
              }}
              title="Previous Project (Left Arrow)"
            >
              <ChevronLeft size={18} />
              <span>Prev</span>
            </button>
            <button
              className="spg-nav-btn"
              onClick={() => {
                playClickSound();
                onNext();
              }}
              title="Next Project (Right Arrow)"
            >
              <span>Next</span>
              <ChevronRight size={18} />
            </button>
          </div>

          <button
            className="spg-close-btn"
            onClick={() => {
              playClickSound();
              onClose();
            }}
            title="Close Drawer (Esc)"
          >
            <X size={20} />
          </button>
        </div>

        {/* Header Content */}
        <div className="spg-drawer-header">
          <div
            className="spg-category-badge"
            style={{
              backgroundColor: `${categoryInfo.color}1a`,
              borderColor: `${categoryInfo.color}66`,
              color: categoryInfo.color,
            }}
          >
            <Sparkles size={13} />
            <span>{project.category}</span>
          </div>

          <h2 className="spg-drawer-title">{project.projectTitle}</h2>
          <p className="spg-drawer-tagline">{project.tagLine}</p>
        </div>

        {/* Student Profile Card */}
        <div className="spg-student-card">
          <img
            src={
              project.avatar ||
              `https://api.dicebear.com/7.x/bottts/svg?seed=${project.studentName}`
            }
            alt={project.studentName}
            className="spg-student-avatar"
            onError={e => {
              e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${project.studentName}`;
            }}
          />
          <div className="spg-student-info">
            <div className="spg-student-name">{project.studentName}</div>
            <div className="spg-student-meta">
              <span className="spg-meta-item">
                <GraduationCap size={13} />
                {project.college}
              </span>
              <span className="spg-meta-item">
                <MapPin size={13} />
                {project.city}
                {project.country ? `, ${project.country}` : ''}
              </span>
            </div>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="spg-action-group">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="spg-primary-cta"
            style={{
              background: `linear-gradient(135deg, ${categoryInfo.color}, #2563eb)`,
              boxShadow: `0 4px 20px ${categoryInfo.color}44`,
            }}
            onClick={() => playClickSound()}
          >
            <span>Launch Live Project</span>
            <ExternalLink size={18} className="spg-cta-icon" />
          </a>

          <div className="spg-secondary-actions">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="spg-secondary-btn"
                title="View Source Code"
                onClick={() => playClickSound()}
              >
                <GithubIcon size={17} />
                <span>Source</span>
              </a>
            )}

            <button
              className={`spg-secondary-btn ${hasLiked ? 'spg-btn-liked' : ''}`}
              onClick={handleLike}
              title="Like / Applaud Project"
            >
              <Heart
                size={17}
                fill={hasLiked ? '#ef4444' : 'none'}
                color={hasLiked ? '#ef4444' : 'currentColor'}
              />
              <span>{project.likesCount + (hasLiked ? 1 : 0)}</span>
            </button>

            <button
              className="spg-secondary-btn"
              onClick={handleShare}
              title="Copy Link to Clipboard"
            >
              <Share2 size={17} />
              <span>{copied ? 'Copied!' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Project Description */}
        <div className="spg-section">
          <h3 className="spg-section-title">
            <Layers size={16} />
            <span>Project Overview</span>
          </h3>
          <p className="spg-description-text">{project.description}</p>
        </div>

        {/* Key Features */}
        {project.keyFeatures && project.keyFeatures.length > 0 && (
          <div className="spg-section">
            <h3 className="spg-section-title">
              <CheckCircle2 size={16} />
              <span>Key Features</span>
            </h3>
            <ul className="spg-feature-list">
              {project.keyFeatures.map((feat, i) => (
                <li key={i} className="spg-feature-item">
                  <span
                    className="spg-feature-dot"
                    style={{ backgroundColor: categoryInfo.color }}
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack Tags */}
        {project.techStack && project.techStack.length > 0 && (
          <div className="spg-section">
            <h3 className="spg-section-title">
              <Code2 size={16} />
              <span>Technologies & Tools</span>
            </h3>
            <div className="spg-tech-tags">
              {project.techStack.map((tech, i) => (
                <span key={i} className="spg-tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

ProjectDrawer.propTypes = {
  project: PropTypes.object,
  onClose: PropTypes.func,
  onNext: PropTypes.func,
  onPrev: PropTypes.func,
  onLike: PropTypes.func,
};

ProjectDrawer.defaultProps = {
  project: null,
  onClose: () => {},
  onNext: () => {},
  onPrev: () => {},
  onLike: () => {},
};
