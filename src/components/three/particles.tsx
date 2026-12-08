/* eslint-disable react/no-unknown-property */
'use client';
import { useFrame } from '@react-three/fiber';
import { useCallback, useMemo, useRef } from 'react';
import {
  Color,
  Float32BufferAttribute,
  Mesh,
  Points,
  ShaderMaterial,
  Vector3,
} from 'three';

// Shared material across all Particles instances. Per-system config (color,
// size) gets set via uniforms each frame in useFrame.
const ParticleShaderMaterial = new ShaderMaterial({
  uniforms: {
    color: { value: new Color('cyan') },
    pointSize: { value: 1.0 },
    dpr: { value: 1.0 },
    zoomFactor: { value: 1.0 },
  },
  vertexShader: `
    uniform float pointSize;
    uniform float dpr;
    uniform float zoomFactor;
    attribute float age;
    attribute float particleSize;
    varying float vAge;

    void main() {
      vAge = age;
      gl_PointSize = particleSize * pointSize * dpr * zoomFactor;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 color;
    varying float vAge;

    void main() {
      // Particles with negative age are waiting to be (re)spawned — hide them.
      if (vAge < 0.0) discard;

      // Soft round point sprite
      vec2 cxy = 2.0 * gl_PointCoord - 1.0;
      float r = dot(cxy, cxy);
      if (r > 1.0) discard;

      // Fade out over lifetime
      float alpha = 1.0 - vAge;
      gl_FragColor = vec4(color, alpha);
    }
  `,
  transparent: true,
});

export interface ParticleConfig {
  maxParticles: number;
  color: string | number | Color;
  initialVelocity: number;
  size: number;
  sizeVariance: number;
  opacity: number;
  lifetime: number;
  emissionRate: number; // kept for API compatibility; not used in this impl
  turbulence: number;
  gravityModifier: number;
  boxSize?: Vector3;
}

interface ParticlesProps {
  visible?: boolean;
  config: ParticleConfig;
  objectRef: React.RefObject<Mesh | null>;
  position?: Vector3;
}

interface ParticleState {
  velocities: Vector3[];
  lifetimes: Float32Array;
  initialized: boolean;
}

