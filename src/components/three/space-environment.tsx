/* eslint-disable react/no-unknown-property */
'use client';
import { useFrame } from '@react-three/fiber';
import type { GroupProps } from '@react-three/fiber';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import {
  Color,
  Float32BufferAttribute,
  Group,
  Object3DEventMap,
  ShaderMaterial,
  Vector3,
} from 'three';

// Planet palette — soft pastels so the spheres read as friendly and warm,
// like illustrated planets in a children's book or a Mario Galaxy level
const planetColors = [
  '#F5BD9A', // Peach
  '#B8E5D8', // Mint
  '#C9B8E5', // Lavender
  '#A8C8E8', // Baby blue
  '#F0B8C8', // Soft pink
  '#F5DDA8', // Butter yellow
  '#B8D8B8', // Sage green
  '#D8B8E5', // Lilac
  '#F0A898', // Coral
];

// Fixed "sun" direction in world space — all planets get lit from the same angle
const SUN_DIRECTION = new Vector3(1, 0.3, 0.5).normalize();

// Ashima/Stefan Gustavson simplex 3D noise — used by the planet surface shader
const SIMPLEX_3D_GLSL = `
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0/7.0;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

const planetVertexShader = `
varying vec3 vWorldNormal;
varying vec3 vObjectNormal;

