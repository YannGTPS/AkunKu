import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

const GLOBE_RADIUS = 200;

const cities = [
  { name: 'Jakarta', lat: -6.2088, lon: 106.8456 },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
  { name: 'Los Angeles', lat: 34.0522, lon: -118.2437 },
  { name: 'London', lat: 51.5074, lon: -0.1278 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
];

const cityPairs = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [1, 3],
];

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function getCurveFromLatLon(
  lat1: number, lon1: number,
  lat2: number, lon2: number,
  radius: number
): THREE.CatmullRomCurve3 {
  const p1 = latLonToVector3(lat1, lon1, radius);
  const p2 = latLonToVector3(lat2, lon2, radius);
  const mid = p1.clone().add(p2).multiplyScalar(0.5);
  const dist = p1.distanceTo(p2);
  mid.normalize().multiplyScalar(radius + dist * 0.4);
  return new THREE.CatmullRomCurve3([p1, mid, p2]);
}

function getRandomLatLonAround(lat: number, lon: number, spread = 15) {
  return {
    lat: lat + (Math.random() - 0.5) * spread,
    lon: lon + (Math.random() - 0.5) * spread * 2,
  };
}

interface GlobeWireframeProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  onReady?: () => void;
}

export default function GlobeWireframe({ containerRef, onReady }: GlobeWireframeProps) {
  const readyCalled = useRef(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xffffff, 900, 2000);

    const camera = new THREE.PerspectiveCamera(50, container.offsetWidth / container.offsetHeight, 1, 2000);
    camera.position.set(250, 250, 500);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0xffffff, 0);
    renderer.setSize(container.offsetWidth, container.offsetHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // City markers
    const markerGeo = new THREE.SphereGeometry(2.5, 16, 16);
    const markerMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    cities.forEach((city) => {
      const pos = latLonToVector3(city.lat, city.lon, GLOBE_RADIUS);
      const marker = new THREE.Mesh(markerGeo, markerMat);
      marker.position.copy(pos);
      scene.add(marker);
    });

    // Arc generation
    const allArcs: { curve: THREE.CatmullRomCurve3 }[] = [];

    cityPairs.forEach(([a, b]) => {
      const cityA = cities[a];
      const cityB = cities[b];
      const curve = getCurveFromLatLon(cityA.lat, cityA.lon, cityB.lat, cityB.lon, GLOBE_RADIUS);
      allArcs.push({ curve });

      for (let i = 0; i < 5; i++) {
        const ra = getRandomLatLonAround(cityA.lat, cityA.lon, 30);
        const rb = getRandomLatLonAround(cityB.lat, cityB.lon, 30);
        allArcs.push({
          curve: getCurveFromLatLon(ra.lat, ra.lon, rb.lat, rb.lon, GLOBE_RADIUS),
        });
      }
    });

    // Arc rendering with Line
    const arcMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color(0x0cc0df),
      transparent: true,
      opacity: 0.6,
    });
    const flareMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color(0x6e2c82),
      transparent: true,
      opacity: 0.9,
    });

    const allLines: { mesh: THREE.Line; curve: THREE.CatmullRomCurve3 }[] = [];
    let flareLine: THREE.Line | null = null;
    let flareTimer = 0;

    function addLine(curve: THREE.CatmullRomCurve3, isFlare = false): THREE.Line {
      const pts = curve.getPoints(50);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mesh = new THREE.Line(geo, isFlare ? flareMaterial.clone() : arcMaterial.clone());
      scene.add(mesh);
      allLines.push({ mesh, curve });
      return mesh;
    }

    function setFlare(line: THREE.Line) {
      if (flareLine && flareLine !== line) {
        (flareLine.material as THREE.LineBasicMaterial).color.set(0x0cc0df);
        (flareLine.material as THREE.LineBasicMaterial).opacity = 0.6;
      }
      (line.material as THREE.LineBasicMaterial).color.set(0x6e2c82);
      (line.material as THREE.LineBasicMaterial).opacity = 0.9;
      flareLine = line;
    }

    function triggerFlare() {
      if (allLines.length === 0) return;
      const { mesh } = allLines[Math.floor(Math.random() * allLines.length)];
      setFlare(mesh);
    }

    // Create all arc lines
    allArcs.forEach((arc) => {
      addLine(arc.curve);
    });

    // Particle system
    const particleCount = 200;
    const particlePositions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const arc = allArcs[i % allArcs.length];
      const t = Math.random();
      const pt = arc.curve.getPoint(t);
      particlePositions[i * 3] = pt.x;
      particlePositions[i * 3 + 1] = pt.y;
      particlePositions[i * 3 + 2] = pt.z;
      speeds[i] = 0.002 + Math.random() * 0.008;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 1.5,
      color: 0x0cc0df,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);

    // Globe group
    const globeGroup = new THREE.Group();
    globeGroup.add(particles);
    scene.add(globeGroup);

    // Mouse tracking
    const mouseX = { current: 0.5 };
    const mouseY = { current: 0.5 };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX / window.innerWidth;
      mouseY.current = e.clientY / window.innerHeight;
    };
    container.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    let animId = 0;
    const point = new THREE.Vector3();

    function animate() {
      animId = requestAnimationFrame(animate);

      // Auto rotation
      globeGroup.rotation.y += 0.0005;
      globeGroup.rotation.y += (mouseX.current - 0.5) * 0.0003;
      globeGroup.rotation.x = (mouseY.current - 0.5) * 0.0003;

      // Update particles
      const posArray = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const arc = allArcs[i % allArcs.length];
        const t = ((Date.now() * 0.001 * speeds[i]) % 1);
        arc.curve.getPoint(t, point);
        posArray[i * 3] = point.x;
        posArray[i * 3 + 1] = point.y;
        posArray[i * 3 + 2] = point.z;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Flare animation
      flareTimer -= 0.1;
      if (flareTimer <= 0) {
        triggerFlare();
        flareTimer = Math.random() * 100;
      }

      renderer.render(scene, camera);
    }
    animate();

    // Entrance animation
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(
      globeGroup.scale,
      { x: 0.3, y: 0.3, z: 0.3 },
      { x: 1, y: 1, z: 1, duration: 1.5, ease: 'power3.out' }
    );
    tl.fromTo(
      globeGroup.rotation,
      { x: Math.PI * 0.5, y: -Math.PI },
      { x: 0, y: 0, duration: 2.0, ease: 'power3.out' },
      '-=1.2'
    );
    tl.fromTo(
      camera.position,
      { z: 1200 },
      {
        z: 500,
        duration: 2.0,
        ease: 'power2.out',
        onComplete: () => {
          if (!readyCalled.current) {
            readyCalled.current = true;
            onReady?.();
          }
        },
      },
      '-=1.8'
    );

    // Resize
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.offsetWidth / container.offsetHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.offsetWidth, container.offsetHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, [containerRef, onReady]);

  return null;
}