const Particles = ({ visible = true, objectRef, config }: ParticlesProps) => {
  const shaderRef = useRef<ShaderMaterial>(ParticleShaderMaterial);
  const meshRef = useRef<Points>(null);
  const stateRef = useRef<ParticleState | null>(null);

  const getObjectPosition = useCallback(() => {
    if (objectRef?.current instanceof Mesh) {
      const pos = new Vector3();
      objectRef.current.getWorldPosition(pos);
      return pos;
    }
    return new Vector3(0, 0, 0);
  }, [objectRef]);

  // Allocate buffers + per-particle state. Particles start in the pool (age = -1)
  // and get properly placed once `objectRef` is mounted, on the first useFrame.
  const { positions, ages, sizes } = useMemo(() => {
    const count = config.maxParticles;
    const positionsBuf = new Float32Array(count * 3);
    const agesBuf = new Float32Array(count).fill(-1); // pool — invisible until first frame
    const sizesBuf = new Float32Array(count);

    const velocities: Vector3[] = new Array(count);
    const lifetimes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      velocities[i] = new Vector3();
      // Per-particle lifetime variance prevents synchronization → no fart bursts
      lifetimes[i] = config.lifetime * (0.85 + Math.random() * 0.3);
      sizesBuf[i] = config.size + config.sizeVariance * (Math.random() - 0.5) * 2;
    }

    stateRef.current = { velocities, lifetimes, initialized: false };

    return {
      positions: new Float32BufferAttribute(positionsBuf, 3),
      ages: agesBuf,
      sizes: new Float32BufferAttribute(sizesBuf, 1),
    };
  }, [config]);

  useFrame((state, delta) => {
    if (shaderRef.current) {
      shaderRef.current.uniforms.color.value.set(config.color);
      shaderRef.current.uniforms.pointSize.value = config.size;
      shaderRef.current.uniforms.dpr.value = window.devicePixelRatio;
      shaderRef.current.opacity = config.opacity;
      shaderRef.current.uniforms.zoomFactor.value = state.camera.zoom;
    }

    if (!meshRef.current || !stateRef.current) return;
    const { velocities, lifetimes } = stateRef.current;

    // Clamp delta so a backgrounded tab doesn't smash all particles through
    // multiple lifecycles on resume (which used to re-synchronize them).
    const dt = Math.min(delta, 0.05);

    const objectPosition = getObjectPosition();
    const positionsArray = meshRef.current.geometry.attributes.position
      .array as Float32Array;
    const agesArray = meshRef.current.geometry.attributes.age
      .array as Float32Array;

    // First valid frame after mount: seed each particle with a random age
    // across [0, 1] and position it as if it had already been alive for that
    // long. Net effect: the smoke trail is fully formed instantly, with no
    // visible pile of particles at the origin.
    if (!stateRef.current.initialized) {
      for (let i = 0; i < config.maxParticles; i++) {
        spawnParticle({
          index: i,
          objectPosition,
          positions: positionsArray,
          velocities,
          lifetimes,
          ages: agesArray,
          config,
          initialAge: Math.random(),
        });
      }
      stateRef.current.initialized = true;
      meshRef.current.geometry.attributes.position.needsUpdate = true;
      meshRef.current.geometry.attributes.age.needsUpdate = true;
      return;
    }

    // Per-particle update — no pool, no emission timer. Each particle is its
    // own continuous cycle: age → die → respawn at rocket → age → die → ...
    for (let i = 0; i < config.maxParticles; i++) {
      const i3 = i * 3;

      agesArray[i] += dt / lifetimes[i];

      if (agesArray[i] >= 1.0) {
        // Respawn at the rocket position. Random initial age in [0, 0.05]
        // jitters the rebirth so particles that die on the same frame don't
        // stay in lockstep.
        spawnParticle({
          index: i,
          objectPosition,
          positions: positionsArray,
          velocities,
          lifetimes,
          ages: agesArray,
          config,
          initialAge: Math.random() * 0.05,
        });
        continue;
      }

      // Standard motion update
      velocities[i].y -= config.gravityModifier * dt;
      velocities[i].x += (Math.random() - 0.5) * config.turbulence * dt;
      velocities[i].y += (Math.random() - 0.5) * config.turbulence * dt;
      velocities[i].z += (Math.random() - 0.5) * config.turbulence * dt;

      positionsArray[i3] += velocities[i].x * dt;
      positionsArray[i3 + 1] += velocities[i].y * dt;
      positionsArray[i3 + 2] += velocities[i].z * dt;
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;
    meshRef.current.geometry.attributes.age.needsUpdate = true;
  });

  return (
    <points visible={visible} ref={meshRef}>
      <bufferGeometry attach="geometry">
        <bufferAttribute attach="attributes-position" {...positions} />
        <bufferAttribute attach="attributes-age" array={ages} itemSize={1} />
        <bufferAttribute
          attach="attributes-particleSize"
          {...sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <primitive attach="material" object={shaderRef.current} transparent />
    </points>
  );
};

interface SpawnParticleParams {
  index: number;
  objectPosition: Vector3;
  positions: Float32Array;
  velocities: Vector3[];
  lifetimes: Float32Array;
  ages: Float32Array;
  config: ParticleConfig;
  initialAge: number;
}

function spawnParticle({
  index,
  objectPosition,
  positions,
  velocities,
  lifetimes,
  ages,
  config,
  initialAge,
}: SpawnParticleParams) {
  // Fresh random velocity
  const v = velocities[index];
  v.set(
    (Math.random() - 0.5) * config.initialVelocity,
    (Math.random() - 0.5) * config.initialVelocity,
    (Math.random() - 0.5) * config.initialVelocity,
  );

  // Fresh randomized lifetime — keeps the system desynced over time
  lifetimes[index] = config.lifetime * (0.85 + Math.random() * 0.3);

  // Box jitter around the rocket position
  const box = config.boxSize;
  const baseX =
    objectPosition.x + (box ? (Math.random() - 0.5) * box.x : 0);
  const baseY =
    objectPosition.y + (box ? (Math.random() - 0.5) * box.y : 0);
  const baseZ =
    objectPosition.z + (box ? (Math.random() - 0.5) * box.z : 0);

  // If the particle is "pre-aged" (used during first-frame seeding), drift
  // it along its velocity by however much time it would have already spent
  // alive. That way the smoke trail is fully formed on the first frame.
  const drift = initialAge * lifetimes[index];
  const i3 = index * 3;
  positions[i3] = baseX + v.x * drift;
  positions[i3 + 1] = baseY + v.y * drift;
  positions[i3 + 2] = baseZ + v.z * drift;

  ages[index] = initialAge;
}

export default Particles;