void main() {
  vObjectNormal = normalize(normal);
  vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const planetFragmentShader = `
uniform vec3 baseColor;
uniform vec3 sunDir;
uniform float noiseScale;
uniform float noiseSeed;
uniform float opacity;

varying vec3 vWorldNormal;
varying vec3 vObjectNormal;

${SIMPLEX_3D_GLSL}

void main() {
  vec3 n = normalize(vObjectNormal);

  // Jupiter-style banding: stretch the sample coordinate in Y so the noise
  // forms horizontal latitude bands. Then domain-warp strongly along X and Z
  // but barely in Y — the bands stay banded, but flow and swirl along their length.
  vec3 sampleCoord = vec3(n.x, n.y * 3.5, n.z) * noiseScale + vec3(noiseSeed);

  vec3 warpInput = n * noiseScale * 0.9 + vec3(noiseSeed);
  vec3 warp = vec3(
    snoise(warpInput) * 0.7,                          // strong horizontal warp
    snoise(warpInput + vec3(31.4, 12.7, 8.3)) * 0.12, // weak vertical warp (preserves bands)
    snoise(warpInput + vec3(57.1, 23.5, 91.2)) * 0.7  // strong horizontal warp
  );

  float pattern = snoise(sampleCoord + warp) * 0.5 + 0.5;
  float mask = smoothstep(0.44, 0.56, pattern);

  // Two-tone surface — base color and a slightly darker accent.
  // Subtle delta so the cartoon pattern is felt, not shouted.
  vec3 surfaceColor = mix(baseColor * 0.86, baseColor, mask);

  // Day/night terminator using the world-space normal vs fixed sun direction
  vec3 wn = normalize(vWorldNormal);
  float lightFactor = dot(wn, sunDir) * 0.5 + 0.5;
  lightFactor = smoothstep(0.15, 0.85, lightFactor);

  // Night side keeps a faint self-glow so the planet stays visible
  vec3 nightColor = surfaceColor * 0.25;
  vec3 finalColor = mix(nightColor, surfaceColor, lightFactor);

  gl_FragColor = vec4(finalColor, opacity);
}
`;

const atmosphereVertexShader = `
varying vec3 vWorldNormal;
varying vec3 vViewDirection;

void main() {
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  vViewDirection = normalize(cameraPosition - worldPos.xyz);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

const atmosphereFragmentShader = `
uniform vec3 color;
uniform float intensity;
uniform float opacity;

varying vec3 vWorldNormal;
varying vec3 vViewDirection;

void main() {
  // Fresnel: 0 at center, ~1 at silhouette. Sharp exponent keeps the glow
  // tight to the rim, like the thin band of Earth's atmosphere seen from space.
  float fresnel = 1.0 - max(dot(vWorldNormal, vViewDirection), 0.0);
  fresnel = pow(fresnel, 3.0);

  // Faint scattered-light tint
  vec3 atmoColor = mix(color, vec3(0.95, 0.97, 1.0), 0.2);

  gl_FragColor = vec4(atmoColor * intensity, fresnel * opacity);
}
`;

// Shader material for stars with a twinkle effect (unchanged from original)
const StarShaderMaterial = new ShaderMaterial({
  uniforms: {
    color: { value: new Color('white') },
    opacity: { value: 0 },
    time: { value: 0 },
    dpr: { value: 1.0 },
  },
  vertexShader: `
    varying vec2 vUv;
    varying float vTwinkle;
    uniform float time;
    uniform float dpr;

    void main() {
      vUv = uv;
      vTwinkle = 0.5 + 0.5 * sin(time + position.x * 10.0 + position.y * 10.0);
      gl_PointSize = (2.0 + sin(position.x + position.y)) * dpr;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 color;
    uniform float opacity;
    varying vec2 vUv;
    varying float vTwinkle;

    void main() {
      float r = 0.0, delta = 0.0, alpha = opacity * vTwinkle;
      vec2 cxy = 2.0 * gl_PointCoord - 1.0;
      r = dot(cxy, cxy);
      if (r > 1.0) {
        discard;
      }
      gl_FragColor = vec4(color, alpha);
    }
  `,
  transparent: true,
});

// Helper: random position inside a cylinder with optional inner padding (hole)
const getRandomInCylinder = (
  radius: number,
  height: number,
  innerPadding = 0,
) => {
  const angle = Math.random() * 2 * Math.PI;
  const r = innerPadding + Math.random() * (radius - innerPadding);
  const x = r * Math.cos(angle);
  const z = r * Math.sin(angle);
  const y = (Math.random() - 0.5) * height;
  return new Vector3(x, y, z);
};

// Helper: random unit vector for rotation axes
const randomAxis = () =>
  new Vector3(
    Math.random() - 0.5,
    Math.random() - 0.5,
    Math.random() - 0.5,
  ).normalize();

interface PlanetSpec {
  position: Vector3;
  scale: number;
  color: string;
  axis: Vector3;
  rotationSpeed: number;
  noiseScale: number;
  noiseSeed: number;
}

interface PlanetProps extends PlanetSpec {
  visible: boolean;
}

const Planet = memo(
  ({
    position,
    scale,
    color,
    axis,
    rotationSpeed,
    noiseScale,
    noiseSeed,
    visible,
  }: PlanetProps) => {
    const groupRef = useRef<Group>(null);

    const surfaceMaterial = useMemo(
      () =>
        new ShaderMaterial({
          uniforms: {
            baseColor: { value: new Color(color) },
            sunDir: { value: SUN_DIRECTION },
            noiseScale: { value: noiseScale },
            noiseSeed: { value: noiseSeed },
            opacity: { value: 0 },
          },
          vertexShader: planetVertexShader,
          fragmentShader: planetFragmentShader,
          transparent: true,
        }),
      [color, noiseScale, noiseSeed],
    );

    const atmosphereMaterial = useMemo(
      () =>
        new ShaderMaterial({
          uniforms: {
            color: { value: new Color(color) },
            intensity: { value: 0.45 },
            opacity: { value: 0 },
          },
          vertexShader: atmosphereVertexShader,
          fragmentShader: atmosphereFragmentShader,
          transparent: true,
          depthWrite: false,
        }),
      [color],
    );

    useFrame((_, delta) => {
      // Spin on the planet's own random axis
      if (groupRef.current) {
        groupRef.current.rotateOnAxis(axis, rotationSpeed * delta);
      }
      // Fade based on visibility
      const target = visible ? 1 : 0;
      const fadeSpeed = 0.5;
      const surface = surfaceMaterial.uniforms.opacity;
      const atmos = atmosphereMaterial.uniforms.opacity;
      surface.value += Math.sign(target - surface.value) * fadeSpeed * delta;
      surface.value = Math.max(0, Math.min(1, surface.value));
      atmos.value += Math.sign(target - atmos.value) * fadeSpeed * delta;
      atmos.value = Math.max(0, Math.min(1, atmos.value));
    });

    return (
      <group ref={groupRef} position={position}>
        {/* Surface */}
        <mesh material={surfaceMaterial} scale={scale}>
          <sphereGeometry args={[1, 48, 48]} />
        </mesh>
        {/* Atmosphere — just barely larger than the body, faint rim only */}
        <mesh material={atmosphereMaterial} scale={scale * 1.05}>
          <sphereGeometry args={[1, 32, 32]} />
        </mesh>
      </group>
    );
  },
);
Planet.displayName = 'Planet';

const SpaceEnvironment = memo((props: GroupProps) => {
  const [debug] = useState(false);
  const environmentRef = useRef<Group<Object3DEventMap>>(null);
  const radius = 2000; // Cylinder radius
  const height = 4000;
  const innerPadding = 1500; // Inner padding for a hole in the center
  const fadeSpeed = 0.5;

  useEffect(() => {
    StarShaderMaterial.uniforms.opacity.value = 0;
  }, []);

  useFrame((state, delta) => {
    if (environmentRef.current) {
      environmentRef.current.rotation.y += delta * 0.015;
      StarShaderMaterial.uniforms.time.value = state.clock.getElapsedTime();
    }

    if (props.visible === false) {
      StarShaderMaterial.uniforms.opacity.value = 0;
    } else if (StarShaderMaterial.uniforms.opacity.value < 1) {
      StarShaderMaterial.uniforms.opacity.value += delta * fadeSpeed;
    }

    if (window) {
      StarShaderMaterial.uniforms.dpr.value = window.devicePixelRatio;
    }
  });

  // Generate stars (unchanged from original)
  const stars = useMemo(() => {
    const numStars = 2000;
    const stars = new Float32BufferAttribute(numStars * 3, 3);
    for (let i = 0; i < numStars; i++) {
      const starPosition = getRandomInCylinder(
        radius + 1000,
        height,
        innerPadding + 1000,
      );
      stars.setXYZ(i, starPosition.x, starPosition.y, starPosition.z);
    }
    return stars;
  }, [radius, height, innerPadding]);

  // Generate planet specs — each gets seeded surface noise + random rotation axis
  const planetSpecs = useMemo<PlanetSpec[]>(() => {
    const numPlanets = 20;
    return Array.from({ length: numPlanets }).map((_, index) => ({
      position: getRandomInCylinder(radius, height, innerPadding),
      scale: 30 + Math.random() * 80,
      color: planetColors[index % planetColors.length],
      axis: randomAxis(),
      rotationSpeed: 0.05 + Math.random() * 0.2,
      noiseScale: 0.6 + Math.random() * 1.2,
      noiseSeed: Math.random() * 100,
    }));
  }, [radius, height, innerPadding]);

  if (!height || height < 1) return null;

  return (
    <group {...props} ref={environmentRef}>
      {/* DEBUG: visualize the cylinder + inner hole */}
      <mesh visible={debug}>
        <cylinderGeometry args={[radius, radius, height, 32]} />
        <meshBasicMaterial color="white" wireframe />
      </mesh>
      <mesh visible={debug}>
        <cylinderGeometry args={[innerPadding, innerPadding, height, 32]} />
        <meshBasicMaterial color="red" wireframe />
      </mesh>

      {/* Stars */}
      <points position={[0, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" {...stars} />
        </bufferGeometry>
        <primitive attach="material" object={StarShaderMaterial} />
      </points>

      {/* Planets */}
      {planetSpecs.map((spec, i) => (
        <Planet key={i} {...spec} visible={props.visible !== false} />
      ))}
    </group>
  );
});

SpaceEnvironment.displayName = 'SpaceEnvironment';

export default SpaceEnvironment;
