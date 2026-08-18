import * as THREE from 'three';

// Procedural texture cache to prevent re-generating canvas textures unnecessarily
const textureCache = new Map();

// Helper to draw simplified continental landmasses with high aesthetic fidelity
function drawContinents(ctx, width, height, landColor, detailColor) {
  ctx.save();
  ctx.fillStyle = landColor;
  ctx.strokeStyle = detailColor || landColor;

  // Coordinate mapper: lon [-180, 180] -> [0, width], lat [90, -90] -> [0, height]
  const mapCoord = (lon, lat) => ({
    x: ((lon + 180) / 360) * width,
    y: ((90 - lat) / 180) * height,
  });

  const drawPolygon = (points, fill = true) => {
    if (points.length < 2) return;
    ctx.beginPath();
    const p0 = mapCoord(points[0][0], points[0][1]);
    ctx.moveTo(p0.x, p0.y);
    for (let i = 1; i < points.length; i++) {
      const p = mapCoord(points[i][0], points[i][1]);
      ctx.lineTo(p.x, p.y);
    }
    ctx.closePath();
    if (fill) ctx.fill();
    ctx.stroke();
  };

  // North America
  drawPolygon([
    [-168, 65],
    [-160, 71],
    [-130, 70],
    [-95, 70],
    [-80, 60],
    [-60, 50],
    [-70, 42],
    [-75, 35],
    [-80, 25],
    [-90, 20],
    [-105, 20],
    [-120, 34],
    [-125, 48],
    [-140, 58],
    [-165, 60],
  ]);
  // Alaska
  drawPolygon([
    [-168, 65],
    [-145, 60],
    [-140, 70],
    [-165, 71],
  ]);
  // Greenland
  drawPolygon([
    [-55, 60],
    [-20, 70],
    [-30, 82],
    [-60, 80],
    [-50, 70],
  ]);
  // South America
  drawPolygon([
    [-77, 8],
    [-50, 0],
    [-35, -5],
    [-35, -15],
    [-55, -25],
    [-65, -45],
    [-75, -52],
    [-72, -40],
    [-70, -20],
    [-80, -5],
    [-77, 8],
  ]);
  // Europe
  drawPolygon([
    [-10, 36],
    [0, 43],
    [10, 44],
    [25, 40],
    [30, 47],
    [40, 55],
    [30, 60],
    [20, 70],
    [10, 60],
    [5, 50],
    [-5, 48],
    [-10, 36],
  ]);
  // Scandinavia
  drawPolygon([
    [5, 58],
    [15, 58],
    [25, 70],
    [18, 71],
    [10, 63],
  ]);
  // British Isles
  drawPolygon([
    [-10, 51],
    [-2, 50],
    [-1, 58],
    [-7, 58],
  ]);
  // Africa
  drawPolygon([
    [-17, 30],
    [-5, 36],
    [10, 37],
    [30, 32],
    [32, 25],
    [42, 12],
    [50, 10],
    [40, -5],
    [35, -20],
    [30, -32],
    [18, -34],
    [12, -15],
    [8, 5],
    [-15, 12],
    [-17, 30],
  ]);
  // Madagascar
  drawPolygon([
    [44, -12],
    [50, -15],
    [47, -25],
    [43, -25],
  ]);
  // Asia
  drawPolygon([
    [40, 40],
    [60, 40],
    [75, 35],
    [90, 25],
    [105, 20],
    [120, 25],
    [130, 35],
    [140, 45],
    [170, 65],
    [170, 72],
    [100, 75],
    [60, 70],
    [40, 55],
    [35, 35],
  ]);
  // India
  drawPolygon([
    [68, 24],
    [78, 28],
    [88, 22],
    [80, 8],
    [72, 18],
    [68, 24],
  ]);
  // Southeast Asia & Indonesia
  drawPolygon([
    [98, 18],
    [108, 12],
    [104, 1],
    [98, 10],
  ]);
  drawPolygon([
    [95, 5],
    [105, -5],
    [115, -8],
    [115, 5],
  ]);
  // Japan
  drawPolygon([
    [130, 32],
    [140, 36],
    [142, 44],
    [138, 40],
  ]);
  // Australia
  drawPolygon([
    [115, -22],
    [130, -12],
    [142, -11],
    [152, -25],
    [150, -37],
    [138, -38],
    [125, -34],
    [114, -30],
    [115, -22],
  ]);
  // New Zealand
  drawPolygon([
    [166, -46],
    [175, -40],
    [178, -38],
    [173, -44],
  ]);
  // Antarctica
  drawPolygon([
    [-180, -80],
    [180, -80],
    [180, -90],
    [-180, -90],
  ]);

  ctx.restore();
}

