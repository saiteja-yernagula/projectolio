import React, { useRef, useEffect, useState, useMemo } from 'react';
import * as THREE from 'three';
import {
  CATEGORIES,
  TECH_SECTORS,
  latLngToVector3,
  calculateFibonacciSpherePosition,
} from '../data/studentProjects';
import {
  createEarthTexture,
  createEarthBumpMap,
  createEarthSpecularMap,
  createEarthNightMap,
  createCloudTexture,
  createCyberGridTexture,
  createObsidianTexture,
  createMatrixTexture,
  createGroundedShadowTexture,
} from '../utils/globeTextures';
import { playHoverSound, playClickSound, playWarpSound } from '../utils/soundEffects';

const GLOBE_RADIUS = 2.0;

const LAND_POINTS = [
  { lat: 64, lng: -150 },
  { lat: 60, lng: -120 },
  { lat: 55, lng: -95 },
  { lat: 48, lng: -80 },
  { lat: 40, lng: -75 },
  { lat: 10, lng: -75 },
  { lat: -15, lng: -60 },
  { lat: -30, lng: -70 },
  { lat: 19, lng: -99 },
  { lat: 22, lng: -102 },
  { lat: 34, lng: -118 },
  { lat: 41, lng: -106 },
  { lat: 50, lng: -110 },
  { lat: 64, lng: -45 },
  { lat: 62, lng: -20 },
  { lat: 54, lng: 10 },
  { lat: 48, lng: 2 },
  { lat: 43, lng: 15 },
  { lat: 35, lng: 20 },
  { lat: 30, lng: 32 },
  { lat: 10, lng: 12 },
  { lat: -5, lng: 18 },
  { lat: -20, lng: 25 },
  { lat: 14, lng: 44 },
  { lat: 26, lng: 50 },
  { lat: 35, lng: 65 },
  { lat: 25, lng: 80 },
  { lat: 28, lng: 90 },
  { lat: 40, lng: 110 },
  { lat: 50, lng: 120 },
  { lat: 35, lng: 135 },
  { lat: 18, lng: 145 },
  { lat: -15, lng: 130 },
  { lat: -30, lng: 150 },
  { lat: -38, lng: 145 },
  { lat: 1, lng: 35 },
  { lat: -5, lng: 40 },
  { lat: 6, lng: 52 },
  { lat: 15, lng: 75 },
  { lat: 22, lng: 88 },
  { lat: 42, lng: 140 },
  { lat: 52, lng: 160 },
  { lat: -34, lng: 151 },
  { lat: -27, lng: 133 },
  { lat: 58, lng: 25 },
  { lat: 68, lng: 35 },
  { lat: 61, lng: 66 },
  { lat: 51, lng: 85 },
  { lat: 30, lng: 120 },
  { lat: 18, lng: 100 },
];

function getProjectMarkerPosition(project, index, total) {
  const point = LAND_POINTS[index % LAND_POINTS.length];
  const pos = latLngToVector3(point.lat, point.lng, GLOBE_RADIUS);
  return new THREE.Vector3(pos.x, pos.y, pos.z);
}

