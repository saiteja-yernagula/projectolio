import React, { useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Search, X, Shuffle, Sparkles, Compass, MapPin } from 'lucide-react';
import { CATEGORIES, TECH_SECTORS } from '../data/studentProjects';
import { playClickSound } from '../utils/soundEffects';

export default function ProjectFilterBar({
  activeCategory = 'ALL',
  onSelectCategory,
  activeSector = 'all',
  onSelectSector,
  searchQuery = '',
  onSearchChange,
  categoryCounts = {},
  sectorCounts = {},
  totalProjectsCount = 0,
  onRandomProject,
}) {
  const searchInputRef = useRef(null);

  // Keyboard shortcut '/' to focus search
  useEffect(() => {
    const handleKeyDown = e => {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="spg-filter-bar-container">
      {/* Top Row: Search & Technology Sector Hemispheres */}
      <div className="spg-filter-top-row">
        {/* Search Input Box */}
        <div className="spg-search-box">
          <Search size={16} className="spg-search-icon" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search student, project, or tech stack... (Press '/')"
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="spg-search-input"
          />
          {searchQuery && (
            <button
              className="spg-search-clear"
              onClick={() => onSearchChange('')}
              title="Clear Search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* 4 Dedicated Technology Sectors on Globe */}
        <div className="spg-sector-selector-bar">
          {TECH_SECTORS.map(sec => {
            const isActive = activeSector === sec.id;
            const count = sectorCounts[sec.id] || 0;

            return (
              <button
                key={sec.id}
                className={`spg-sector-tab ${isActive ? 'active' : ''}`}
                onClick={() => {
                  playClickSound();
                  onSelectSector(sec);
                }}
                title={`Jump to ${sec.name} on the 3D globe`}
              >
                <span className="spg-sector-emoji">{sec.emoji}</span>
                <span className="spg-sector-name">{sec.name}</span>
                <span className="spg-sector-badge">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filter Pills List */}
      <div className="spg-category-pills">
        {/* ALL Pill */}
        <button
          className={`spg-cat-pill ${activeCategory === 'ALL' ? 'active' : ''}`}
          onClick={() => {
            playClickSound();
            onSelectCategory('ALL');
          }}
        >
          <span className="spg-cat-dot" style={{ backgroundColor: '#38bdf8' }} />
          <span>All Categories</span>
          <span className="spg-cat-count">{totalProjectsCount}</span>
        </button>

        {Object.entries(CATEGORIES).map(([catName, catData]) => {
          const count = categoryCounts[catName] || 0;
          if (count === 0 && activeSector !== 'all') return null;
          const isActive = activeCategory === catName;

          return (
            <button
              key={catName}
              className={`spg-cat-pill ${isActive ? 'active' : ''}`}
              style={{
                borderColor: isActive ? catData.color : 'rgba(255,255,255,0.08)',
                backgroundColor: isActive ? `${catData.color}22` : 'rgba(15,23,42,0.65)',
                color: isActive ? '#ffffff' : '#cbd5e1',
              }}
              onClick={() => {
                playClickSound();
                onSelectCategory(catName);
              }}
            >
              <span
                className="spg-cat-dot"
                style={{
                  backgroundColor: catData.color,
                  boxShadow: isActive ? `0 0 8px ${catData.color}` : 'none',
                }}
              />
              <span>{catName}</span>
              <span
                className="spg-cat-count"
                style={{
                  backgroundColor: isActive ? `${catData.color}44` : 'rgba(255,255,255,0.08)',
                }}
              >
                {count}
              </span>
            </button>
          );
        })}

        {/* Random Discovery Button */}
        <button
          className="spg-random-btn"
          onClick={() => {
            playClickSound();
            onRandomProject();
          }}
          title="Discover a Random Student Project"
        >
          <Shuffle size={14} />
          <span>Surprise Me</span>
        </button>
      </div>
    </div>
  );
}

ProjectFilterBar.propTypes = {
  activeCategory: PropTypes.string,
  onSelectCategory: PropTypes.func,
  activeSector: PropTypes.string,
  onSelectSector: PropTypes.func,
  searchQuery: PropTypes.string,
  onSearchChange: PropTypes.func,
  categoryCounts: PropTypes.object,
  sectorCounts: PropTypes.object,
  totalProjectsCount: PropTypes.number,
  onRandomProject: PropTypes.func,
};

ProjectFilterBar.defaultProps = {
  activeCategory: 'ALL',
  onSelectCategory: () => {},
  activeSector: 'all',
  onSelectSector: () => {},
  searchQuery: '',
  onSearchChange: () => {},
  categoryCounts: {},
  sectorCounts: {},
  totalProjectsCount: 0,
  onRandomProject: () => {},
};
