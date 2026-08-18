import React from 'react';
import { Layers, Globe, Code2, Users } from 'lucide-react';

export default function StatsBanner({ projects }) {
  const totalCount = projects.length;

  // Calculate unique tech stacks
  const allTech = new Set();
  projects.forEach(p => {
    if (p.techStack && Array.isArray(p.techStack)) {
      p.techStack.forEach(t => allTech.add(t.trim()));
    }
  });

  // Calculate unique cities/locations
  const allLocations = new Set();
  projects.forEach(p => {
    if (p.city) allLocations.add(p.city);
  });

  return (
    <div className="spg-stats-banner">
      <div className="spg-stat-card">
        <div className="spg-stat-icon" style={{ color: '#38bdf8' }}>
          <Layers size={18} />
        </div>
        <div>
          <div className="spg-stat-val">{totalCount}</div>
          <div className="spg-stat-name">Total Projects</div>
        </div>
      </div>

      <div className="spg-stat-card">
        <div className="spg-stat-icon" style={{ color: '#a855f7' }}>
          <Code2 size={18} />
        </div>
        <div>
          <div className="spg-stat-val">{allTech.size || 15}+</div>
          <div className="spg-stat-name">Technologies</div>
        </div>
      </div>

      <div className="spg-stat-card">
        <div className="spg-stat-icon" style={{ color: '#10b981' }}>
          <Globe size={18} />
        </div>
        <div>
          <div className="spg-stat-val">{allLocations.size || 20}+</div>
          <div className="spg-stat-name">Global Cities</div>
        </div>
      </div>
    </div>
  );
}