// 1. Realistic Earth Diffuse Map
export function createEarthTexture() {
  if (textureCache.has('earth_diffuse')) return textureCache.get('earth_diffuse');

  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Deep ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  oceanGrad.addColorStop(0, '#0c2340');
  oceanGrad.addColorStop(0.3, '#0b396b');
  oceanGrad.addColorStop(0.5, '#0d4b8f');
  oceanGrad.addColorStop(0.7, '#0b396b');
  oceanGrad.addColorStop(1, '#0c2340');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Continental landmass base
  drawContinents(ctx, canvas.width, canvas.height, '#2d6a4f', '#1b4332');

  // Terrain biome details (deserts, forests, snow caps)
  // Deserts (Sahara, Middle East, Australia Outback)
  ctx.fillStyle = '#b08968';
  ctx.beginPath();
  // Sahara
  ctx.ellipse(canvas.width * 0.53, canvas.height * 0.38, 90, 45, 0, 0, Math.PI * 2);
  ctx.fill();
  // Gobi / Central Asia
  ctx.beginPath();
  ctx.ellipse(canvas.width * 0.72, canvas.height * 0.32, 80, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  // Outback
  ctx.beginPath();
  ctx.ellipse(canvas.width * 0.86, canvas.height * 0.65, 55, 35, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ice caps / Polar glaciers
  ctx.fillStyle = '#eaf4f4';
  // North Pole ice
  ctx.fillRect(0, 0, canvas.width, 45);
  // South Pole ice
  ctx.fillRect(0, canvas.height - 75, canvas.width, 75);

  // Subtle lat/long coordinate grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;
  for (let lat = 0; lat < canvas.height; lat += canvas.height / 12) {
    ctx.beginPath();
    ctx.moveTo(0, lat);
    ctx.lineTo(canvas.width, lat);
    ctx.stroke();
  }
  for (let lng = 0; lng < canvas.width; lng += canvas.width / 24) {
    ctx.beginPath();
    ctx.moveTo(lng, 0);
    ctx.lineTo(lng, canvas.height);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  textureCache.set('earth_diffuse', texture);
  return texture;
}

// 2. Earth Specular Map (Ocean reflection vs Land matte)
export function createEarthSpecularMap() {
  if (textureCache.has('earth_specular')) return textureCache.get('earth_specular');

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Oceans reflect light strongly (white)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Land is rough/matte (deep black)
  drawContinents(ctx, canvas.width, canvas.height, '#0a0a0a', '#000000');

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  textureCache.set('earth_specular', texture);
  return texture;
}

// 3. Earth Bump / Normal Map for mountains and coastlines
export function createEarthBumpMap() {
  if (textureCache.has('earth_bump')) return textureCache.get('earth_bump');

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Ocean level = mid gray
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Continents elevated = light gray
  drawContinents(ctx, canvas.width, canvas.height, '#b0b0b0', '#c8c8c8');

  // Mountain ridges (Rockies, Andes, Himalayas, Alps)
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  // Himalayas
  ctx.beginPath();
  ctx.moveTo(canvas.width * 0.7, canvas.height * 0.35);
  ctx.lineTo(canvas.width * 0.77, canvas.height * 0.37);
  ctx.stroke();
  // Andes
  ctx.beginPath();
  ctx.moveTo(canvas.width * 0.28, canvas.height * 0.55);
  ctx.lineTo(canvas.width * 0.29, canvas.height * 0.78);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  textureCache.set('earth_bump', texture);
  return texture;
}

// 4. Earth Night Lights Map (Glowing city lights on the night side)
export function createEarthNightMap() {
  if (textureCache.has('earth_night')) return textureCache.get('earth_night');

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Pitch black background
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw clusters of glowing golden dots in populated regions
  const cityClusters = [
    // US East & West Coast
    { x: 0.24, y: 0.33, count: 80, radius: 35 },
    { x: 0.16, y: 0.34, count: 50, radius: 25 },
    // Europe
    { x: 0.51, y: 0.28, count: 120, radius: 30 },
    // India
    { x: 0.72, y: 0.4, count: 140, radius: 35 },
    // East Asia & Japan
    { x: 0.82, y: 0.35, count: 150, radius: 40 },
    // Southeast Asia
    { x: 0.78, y: 0.5, count: 60, radius: 25 },
    // Middle East
    { x: 0.62, y: 0.37, count: 40, radius: 20 },
    // South America (Brazil Coast)
    { x: 0.35, y: 0.65, count: 50, radius: 30 },
    // Australia (East Coast)
    { x: 0.89, y: 0.7, count: 35, radius: 20 },
    // South Africa
    { x: 0.55, y: 0.72, count: 25, radius: 15 },
  ];

  cityClusters.forEach(c => {
    const cx = c.x * canvas.width;
    const cy = c.y * canvas.height;
    for (let i = 0; i < c.count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * c.radius;
      const x = cx + Math.cos(angle) * dist;
      const y = cy + Math.sin(angle) * dist;
      const size = Math.random() * 2 + 0.5;

      ctx.fillStyle = Math.random() > 0.3 ? '#ffdd88' : '#64b5f6';
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const texture = new THREE.CanvasTexture(canvas);
  textureCache.set('earth_night', texture);
  return texture;
}

// 5. Cloud Layer Texture
export function createCloudTexture() {
  if (textureCache.has('earth_clouds')) return textureCache.get('earth_clouds');

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Cloud bands and swirl clusters
  for (let i = 0; i < 400; i++) {
    const x = Math.random() * canvas.width;
    const y = 80 + Math.random() * (canvas.height - 160);
    const radius = 15 + Math.random() * 45;
    const opacity = 0.15 + Math.random() * 0.35;

    const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    grad.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
    grad.addColorStop(0.6, `rgba(240, 248, 255, ${opacity * 0.5})`);
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x, y, radius * 1.8, radius, Math.random() * 0.5 - 0.25, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  textureCache.set('earth_clouds', texture);
  return texture;
}

// 6. Cyberpunk Holographic Grid Texture
export function createCyberGridTexture() {
  if (textureCache.has('cyber_grid')) return textureCache.get('cyber_grid');

  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Dark deep tech navy background
  ctx.fillStyle = '#050a18';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Neon grid lines
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.25)';
  ctx.lineWidth = 1.5;

  const latSteps = 36;
  const lngSteps = 72;

  for (let i = 0; i <= latSteps; i++) {
    const y = (i / latSteps) * canvas.height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  for (let i = 0; i <= lngSteps; i++) {
    const x = (i / lngSteps) * canvas.width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // Neon holographic continent outlines
  drawContinents(
    ctx,
    canvas.width,
    canvas.height,
    'rgba(0, 229, 255, 0.12)',
    'rgba(0, 255, 200, 0.7)'
  );

  // Digital matrix data points
  ctx.fillStyle = '#00e5ff';
  for (let i = 0; i < 300; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    ctx.beginPath();
    ctx.arc(x, y, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  textureCache.set('cyber_grid', texture);
  return texture;
}

// 7. Obsidian & Gold Luxury Sci-Fi Texture
export function createObsidianTexture() {
  if (textureCache.has('obsidian_gold')) return textureCache.get('obsidian_gold');

  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Deep obsidian marble black
  ctx.fillStyle = '#090a0f';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Gold polygonal continents
  drawContinents(
    ctx,
    canvas.width,
    canvas.height,
    'rgba(217, 119, 6, 0.15)',
    'rgba(245, 158, 11, 0.85)'
  );

  // Gold glowing coordinate grid
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.15)';
  ctx.lineWidth = 1;
  for (let y = 0; y < canvas.height; y += canvas.height / 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  textureCache.set('obsidian_gold', texture);
  return texture;
}

// 8. Matrix Digital Rain Texture
export function createMatrixTexture() {
  if (textureCache.has('matrix_grid')) return textureCache.get('matrix_grid');

  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#020d08';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawContinents(
    ctx,
    canvas.width,
    canvas.height,
    'rgba(34, 197, 94, 0.18)',
    'rgba(74, 222, 128, 0.8)'
  );

  // Green digital matrix scan lines
  ctx.strokeStyle = 'rgba(34, 197, 94, 0.2)';
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  textureCache.set('matrix_grid', texture);
  return texture;
}

// 9. Grounded Contact Shadow
export function createGroundedShadowTexture() {
  if (textureCache.has('ground_shadow')) return textureCache.get('ground_shadow');

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(256, 256, 10, 256, 256, 250);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
  grad.addColorStop(0.4, 'rgba(0, 0, 0, 0.35)');
  grad.addColorStop(0.8, 'rgba(0, 0, 0, 0.08)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  textureCache.set('ground_shadow', texture);
  return texture;
}
