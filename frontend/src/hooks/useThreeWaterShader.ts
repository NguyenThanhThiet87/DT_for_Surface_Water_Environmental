import { useRef, useCallback } from 'react';
import * as THREE from 'three';

export function useThreeWaterShader(scene: THREE.Scene | null) {
  const particleSystemRef = useRef<THREE.Points | null>(null);
  const plumeMeshRef = useRef<THREE.Mesh | null>(null);
  const riverCurveRef = useRef<THREE.CatmullRomCurve3 | null>(null);
  const particleProgressRef = useRef<Float32Array | null>(null);

  // Initialize Water Flow Particle System along river curve
  const initWaterFlowParticles = useCallback(() => {
    if (!scene) return;

    // Define 3D river curve matching CatmullRomCurve3
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(90, 0, -80),
      new THREE.Vector3(50, 0, -45),
      new THREE.Vector3(20, 0, -15),
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(14, 0, 16),
      new THREE.Vector3(-20, 0, 34),
      new THREE.Vector3(-32, 0, 52),
      new THREE.Vector3(-80, 0, 90),
    ]);
    riverCurveRef.current = curve;

    const particleCount = 450;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const progressArr = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      progressArr[i] = u;
      const pt = curve.getPointAt(u);

      // Add slight offset for river width
      const offset = (Math.random() - 0.5) * 12;
      positions[i * 3] = pt.x + offset;
      positions[i * 3 + 1] = 0.5;
      positions[i * 3 + 2] = pt.z + (Math.random() - 0.5) * 4;
    }

    particleProgressRef.current = progressArr;
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Cyan glowing particle material
    const material = new THREE.PointsMaterial({
      color: '#38BDF8',
      size: 1.1,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    particleSystemRef.current = particles;
  }, [scene]);

  // Create Volumetric 3D Pollution Plume Cloud Mesh
  const createPollutionPlume = useCallback(
    (position: [number, number, number]) => {
      if (!scene) return;

      if (plumeMeshRef.current) {
        scene.remove(plumeMeshRef.current);
      }

      const plumeGeo = new THREE.DodecahedronGeometry(8, 2);
      const plumeMat = new THREE.MeshStandardMaterial({
        color: '#DC2626',
        emissive: '#991B1B',
        emissiveIntensity: 0.9,
        roughness: 0.4,
        transparent: true,
        opacity: 0.7,
        wireframe: true,
      });

      const plumeMesh = new THREE.Mesh(plumeGeo, plumeMat);
      const [x, y, z] = position;
      plumeMesh.position.set(x, y - 1, z);
      scene.add(plumeMesh);

      plumeMeshRef.current = plumeMesh;
    },
    [scene]
  );

  const removePollutionPlume = useCallback(() => {
    if (scene && plumeMeshRef.current) {
      scene.remove(plumeMeshRef.current);
      plumeMeshRef.current = null;
    }
  }, [scene]);

  // Animate particles along river curve
  const animateShader = useCallback((elapsedTime: number) => {
    if (particleSystemRef.current && riverCurveRef.current && particleProgressRef.current) {
      const posAttr = particleSystemRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const array = posAttr.array as Float32Array;
      const curve = riverCurveRef.current;
      const progress = particleProgressRef.current;

      for (let i = 0; i < posAttr.count; i++) {
        progress[i] += 0.0015;
        if (progress[i] > 1) {
          progress[i] = 0;
        }

        const pt = curve.getPointAt(progress[i]);
        array[i * 3] = pt.x + (Math.sin(i + elapsedTime) * 4);
        array[i * 3 + 1] = 0.5 + Math.sin(elapsedTime * 2 + i) * 0.1;
        array[i * 3 + 2] = pt.z;
      }
      posAttr.needsUpdate = true;
    }

    if (plumeMeshRef.current) {
      plumeMeshRef.current.rotation.y = elapsedTime * 0.8;
      plumeMeshRef.current.rotation.z = elapsedTime * 0.5;
      const pulse = 1 + Math.sin(elapsedTime * 4) * 0.12;
      plumeMeshRef.current.scale.set(pulse, pulse, pulse);
    }
  }, []);

  return {
    initWaterFlowParticles,
    createPollutionPlume,
    removePollutionPlume,
    animateShader,
  };
}
