import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroCanvas3D({ theme }) {
  const mountRef = useRef(null);
  const refs = useRef({});
  const initialThemeRef = useRef(theme);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLight = initialThemeRef.current === 'light';

    const primaryHex = isLight ? 0x4263eb : 0x42d9ff;
    const secondaryHex = 0xa78bfa;
    const coreGlowHex = isLight ? 0x6366f1 : 0x7ce8ff;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Balanced studio lighting for sleek crystal + metallic reflections
    const ambientLight = new THREE.AmbientLight(0xffffff, isLight ? 1.15 : 0.7);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 6, 6);
    scene.add(dirLight);

    const cyanLight = new THREE.PointLight(primaryHex, 3.2, 18);
    cyanLight.position.set(-3.5, 2.5, 3.5);
    scene.add(cyanLight);

    const lavenderLight = new THREE.PointLight(secondaryHex, 2.8, 18);
    lavenderLight.position.set(3.5, -2.5, 3.5);
    scene.add(lavenderLight);

    // Master sculpture group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Inner luminous energy core
    const innerCoreGeo = new THREE.IcosahedronGeometry(0.68, 2);
    const innerCoreMat = new THREE.MeshStandardMaterial({
      color: coreGlowHex,
      emissive: primaryHex,
      emissiveIntensity: isLight ? 0.45 : 0.85,
      roughness: 0.18,
      metalness: 0.2,
    });
    const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    sculpture.add(innerCore);

    // 2. Faceted translucent crystal shell (sleek gem silhouette)
    const crystalGeo = new THREE.OctahedronGeometry(1.32, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: isLight ? 0xe0e7ff : 0x162447,
      emissive: secondaryHex,
      emissiveIntensity: isLight ? 0.08 : 0.16,
      roughness: 0.08,
      metalness: 0.1,
      transmission: 0.55,
      transparent: true,
      opacity: isLight ? 0.78 : 0.84,
      ior: 1.45,
      thickness: 1.2,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      flatShading: true,
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    crystalMesh.scale.set(0.92, 1.18, 0.92);
    sculpture.add(crystalMesh);

    // 3. Crisp glowing edge wireframe around the crystal
    const crystalEdgesGeo = new THREE.EdgesGeometry(crystalGeo);
    const crystalEdgesMat = new THREE.LineBasicMaterial({
      color: primaryHex,
      transparent: true,
      opacity: isLight ? 0.75 : 0.85,
    });
    const crystalEdges = new THREE.LineSegments(crystalEdgesGeo, crystalEdgesMat);
    crystalEdges.scale.copy(crystalMesh.scale);
    sculpture.add(crystalEdges);

    // 4. Outer delicate geodesic wireframe cage + vertex nodes
    const cageGeo = new THREE.IcosahedronGeometry(1.88, 1);
    const cageEdgesGeo = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: secondaryHex,
      transparent: true,
      opacity: isLight ? 0.22 : 0.2,
    });
    const cageMesh = new THREE.LineSegments(cageEdgesGeo, cageMat);
    sculpture.add(cageMesh);

    // Vertex dots on geodesic cage
    const cageVertices = cageGeo.attributes.position;
    const uniquePoints = [];
    const seen = new Set();
    for (let i = 0; i < cageVertices.count; i++) {
      const x = cageVertices.getX(i);
      const y = cageVertices.getY(i);
      const z = cageVertices.getZ(i);
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniquePoints.push(x, y, z);
      }
    }
    const vertexDotsGeo = new THREE.BufferGeometry();
    vertexDotsGeo.setAttribute('position', new THREE.Float32BufferAttribute(uniquePoints, 3));
    const vertexDotsMat = new THREE.PointsMaterial({
      color: primaryHex,
      size: 0.065,
      transparent: true,
      opacity: isLight ? 0.75 : 0.85,
    });
    const vertexDots = new THREE.Points(vertexDotsGeo, vertexDotsMat);
    cageMesh.add(vertexDots);

    // 5. Three precision astrolabe gyroscopic rings
    const ringConfigs = [
      { radius: 1.98, tube: 0.015, tiltX: Math.PI / 2.3, tiltY: Math.PI / 5, color: primaryHex, opacity: 0.65 },
      { radius: 2.18, tube: 0.012, tiltX: -Math.PI / 3.1, tiltY: -Math.PI / 4, color: secondaryHex, opacity: 0.55 },
      { radius: 2.36, tube: 0.01, tiltX: Math.PI / 6, tiltY: Math.PI / 2.4, color: primaryHex, opacity: 0.35 },
    ];

    const rings = ringConfigs.map((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 20, 140);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(cfg.tiltX, cfg.tiltY, 0);
      sculpture.add(mesh);
      return { mesh, geo, mat, baseRotX: cfg.tiltX, baseRotY: cfg.tiltY };
    });

    // 6. Floating miniature crystal shards orbiting smoothly
    const shardGeo = new THREE.OctahedronGeometry(0.11, 0);
    const shardMatPrimary = new THREE.MeshStandardMaterial({
      color: primaryHex,
      emissive: primaryHex,
      emissiveIntensity: 0.4,
      roughness: 0.2,
      metalness: 0.7,
    });
    const shardMatSecondary = new THREE.MeshStandardMaterial({
      color: secondaryHex,
      emissive: secondaryHex,
      emissiveIntensity: 0.4,
      roughness: 0.2,
      metalness: 0.7,
    });

    const shards = [];
    for (let i = 0; i < 6; i++) {
      const mat = i % 2 === 0 ? shardMatPrimary : shardMatSecondary;
      const shard = new THREE.Mesh(shardGeo, mat);
      const angle = (i / 6) * Math.PI * 2;
      const radius = 2.05 + (i % 2) * 0.25;
      shard.scale.set(0.8, 1.35, 0.8);
      shard.userData = {
        angle,
        radius,
        speed: 0.32 + (i % 3) * 0.09,
        yAmp: 0.35 + (i % 2) * 0.2,
        phase: i * 1.1,
      };
      shard.position.set(
        Math.cos(angle) * radius,
        Math.sin(shard.userData.phase) * shard.userData.yAmp,
        Math.sin(angle) * radius
      );
      sculpture.add(shard);
      shards.push(shard);
    }

    // 7. Ambient starlight particles
    const particleCount = 95;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.3 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: primaryHex,
      size: 0.04,
      transparent: true,
      opacity: isLight ? 0.45 : 0.62,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    refs.current = {
      ambientLight,
      cyanLight,
      innerCoreMat,
      crystalMat,
      crystalEdgesMat,
      vertexDotsMat,
      ringPrimaryMats: [rings[0].mat, rings[2].mat],
      shardMatPrimary,
      particleMat,
    };

    // Smooth pointer parallax
    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx)) * 0.4;
      targetY = Math.max(-1, Math.min(1, ny)) * 0.35;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        crystalMesh.rotation.y = t * 0.28;
        crystalMesh.rotation.x = Math.sin(t * 0.4) * 0.14;
        crystalEdges.rotation.copy(crystalMesh.rotation);

        innerCore.rotation.y = -t * 0.42;
        innerCore.rotation.z = t * 0.25;
        const pulse = 1 + Math.sin(t * 2.1) * 0.05;
        innerCore.scale.setScalar(pulse);

        cageMesh.rotation.y = -t * 0.12;
        cageMesh.rotation.x = t * 0.07;

        rings[0].mesh.rotation.z = t * 0.24;
        rings[1].mesh.rotation.z = -t * 0.19;
        rings[2].mesh.rotation.z = t * 0.14;

        shards.forEach((shard) => {
          const { angle, radius, speed, yAmp, phase } = shard.userData;
          const a = angle + t * speed;
          shard.position.set(
            Math.cos(a) * radius,
            Math.sin(t * 1.1 + phase) * yAmp,
            Math.sin(a) * radius
          );
          shard.rotation.y = t * 1.2;
          shard.rotation.x = t * 0.7;
        });

        particles.rotation.y = t * 0.04;

        sculpture.rotation.y += (targetX - sculpture.rotation.y) * 0.05;
        sculpture.rotation.x += (targetY - sculpture.rotation.x) * 0.05;
        sculpture.position.y = Math.sin(t * 1.15) * 0.11;
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      innerCoreGeo.dispose();
      innerCoreMat.dispose();
      crystalGeo.dispose();
      crystalMat.dispose();
      crystalEdgesGeo.dispose();
      crystalEdgesMat.dispose();
      cageGeo.dispose();
      cageEdgesGeo.dispose();
      cageMat.dispose();
      vertexDotsGeo.dispose();
      vertexDotsMat.dispose();
      rings.forEach((r) => {
        r.geo.dispose();
        r.mat.dispose();
      });
      shardGeo.dispose();
      shardMatPrimary.dispose();
      shardMatSecondary.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Dynamically adapt materials when theme toggles
  useEffect(() => {
    const r = refs.current;
    if (!r.crystalMat) return;
    const isLight = theme === 'light';
    const primaryHex = isLight ? 0x4263eb : 0x42d9ff;
    const coreGlowHex = isLight ? 0x6366f1 : 0x7ce8ff;

    r.ambientLight.intensity = isLight ? 1.15 : 0.7;
    r.cyanLight.color.setHex(primaryHex);
    r.innerCoreMat.color.setHex(coreGlowHex);
    r.innerCoreMat.emissive.setHex(primaryHex);
    r.innerCoreMat.emissiveIntensity = isLight ? 0.45 : 0.85;

    r.crystalMat.color.setHex(isLight ? 0xe0e7ff : 0x162447);
    r.crystalMat.emissiveIntensity = isLight ? 0.08 : 0.16;
    r.crystalMat.opacity = isLight ? 0.78 : 0.84;

    r.crystalEdgesMat.color.setHex(primaryHex);
    r.vertexDotsMat.color.setHex(primaryHex);
    r.ringPrimaryMats.forEach((m) => m.color.setHex(primaryHex));
    r.shardMatPrimary.color.setHex(primaryHex);
    r.shardMatPrimary.emissive.setHex(primaryHex);
    r.particleMat.color.setHex(primaryHex);
    r.particleMat.opacity = isLight ? 0.45 : 0.62;
  }, [theme]);

  return (
    <div
      ref={mountRef}
      className="hero-3d-canvas"
      aria-label="Interactive 3D crystalline geometric composition"
      role="img"
    />
  );
}
