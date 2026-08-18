import React, { useState, useEffect, useMemo, useCallback, Suspense } from 'react';
import Header from './components/Header';
const Globe3D = React.lazy(() => import('./components/Globe3D'));
import ProjectFilterBar from './components/ProjectFilterBar';
import GlobeControls from './components/GlobeControls';
import ProjectDrawer from './components/ProjectDrawer';
import ImportModal from './components/ImportModal';
import PresentationTour from './components/PresentationTour';
import StatsBanner from './components/StatsBanner';
import { INITIAL_PROJECTS, CATEGORIES, TECH_SECTORS } from './data/studentProjects';
import { getMuted, setMuted, playClickSound } from './utils/soundEffects';

const ADMIN_PASSWORD = 'dino123';

export default function App() {
  // Load full INITIAL_PROJECTS dataset (187 student projects)
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('student_globe_projects_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= INITIAL_PROJECTS.length) return parsed;
      }
    } catch (e) {}
    return INITIAL_PROJECTS;
  });

  // UI, Technology Sector & 3D Globe States
  const [globeStyle, setGlobeStyle] = useState('earth'); // 'earth' | 'hologram' | 'glass' | 'obsidian' | 'matrix'
  const [activeSector, setActiveSector] = useState('all'); // 'all' | 'html' | 'css' | 'js' | 'react'
  const [focusedSector, setFocusedSector] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isRotating, setIsRotating] = useState(true);
  const [rotationSpeed, setRotationSpeed] = useState(1.0);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Tour States
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isTourActive, setIsTourActive] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);
  const [isAudioMuted, setIsAudioMuted] = useState(getMuted());
  const [isAdminAuthorized, setIsAdminAuthorized] = useState(() => {
    try {
      return localStorage.getItem('student_globe_admin_authorized') === 'true';
    } catch (e) {
      return false;
    }
  });

  // Save projects to localStorage whenever changed
  useEffect(() => {
    try {
      localStorage.setItem('student_globe_projects_v2', JSON.stringify(projects));
    } catch (e) {}
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem('student_globe_admin_authorized', String(isAdminAuthorized));
    } catch (e) {}
  }, [isAdminAuthorized]);

  const handleOpenImport = () => {
    if (isAdminAuthorized) {
      setIsImportModalOpen(true);
      return;
    }

    const enteredPassword = window.prompt('Enter admin password to add projects');
    if (enteredPassword === ADMIN_PASSWORD) {
      setIsAdminAuthorized(true);
      setIsImportModalOpen(true);
      return;
    }

    if (enteredPassword !== null) {
      window.alert('Incorrect password. Only authorized users can add projects.');
    }
  };

  // Calculate Sector counts
  const sectorCounts = useMemo(() => {
    const counts = { all: projects.length, html: 0, css: 0, js: 0, react: 0 };
    projects.forEach(p => {
      if (counts[p.sectorKey] !== undefined) {
        counts[p.sectorKey]++;
      }
    });
    return counts;
  }, [projects]);

  // Category counts calculation based on active sector
  const categoryCounts = useMemo(() => {
    const counts = {};
    Object.keys(CATEGORIES).forEach(c => {
      counts[c] = 0;
    });
    projects.forEach(p => {
      if (activeSector === 'all' || p.sectorKey === activeSector) {
        if (counts[p.category] !== undefined) {
          counts[p.category]++;
        }
      }
    });
    return counts;
  }, [projects, activeSector]);

  // Filtered list matching sector, category, and search
  const visibleProjects = useMemo(() => {
    return projects.filter(p => {
      const matchSector = activeSector === 'all' || p.sectorKey === activeSector;
      const matchCat = activeCategory === 'ALL' || p.category === activeCategory;
      const matchQuery =
        !searchQuery ||
        p.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.section && p.section.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.techStack && p.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));
      return matchSector && matchCat && matchQuery;
    });
  }, [projects, activeSector, activeCategory, searchQuery]);

  // Handle Sector Navigation
  const handleSelectSector = sector => {
    setActiveSector(sector.id);
    setFocusedSector(sector);
    setActiveCategory('ALL');
  };

  // Next and Previous project navigation
  const handleNextProject = useCallback(() => {
    if (!visibleProjects.length) return;
    const currIdx = selectedProject
      ? visibleProjects.findIndex(p => p.id === selectedProject.id)
      : -1;
    const nextIdx = (currIdx + 1) % visibleProjects.length;
    setSelectedProject(visibleProjects[nextIdx]);
  }, [visibleProjects, selectedProject]);

  const handlePrevProject = useCallback(() => {
    if (!visibleProjects.length) return;
    const currIdx = selectedProject
      ? visibleProjects.findIndex(p => p.id === selectedProject.id)
      : 0;
    const prevIdx = (currIdx - 1 + visibleProjects.length) % visibleProjects.length;
    setSelectedProject(visibleProjects[prevIdx]);
  }, [visibleProjects, selectedProject]);

  // Like / Applause handler
  const handleLikeProject = projectId => {
    setProjects(prev =>
      prev.map(p => {
        if (p.id === projectId) {
          return { ...p, likesCount: (p.likesCount || 0) + 1 };
        }
        return p;
      })
    );
  };

  // Import batch projects
  const handleImportBatch = newProjects => {
    if (!isAdminAuthorized) return;
    setProjects(prev => [...newProjects, ...prev]);
    if (newProjects.length > 0) {
      setSelectedProject(newProjects[0]);
    }
  };

  // Add single project
  const handleAddSingle = newProj => {
    if (!isAdminAuthorized) return;
    setProjects(prev => [newProj, ...prev]);
    setSelectedProject(newProj);
  };

  // Random Project Discovery
  const handleRandomProject = () => {
    if (visibleProjects.length === 0) return;
    const randIdx = Math.floor(Math.random() * visibleProjects.length);
    setSelectedProject(visibleProjects[randIdx]);
  };

  // Tour Mode Navigation
  const handleTourNext = useCallback(() => {
    if (visibleProjects.length === 0) return;
    setTourIndex(prev => {
      const next = (prev + 1) % visibleProjects.length;
      setSelectedProject(visibleProjects[next]);
      return next;
    });
  }, [visibleProjects]);

  const handleStartTour = () => {
    if (isTourActive) {
      setIsTourActive(false);
    } else {
      setIsTourActive(true);
      setTourIndex(0);
      if (visibleProjects.length > 0) {
        setSelectedProject(visibleProjects[0]);
      }
    }
  };

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = e => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        return;
      }

      if (e.key === 'Escape') {
        if (selectedProject) setSelectedProject(null);
        if (isImportModalOpen) setIsImportModalOpen(false);
        if (isTourActive) setIsTourActive(false);
      } else if (e.key === 'ArrowRight' && selectedProject) {
        handleNextProject();
      } else if (e.key === 'ArrowLeft' && selectedProject) {
        handlePrevProject();
      } else if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        setIsRotating(r => !r);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, isImportModalOpen, isTourActive, handleNextProject, handlePrevProject]);

  return (
    <div className="spg-app-layout">
      {/* Top Navbar */}
      <Header
        totalProjects={projects.length}
        onOpenImport={handleOpenImport}
        onStartTour={handleStartTour}
        isTourActive={isTourActive}
      />

      {/* Sector Tabs, Category Filter Pills & Search Bar */}
      <ProjectFilterBar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        activeSector={activeSector}
        onSelectSector={handleSelectSector}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categoryCounts={categoryCounts}
        sectorCounts={sectorCounts}
        totalProjectsCount={visibleProjects.length}
        onRandomProject={handleRandomProject}
      />

      {/* Floating Metric Stats Banner */}
      <StatsBanner projects={projects} />

      {/* 3D WebGL Globe Canvas with Sector Hubs (lazy-loaded for bundle splitting) */}
      <Suspense fallback={<div style={{position:'absolute',left:20,top:80,zIndex:20}}>Loading globe...</div>}>
        <Globe3D
          projects={projects}
          selectedProject={selectedProject}
          onSelectProject={proj => {
            setSelectedProject(proj);
            if (isTourActive) setIsTourActive(false);
          }}
          activeSector={activeSector}
          focusedSector={focusedSector}
          globeStyle={globeStyle}
          isRotating={isRotating}
          rotationSpeed={rotationSpeed}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
        />
      </Suspense>

      {/* Floating Bottom Controls HUD */}
      <GlobeControls
        globeStyle={globeStyle}
        onStyleChange={setGlobeStyle}
        isRotating={isRotating}
        onToggleRotate={() => setIsRotating(r => !r)}
        rotationSpeed={rotationSpeed}
        onSpeedChange={setRotationSpeed}
        isTourActive={isTourActive}
        onToggleTour={handleStartTour}
        isAudioMuted={isAudioMuted}
        onToggleAudio={muted => setIsAudioMuted(muted)}
        onResetView={() => {
          setSelectedProject(null);
          setActiveSector('all');
          setFocusedSector({ lat: 20, lng: 0, zoom: 5.8 });
        }}
      />

      {/* Presentation Tour Banner Overlay */}
      {isTourActive && (
        <PresentationTour
          currentProject={selectedProject || visibleProjects[tourIndex]}
          currentIndex={tourIndex}
          totalProjects={visibleProjects.length}
          onNext={handleTourNext}
          onStop={() => setIsTourActive(false)}
        />
      )}

      {/* Slide-out Project Detail Drawer */}
      {selectedProject && !isTourActive && (
        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNext={handleNextProject}
          onPrev={handlePrevProject}
          onLike={handleLikeProject}
        />
      )}

      {/* Batch CSV / Sheet Import & Add Project Modal */}
      <ImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImportProjects={handleImportBatch}
        onAddSingleProject={handleAddSingle}
      />
    </div>
  );
}