export default function Globe3D({
  projects,
  selectedProject,
  onSelectProject,
  activeSector = 'all',
  focusedSector = null,
  globeStyle = 'earth',
  isRotating = true,
  rotationSpeed = 1.0,
  activeCategory = 'ALL',
  searchQuery = '',
}) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const globeGroupRef = useRef(null);
  const cloudsRef = useRef(null);
  const markersGroupRef = useRef(null);
  const sectorBeaconsGroupRef = useRef(null);
  const arcsGroupRef = useRef(null);
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2(-100, -100));
  // Shared geometries cache to avoid repeated allocations
  const sharedGeometriesRef = useRef(null);
  // Pointer move scheduling flag to throttle raycasts
  const pointerMovePendingRef = useRef(false);

  // Animation & Interaction state
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const rotationVelocityRef = useRef({ x: 0, y: 0.002 });
  const cameraTargetPosRef = useRef(null);
  const cameraTargetLookRef = useRef(null);
  const isTransitioningRef = useRef(false);

  // Hover Tooltip state
  const [hoveredProject, setHoveredProject] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0, visible: false });
  const [hasWebGL, setHasWebGL] = useState(true);

  // Filtered projects by Sector and Category and Search
  const filteredProjects = useMemo(() => {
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

  // Main Three.js Scene Setup
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Create shared geometries once per mount to reduce GC churn
    if (!sharedGeometriesRef.current) {
      // shared geometries to reuse across markers and globe parts
      const pillarBase = new THREE.CylinderGeometry(0.018, 0.032, 1.0, 16);
      // translate so base sits at y=0 and scaling preserves base position
      pillarBase.translate(0, 0.5, 0);
      const pillarCap = new THREE.SphereGeometry(0.034, 10, 8);

      sharedGeometriesRef.current = {
        sphere: new THREE.SphereGeometry(GLOBE_RADIUS, 32, 32),
        sphereCloud: new THREE.SphereGeometry(GLOBE_RADIUS * 1.015, 32, 32),
        atmosphere: new THREE.SphereGeometry(GLOBE_RADIUS * 1.12, 24, 24),
        wireSmall: new THREE.SphereGeometry(GLOBE_RADIUS * 1.01, 24, 24),
        scanSmall: new THREE.SphereGeometry(GLOBE_RADIUS * 1.08, 16, 16),
        pillarBase,
        pillarCap,
      };
    }

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 5.8);
    cameraRef.current = camera;

    // 3. WebGL capability check + Renderer
    try {
      const canvasTest = document.createElement('canvas');
      const gl = canvasTest.getContext('webgl') || canvasTest.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch (err) {
      setHasWebGL(false);
      return;
    }

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    // Adjust pixel ratio by device capability to reduce GPU pressure on low-end devices
    const isLowEnd = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
      (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
      /Mobi|Android/i.test(navigator.userAgent);
    renderer.setPixelRatio(isLowEnd ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.8);
    sunLight.position.set(6, 3, 5);
    scene.add(sunLight);

    const blueBackLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
    blueBackLight.position.set(-6, -3, -4);
    scene.add(blueBackLight);

    // 5. Starfield Background (reduced & device-aware for performance)
    const starGeo = new THREE.BufferGeometry();
    // Scale stars by devicePixelRatio but cap to avoid huge counts
    const starCount = Math.min(1000, Math.round(800 * (window.devicePixelRatio || 1)));
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const base = i * 3;
      const radius = 15 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      starPositions[base] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[base + 1] = radius * Math.cos(phi);
      starPositions[base + 2] = radius * Math.sin(phi) * Math.sin(theta);

      const colorMix = Math.random();
      if (colorMix > 0.7) {
        starColors[base] = 0.4;
        starColors[base + 1] = 0.8;
        starColors[base + 2] = 1.0; // Cyan
      } else if (colorMix > 0.4) {
        starColors[base] = 0.9;
        starColors[base + 1] = 0.7;
        starColors[base + 2] = 1.0; // Violet
      } else {
        starColors[base] = 1.0;
        starColors[base + 1] = 1.0;
        starColors[base + 2] = 1.0; // White
      }
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // 6. Grounded Contact Shadow below globe
    const shadowGeo = new THREE.PlaneGeometry(5.2, 5.2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: createGroundedShadowTexture(),
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -2.35;
    scene.add(shadowMesh);

    // 7. Globe Group with Axial Tilt (23.4 degrees)
    const globeGroup = new THREE.Group();
    globeGroup.rotation.z = 23.4 * (Math.PI / 180);
    scene.add(globeGroup);
    globeGroupRef.current = globeGroup;

    // Groups for markers, sector beacons & connection arcs
    const markersGroup = new THREE.Group();
    globeGroup.add(markersGroup);
    markersGroupRef.current = markersGroup;

    const sectorBeaconsGroup = new THREE.Group();
    globeGroup.add(sectorBeaconsGroup);
    sectorBeaconsGroupRef.current = sectorBeaconsGroup;

    const arcsGroup = new THREE.Group();
    globeGroup.add(arcsGroup);
    arcsGroupRef.current = arcsGroup;

    // 8. Animation Loop
    let animationFrameId;
    const startTime = performance.now();

    const animate = currentTime => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = (currentTime - startTime) * 0.001 || 0;

      // Smooth auto-rotation
      if (globeGroupRef.current) {
        if (!isDraggingRef.current && isRotating && !isTransitioningRef.current) {
          globeGroupRef.current.rotation.y += 0.0022 * rotationSpeed;
        } else if (!isDraggingRef.current) {
          // Inertia damping
          globeGroupRef.current.rotation.y += rotationVelocityRef.current.y;
          globeGroupRef.current.rotation.x += rotationVelocityRef.current.x;
          rotationVelocityRef.current.y *= 0.92;
          rotationVelocityRef.current.x *= 0.92;
        }
      }

      // Rotate clouds slightly faster for realistic atmospheric movement
      if (cloudsRef.current) {
        cloudsRef.current.rotation.y += 0.0006;
      }

      // Starfield subtle breathing rotation
      stars.rotation.y = elapsedTime * 0.01;

      // Animate project marker visuals (per-marker groups)
      if (markersGroupRef.current) {
        markersGroupRef.current.children.forEach(child => {
          // Pulse ring
          if (child.userData && child.userData.pulseRing) {
            const scale = 1 + Math.sin(elapsedTime * 3 + child.userData.phase) * 0.15;
            child.userData.pulseRing.scale.set(scale, scale, scale);
          }

          // Beacon rotation
          if (child.userData && child.userData.beacon) {
            child.userData.beacon.rotation.y = elapsedTime * 2;
          }

          // Smooth pillar height interpolation when selection changes
          if (child.userData && child.userData.pillarState && child.userData.pillar) {
            const state = child.userData.pillarState;
            // lerp current towards target for smooth animation
            state.current = THREE.MathUtils.lerp(state.current, state.target, 0.12);
            // update pillar scale and cap position
            child.userData.pillar.scale.y = state.current;
            if (child.userData.pillarCap) child.userData.pillarCap.position.y = state.current;
            // move beacon above pillar
            if (child.userData.beacon) child.userData.beacon.position.y = state.current + 0.05;
            // adjust hitbox if present
            const hit = child.children.find(c => c.userData && c.userData.isMarker);
            if (hit) hit.position.y = state.current / 2;
          }
        });
      }

      // Animate 3D Sector Hub Beacons
      if (sectorBeaconsGroupRef.current) {
        sectorBeaconsGroupRef.current.children.forEach(b => {
          if (b.userData && b.userData.halo) {
            b.userData.halo.rotation.z = elapsedTime * 1.5;
            const scale = 1 + Math.sin(elapsedTime * 2 + b.userData.offset) * 0.12;
            b.userData.halo.scale.set(scale, scale, scale);
          }
        });
      }

      // Smooth Camera Fly-To Interpolation
      if (isTransitioningRef.current && cameraTargetPosRef.current) {
        camera.position.lerp(cameraTargetPosRef.current, 0.06);
        if (cameraTargetLookRef.current) {
          camera.lookAt(cameraTargetLookRef.current);
        }

        if (camera.position.distanceTo(cameraTargetPosRef.current) < 0.04) {
          isTransitioningRef.current = false;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize Handling
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      // Dispose shared geometries to avoid memory leaks
      if (sharedGeometriesRef.current) {
        Object.values(sharedGeometriesRef.current).forEach(g => {
          try {
            if (g && typeof g.dispose === 'function') g.dispose();
          } catch (e) {}
        });
        sharedGeometriesRef.current = null;
      }
      renderer.dispose();
    };
  }, []);

  // Update Globe Material & Shaders based on globeStyle
  useEffect(() => {
    const globeGroup = globeGroupRef.current;
    if (!globeGroup) return;

    // Remove existing globe mesh & clouds
    const toRemove = [];
    globeGroup.children.forEach(child => {
      if (
        child.userData &&
        (child.userData.isGlobeCore ||
          child.userData.isClouds ||
          child.userData.isAtmosphere ||
          child.userData.isHoloRings)
      ) {
        toRemove.push(child);
      }
    });
    toRemove.forEach(c => {
      globeGroup.remove(c);
      if (c.geometry) c.geometry.dispose();
      if (c.material) c.material.dispose();
    });

    const sphereGeo = (sharedGeometriesRef.current && sharedGeometriesRef.current.sphere) || new THREE.SphereGeometry(GLOBE_RADIUS, 32, 32);

    if (globeStyle === 'earth') {
      // 1. Realistic Earth
      const earthMat = new THREE.MeshStandardMaterial({
        map: createEarthTexture(),
        bumpMap: createEarthBumpMap(),
        bumpScale: 0.05,
        roughness: 0.65,
        metalness: 0.1,
      });

      const earthMesh = new THREE.Mesh(sphereGeo, earthMat);
      earthMesh.userData.isGlobeCore = true;
      globeGroup.add(earthMesh);

      // Cloud Layer
      const cloudGeo = (sharedGeometriesRef.current && sharedGeometriesRef.current.sphereCloud) || new THREE.SphereGeometry(GLOBE_RADIUS * 1.015, 32, 32);
      const cloudMat = new THREE.MeshStandardMaterial({
        map: createCloudTexture(),
        transparent: true,
        opacity: 0.45,
        blending: THREE.NormalBlending,
        depthWrite: false,
      });
      const cloudsMesh = new THREE.Mesh(cloudGeo, cloudMat);
      cloudsMesh.userData.isClouds = true;
      cloudsRef.current = cloudsMesh;
      globeGroup.add(cloudsMesh);

      // Rayleigh Atmospheric Glow
      const atmosGeo = (sharedGeometriesRef.current && sharedGeometriesRef.current.atmosphere) || new THREE.SphereGeometry(GLOBE_RADIUS * 1.12, 24, 24);
      const atmosMat = new THREE.ShaderMaterial({
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.8);
            gl_FragColor = vec4(0.3, 0.65, 1.0, 1.0) * intensity;
          }
        `,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
      });
      const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
      atmosMesh.userData.isAtmosphere = true;
      globeGroup.add(atmosMesh);
    } else if (globeStyle === 'hologram') {
      // 2. Cyberpunk Holographic Grid
      const holoMat = new THREE.MeshStandardMaterial({
        map: createCyberGridTexture(),
        emissive: new THREE.Color(0x00f0ff),
        emissiveIntensity: 0.45,
        roughness: 0.2,
        metalness: 0.8,
        wireframe: false,
      });
      const holoMesh = new THREE.Mesh(sphereGeo, holoMat);
      holoMesh.userData.isGlobeCore = true;
      globeGroup.add(holoMesh);

      const wireGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.01, 32, 32);
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.25,
      });
      const wireMesh = new THREE.Mesh(wireGeo, wireMat);
      wireMesh.userData.isAtmosphere = true;
      globeGroup.add(wireMesh);

      const ringGeo = new THREE.RingGeometry(GLOBE_RADIUS * 1.25, GLOBE_RADIUS * 1.28, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.5,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2.5;
      ringMesh.userData.isHoloRings = true;
      globeGroup.add(ringMesh);
    } else if (globeStyle === 'glass') {
      // 3. Frosted Translucent Glass & Cosmic Core
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(0x1a2e4a),
        transmission: 0.85,
        opacity: 1,
        transparent: true,
        roughness: 0.12,
        ior: 1.45,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      });
      const glassMesh = new THREE.Mesh(sphereGeo, glassMat);
      glassMesh.userData.isGlobeCore = true;
      globeGroup.add(glassMesh);

      const coreGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 0.65, 32, 32);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0x9333ea,
        transparent: true,
        opacity: 0.75,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.userData.isAtmosphere = true;
      globeGroup.add(coreMesh);

      const innerRingGeo = new THREE.RingGeometry(GLOBE_RADIUS * 0.75, GLOBE_RADIUS * 0.8, 48);
      const innerRingMat = new THREE.MeshBasicMaterial({
        color: 0xec4899,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
      });
      const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
      innerRing.userData.isHoloRings = true;
      globeGroup.add(innerRing);
    } else if (globeStyle === 'obsidian') {
      // 4. Sci-Fi Obsidian & Gold
      const obsMat = new THREE.MeshStandardMaterial({
        map: createObsidianTexture(),
        roughness: 0.18,
        metalness: 0.85,
        emissive: new THREE.Color(0xd97706),
        emissiveIntensity: 0.15,
      });
      const obsMesh = new THREE.Mesh(sphereGeo, obsMat);
      obsMesh.userData.isGlobeCore = true;
      globeGroup.add(obsMesh);

      const goldRingGeo = new THREE.RingGeometry(GLOBE_RADIUS * 1.3, GLOBE_RADIUS * 1.34, 64);
      const goldRingMat = new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
      });
      const goldRing = new THREE.Mesh(goldRingGeo, goldRingMat);
      goldRing.rotation.x = Math.PI / 3;
      goldRing.userData.isHoloRings = true;
      globeGroup.add(goldRing);
    } else if (globeStyle === 'matrix') {
      // 5. Matrix Cyber Grid
      const matrixMat = new THREE.MeshStandardMaterial({
        map: createMatrixTexture(),
        roughness: 0.3,
        metalness: 0.7,
        emissive: new THREE.Color(0x22c55e),
        emissiveIntensity: 0.35,
      });
      const matrixMesh = new THREE.Mesh(sphereGeo, matrixMat);
      matrixMesh.userData.isGlobeCore = true;
      globeGroup.add(matrixMesh);

      const scanGeo = (sharedGeometriesRef.current && sharedGeometriesRef.current.scanSmall) || new THREE.SphereGeometry(GLOBE_RADIUS * 1.08, 24, 24);
      const scanMat = new THREE.MeshBasicMaterial({
        color: 0x4ade80,
        wireframe: true,
        transparent: true,
        opacity: 0.15,
      });
      const scanMesh = new THREE.Mesh(scanGeo, scanMat);
      scanMesh.userData.isAtmosphere = true;
      globeGroup.add(scanMesh);
    }
  }, [globeStyle]);

  // Create 4 Floating 3D Technology Sector Hub Beacons
  useEffect(() => {
    const sectorBeaconsGroup = sectorBeaconsGroupRef.current;
    if (!sectorBeaconsGroup) return;

    while (sectorBeaconsGroup.children.length > 0) {
      const obj = sectorBeaconsGroup.children[0];
      sectorBeaconsGroup.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) obj.material.dispose();
    }

    // Sector Beacons definitions
    const SECTOR_HUBS = [
      { id: 'html', name: 'HTML Sector', emoji: '📄', lat: 38, lng: -95, color: 0xf97316 }, // Americas
      { id: 'css', name: 'CSS Sector', emoji: '🎨', lat: 48, lng: 15, color: 0xd946ef }, // Europe
      { id: 'js', name: 'JavaScript Sector', emoji: '⚡', lat: 22, lng: 80, color: 0xeab308 }, // Asia
      { id: 'react', name: 'React Sector', emoji: '⚛️', lat: -5, lng: 135, color: 0x0284c7 }, // Pacific
    ];

    SECTOR_HUBS.forEach(hub => {
      const pos = latLngToVector3(hub.lat, hub.lng, GLOBE_RADIUS);
      const hubGroup = new THREE.Group();
      hubGroup.position.set(pos.x, pos.y, pos.z);

      hubGroup.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(pos.x, pos.y, pos.z).normalize()
      );

      // Rotating Halo Ring
      const haloGeo = new THREE.RingGeometry(0.12, 0.18, 24);
      const haloMat = new THREE.MeshBasicMaterial({
        color: hub.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.rotation.x = Math.PI / 2;
      hubGroup.add(halo);
      hubGroup.userData.halo = halo;
      hubGroup.userData.offset = Math.random() * Math.PI;

      // Central Hub Pillar
      const coreGeo = new THREE.CylinderGeometry(0.04, 0.06, 0.3, 12);
      const coreMat = new THREE.MeshStandardMaterial({
        color: hub.color,
        emissive: hub.color,
        emissiveIntensity: 0.9,
        metalness: 0.8,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      core.position.y = 0.15;
      hubGroup.add(core);

      sectorBeaconsGroup.add(hubGroup);
    });
  }, []);

  // Update 3D Project Markers (use InstancedMesh for performance)
  useEffect(() => {
    const markersGroup = markersGroupRef.current;
    const arcsGroup = arcsGroupRef.current;
    if (!markersGroup || !arcsGroup) return;

    // Clear old markers & arcs
    while (markersGroup.children.length > 0) {
      const obj = markersGroup.children[0];
      markersGroup.remove(obj);
      try {
        // Avoid disposing shared geometries that are reused across mounts
        const sharedGeos = sharedGeometriesRef.current ? Object.values(sharedGeometriesRef.current) : [];
        if (obj.geometry && !sharedGeos.includes(obj.geometry)) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      } catch (e) {}
    }

    while (arcsGroup.children.length > 0) {
      const obj = arcsGroup.children[0];
      arcsGroup.remove(obj);
      try {
        const sharedGeos = sharedGeometriesRef.current ? Object.values(sharedGeometriesRef.current) : [];
        if (obj.geometry && !sharedGeos.includes(obj.geometry)) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      } catch (e) {}
    }

    const total = filteredProjects.length;
    if (total === 0) return;

    // Per-marker groups (pillar, gem, pulse ring, hitbox) for visual fidelity

    filteredProjects.forEach((proj, idx) => {
      const pos = getProjectMarkerPosition(proj, idx, total);

      // Sector specific color themes for distinct quadrant aesthetics
      let sectorColor = '#38bdf8';
      if (proj.sectorKey === 'html') sectorColor = '#f97316';
      else if (proj.sectorKey === 'css') sectorColor = '#d946ef';
      else if (proj.sectorKey === 'js') sectorColor = '#eab308';
      else if (proj.sectorKey === 'react') sectorColor = '#06b6d4';

      const catInfo = CATEGORIES[proj.category] || { color: sectorColor };
      const markerColor = catInfo.color || sectorColor;
      const isSelected = selectedProject && selectedProject.id === proj.id;

      // Marker container group
      const markerGroup = new THREE.Group();
      markerGroup.position.set(pos.x, pos.y, pos.z);

      // Orient marker perpendicular to globe surface
      markerGroup.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(pos.x, pos.y, pos.z).normalize()
      );

      // 1. Extruded Pillar / Pedestal using shared geometry (scale controls height)
      const pillarBaseGeo = (sharedGeometriesRef.current && sharedGeometriesRef.current.pillarBase) || new THREE.CylinderGeometry(0.018, 0.032, 1.0, 16);
      const pillarCapGeo = (sharedGeometriesRef.current && sharedGeometriesRef.current.pillarCap) || new THREE.SphereGeometry(0.034, 10, 8);
      const pillarHeight = isSelected ? 0.32 : 0.16;

      const pillarMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(markerColor),
        emissive: new THREE.Color(markerColor),
        emissiveIntensity: isSelected ? 0.8 : 0.45,
        roughness: 0.2,
        metalness: 0.6,
        clearcoat: 0.3,
      });

      const pillar = new THREE.Mesh(pillarBaseGeo, pillarMat);
      // scale Y controls height since base geometry height is 1 and base sits at y=0
      pillar.scale.set(1, pillarHeight, 1);
      pillar.position.y = 0; // base at surface
      markerGroup.add(pillar);

      // cap at top to create rounded look
      const cap = new THREE.Mesh(pillarCapGeo, pillarMat);
      cap.position.y = pillarHeight; // sits at top of scaled pillar
      markerGroup.add(cap);

      // store references for animation
      markerGroup.userData.pillar = pillar;
      markerGroup.userData.pillarCap = cap;
      markerGroup.userData.pillarState = { current: pillarHeight, target: pillarHeight };

      // 2. Beacon Gem on top
      const gemGeo = new THREE.OctahedronGeometry(isSelected ? 0.075 : 0.045, 0);
      const gemMat = new THREE.MeshStandardMaterial({
        color: isSelected ? 0xffffff : markerColor,
        emissive: isSelected ? new THREE.Color(0xffffff) : new THREE.Color(markerColor),
        emissiveIntensity: isSelected ? 0.8 : 0.5,
      });
      const gem = new THREE.Mesh(gemGeo, gemMat);
      gem.position.y = pillarHeight + 0.05;
      markerGroup.add(gem);
      markerGroup.userData.beacon = gem;

      // 3. Ground Wave Pulse Ring
      const ringGeo = new THREE.RingGeometry(0.035, 0.065, 16);
      const ringMat = new THREE.MeshBasicMaterial({
        color: markerColor,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      markerGroup.add(ring);
      markerGroup.userData.pulseRing = ring;
      markerGroup.userData.phase = Math.random() * Math.PI * 2;

      // Clickable Hitbox Sphere
      const hitGeo = new THREE.SphereGeometry(0.16, 8, 8);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.y = pillarHeight / 2;
      hitMesh.userData = { project: proj, isMarker: true };
      markerGroup.add(hitMesh);

      markersGroup.add(markerGroup);
    });

  }, [filteredProjects, selectedProject]);

  // Handle Sector Camera Navigation (Fly-to-Sector)
  useEffect(() => {
    if (!focusedSector || !globeGroupRef.current || !cameraRef.current) return;

    const targetPos = latLngToVector3(focusedSector.lat, focusedSector.lng, GLOBE_RADIUS);
    const worldVec = new THREE.Vector3(targetPos.x, targetPos.y, targetPos.z);
    worldVec.applyEuler(globeGroupRef.current.rotation);

    const viewDistance = focusedSector.zoom || 4.2;
    const targetCamPos = worldVec.clone().normalize().multiplyScalar(viewDistance);

    cameraTargetPosRef.current = targetCamPos;
    cameraTargetLookRef.current = new THREE.Vector3(0, 0, 0);
    isTransitioningRef.current = true;

    playWarpSound();
  }, [focusedSector]);

  // Handle Project Selection & Camera Fly-To
  useEffect(() => {
    if (!selectedProject || !globeGroupRef.current || !cameraRef.current) return;

    const idx = projects.findIndex(p => p.id === selectedProject.id);
    const targetProject = projects[idx] || selectedProject;
    const targetPos = getProjectMarkerPosition(
      targetProject,
      Math.max(0, idx >= 0 ? idx : 0),
      Math.max(1, projects.length)
    );

    const worldVec = new THREE.Vector3(targetPos.x, targetPos.y, targetPos.z);
    worldVec.applyEuler(globeGroupRef.current.rotation);

    const viewDistance = 4.0;
    const targetCamPos = worldVec.clone().normalize().multiplyScalar(viewDistance);

    cameraTargetPosRef.current = targetCamPos;
    cameraTargetLookRef.current = new THREE.Vector3(0, 0, 0);
    isTransitioningRef.current = true;

    playWarpSound();
  }, [selectedProject]);

  // Pointer & Drag Interactions
  const handlePointerDown = e => {
    isDraggingRef.current = true;
    previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = e => {
    const container = mountRef.current;
    if (!container || !rendererRef.current || !cameraRef.current) return;

    const rect = container.getBoundingClientRect();
    const mouseX = ((e.clientX - rect.left) / container.clientWidth) * 2 - 1;
    const mouseY = -((e.clientY - rect.top) / container.clientHeight) * 2 + 1;

    mouseRef.current.set(mouseX, mouseY);

    // Handle Globe Drag Rotation
    if (isDraggingRef.current && globeGroupRef.current) {
      const deltaX = e.clientX - previousMousePositionRef.current.x;
      const deltaY = e.clientY - previousMousePositionRef.current.y;

      globeGroupRef.current.rotation.y += deltaX * 0.005;
      globeGroupRef.current.rotation.x += deltaY * 0.005;

      rotationVelocityRef.current = {
        x: deltaY * 0.002,
        y: deltaX * 0.002,
      };

      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
      setTooltipPos(prev => ({ ...prev, visible: false }));
      return;
    }

    // Raycast for Hover Tooltip (throttled via requestAnimationFrame)
    // Update mouseRef immediately then schedule the raycast once per animation frame
    if (pointerMovePendingRef.current) {
      // already scheduled; leave mouseRef updated and return
      return;
    }

    pointerMovePendingRef.current = true;
    requestAnimationFrame(() => {
      pointerMovePendingRef.current = false;
      if (!markersGroupRef.current || !cameraRef.current) return;
      const rect2 = container.getBoundingClientRect();
      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
      const intersects = raycasterRef.current.intersectObjects(
        markersGroupRef.current.children,
        true
      );
      const hit = intersects.find(i => i.object.userData && i.object.userData.isMarker);

      if (hit) {
        // Resolve project for both per-mesh and instanced hits
        let proj = hit.object.userData && hit.object.userData.project;
        if (!proj && typeof hit.instanceId === 'number' && hit.object.userData && hit.object.userData.projects) {
          proj = hit.object.userData.projects[hit.instanceId];
        }

        if (proj) {
          if (!hoveredProject || hoveredProject.id !== proj.id) {
            playHoverSound();
            setHoveredProject(proj);
          }
          setTooltipPos({
            x: e.clientX - rect2.left,
            y: e.clientY - rect2.top,
            visible: true,
          });
          container.style.cursor = 'pointer';
        }
      } else {
        if (hoveredProject) setHoveredProject(null);
        setTooltipPos(prev => ({ ...prev, visible: false }));
        container.style.cursor = 'grab';
      }
    });
  };

  const handlePointerUp = e => {
    if (!isDraggingRef.current) return;
    const deltaX = Math.abs(e.clientX - previousMousePositionRef.current.x);
    const deltaY = Math.abs(e.clientY - previousMousePositionRef.current.y);

    isDraggingRef.current = false;

    // If it was a clean click without significant drag, handle raycast selection
    if (deltaX < 5 && deltaY < 5 && markersGroupRef.current && cameraRef.current) {
      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
      const intersects = raycasterRef.current.intersectObjects(
        markersGroupRef.current.children,
        true
      );
      const hit = intersects.find(i => i.object.userData && i.object.userData.isMarker);

      if (hit) {
        let proj = hit.object.userData && hit.object.userData.project;
        if (!proj && typeof hit.instanceId === 'number' && hit.object.userData && hit.object.userData.projects) {
          proj = hit.object.userData.projects[hit.instanceId];
        }
        if (proj) {
          playClickSound();
          onSelectProject(proj);
        }
      }
    }
  };

  if (!hasWebGL) {
    return (
      <div className="spg-webgl-fallback spg-canvas-container" ref={mountRef}>
        <div style={{ padding: 20, textAlign: 'center' }}>
          <h3>WebGL not available</h3>
          <p>
            Your browser or device does not support WebGL, which is required to render the
            interactive globe.
          </p>
          <p>
            Please try a modern desktop browser (Chrome, Edge, Firefox, Safari) or enable WebGL in
            your browser settings.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="spg-canvas-container"
      ref={mountRef}
      tabIndex={0}
      role="application"
      aria-label="Interactive student globe 3D canvas"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        isDraggingRef.current = false;
        setTooltipPos(prev => ({ ...prev, visible: false }));
      }}
    >
      {/* 3D Floating Hover Tooltip */}
      {tooltipPos.visible && hoveredProject && (
        <div
          className="spg-hover-tooltip"
          style={{
            transform: `translate(${tooltipPos.x + 15}px, ${tooltipPos.y - 45}px)`,
          }}
        >
          <div className="spg-tooltip-header">
            <span
              className="spg-tooltip-badge"
              style={{
                backgroundColor: `${CATEGORIES[hoveredProject.category]?.color || '#06b6d4'}22`,
                borderColor: CATEGORIES[hoveredProject.category]?.color || '#06b6d4',
                color: CATEGORIES[hoveredProject.category]?.color || '#06b6d4',
              }}
            >
              {hoveredProject.sectorEmoji} {hoveredProject.category}
            </span>
            <span className="spg-tooltip-city">
              📍 {hoveredProject.sectorLabel || hoveredProject.city}
            </span>
          </div>
          <div className="spg-tooltip-title">{hoveredProject.projectTitle}</div>
          <div className="spg-tooltip-student">
            by <strong>{hoveredProject.studentName}</strong> • {hoveredProject.section}
          </div>
          <div className="spg-tooltip-hint">Click marker to inspect & launch 🚀</div>
        </div>
      )}
    </div>
  );
}
