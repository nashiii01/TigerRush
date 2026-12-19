import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Season, TimeOfDay } from '../../game/types';

export interface EnvTheme {
  skyColor: string;
  fogColor: string;
  ambientIntensity: number;
  ambientColor: string;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  dirIntensity: number;
  dirColor: string;
  dirPos: [number, number, number];
  orbColor: string;
  orbPos: [number, number, number];
  canopyColors: string[];
  showStars: boolean;
}

export function getEnvironmentTheme(timeOfDay: TimeOfDay, season: Season): EnvTheme {
  const isRain = season === 'rainy';

  const base =
    timeOfDay === 'day'
      ? {
          skyColor: isRain ? '#566875' : season === 'autumn' ? '#88a4bd' : '#5aa6e0',
          fogColor: isRain ? '#5a6c79' : season === 'autumn' ? '#95a9b8' : '#7ebfe8',
          ambientIntensity: isRain ? 0.65 : 0.85,
          ambientColor: isRain ? '#cbd5e1' : '#ffffff',
          hemiSky: isRain ? '#94a3b8' : '#bae6fd',
          hemiGround: season === 'autumn' ? '#6b4c2b' : '#2f5d32',
          hemiIntensity: isRain ? 0.6 : 0.72,
          dirIntensity: isRain ? 0.95 : season === 'summer' ? 2.35 : 1.95,
          dirColor: isRain ? '#dce5ee' : season === 'summer' ? '#fff4cc' : '#fff8e7',
          dirPos: [26, 48, 22] as [number, number, number],
          orbColor: '#fff6b8',
          orbPos: [26, 36, -54] as [number, number, number],
          showStars: false,
        }
      : timeOfDay === 'evening'
      ? {
          skyColor: isRain ? '#3d394a' : '#8a4c56',
          fogColor: isRain ? '#423e4f' : '#a66253',
          ambientIntensity: isRain ? 0.5 : 0.68,
          ambientColor: isRain ? '#cbd5e1' : '#ffd1a8',
          hemiSky: isRain ? '#64748b' : '#fb923c',
          hemiGround: '#2e2420',
          hemiIntensity: 0.55,
          dirIntensity: isRain ? 0.85 : 1.85,
          dirColor: isRain ? '#cbd5e1' : '#ffb374',
          dirPos: [-32, 18, -28] as [number, number, number],
          orbColor: '#ffad5e',
          orbPos: [-22, 11, -56] as [number, number, number],
          showStars: false,
        }
      : {
          skyColor: isRain ? '#091118' : '#08131d',
          fogColor: isRain ? '#0b141c' : '#0a1621',
          ambientIntensity: isRain ? 0.42 : 0.52,
          ambientColor: '#8ab4f8',
          hemiSky: '#6388cc',
          hemiGround: '#1a2e22',
          hemiIntensity: 0.45,
          dirIntensity: isRain ? 0.9 : 1.35,
          dirColor: '#c7ddff',
          dirPos: [-16, 36, -24] as [number, number, number],
          orbColor: '#eef6ff',
          orbPos: [-14, 24, -56] as [number, number, number],
          showStars: !isRain,
        };

  const canopyColors =
    season === 'autumn'
      ? ['#c2410c', '#ea580c', '#d97706', '#b91c1c', '#ca8a04']
      : season === 'spring'
      ? ['#2f7d3a', '#4ea84f', '#f472b6', '#3d8e44', '#fb7185']
      : season === 'rainy'
      ? ['#1d433b', '#225245', '#1b3c36']
      : ['#1f5a29', '#2b6e30', '#235e28'];

  return { ...base, canopyColors };
}

// Gorgeous multi-band 3D Rainbow arch for Rainy season!
const RainbowArch: React.FC<{ pos: [number, number, number]; scale?: number }> = ({
  pos,
  scale = 1,
}) => {
  const bands = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'];
  return (
    <group position={pos} scale={scale}>
      {bands.map((color, idx) => (
        <mesh key={color}>
          <torusGeometry args={[28 - idx * 1.15, 0.58, 8, 64, Math.PI]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.44}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
};

// Falling Raindrops for Rainy season
const RainParticles: React.FC<{ spreadX: number; spreadZ: number; height: number; count: number }> = ({
  spreadX,
  spreadZ,
  height,
  count,
}) => {
  const ref = useRef<THREE.Points>(null);
  const data = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * spreadX;
      arr[i * 3 + 1] = Math.random() * height;
      arr[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;
    }
    return arr;
  }, [count, spreadX, spreadZ, height]);

  useFrame((_, rawDelta) => {
    if (!ref.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3] -= dt * 3.5;
      arr[i * 3 + 1] -= dt * 28;
      if (arr[i * 3 + 1] < 0) {
        arr[i * 3 + 1] = height;
        arr[i * 3] = (Math.random() - 0.5) * spreadX;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#bae6fd" size={0.42} transparent opacity={0.62} depthWrite={false} />
    </points>
  );
};

// Drifting Blossom Petals (Spring) OR Swirling Falling Leaves (Autumn) OR Golden Sun Motes (Summer)
const SeasonalDrift: React.FC<{
  season: Season;
  spreadX: number;
  spreadZ: number;
  height: number;
  count: number;
}> = ({ season, spreadX, spreadZ, height, count }) => {
  const ref = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette =
      season === 'spring'
        ? ['#f9a8d4', '#fbcfe8', '#fde047', '#ffffff']
        : season === 'autumn'
        ? ['#f97316', '#ef4444', '#facc15', '#ea580c']
        : ['#fef08a', '#d9f99d', '#fde047'];

    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spreadX;
      pos[i * 3 + 1] = 0.6 + Math.random() * height;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spreadZ;
      c.set(palette[i % palette.length]);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [season, count, spreadX, spreadZ, height]);

  useFrame(({ clock }, rawDelta) => {
    if (!ref.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();
    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      if (season === 'summer') {
        arr[i * 3 + 1] += Math.sin(t * 1.4 + i) * dt * 0.4;
        arr[i * 3] += Math.cos(t * 0.9 + i) * dt * 0.35;
      } else {
        arr[i * 3] += Math.sin(t * 1.3 + i * 0.7) * dt * 1.4;
        arr[i * 3 + 1] -= dt * (season === 'autumn' ? 2.6 : 1.7);
        if (arr[i * 3 + 1] < 0.2) {
          arr[i * 3 + 1] = height;
          arr[i * 3] = (Math.random() - 0.5) * spreadX;
        }
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={season === 'autumn' ? 0.72 : season === 'spring' ? 0.6 : 0.42}
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  );
};

// Single InstancedMesh for ALL flowers (Spring) or fallen leaves (Autumn): 220 draw calls -> 1 draw call!
const GroundScatter: React.FC<{
  season: 'spring' | 'autumn';
  spreadX: number;
  spreadZ: number;
  count: number;
}> = React.memo(({ season, spreadX, spreadZ, count }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const items = useMemo(() => {
    const palette =
      season === 'spring'
        ? ['#f472b6', '#facc15', '#c084fc', '#fb7185', '#ffffff']
        : ['#ea580c', '#dc2626', '#f59e0b', '#ca8a04', '#b45309'];
    const arr: Array<{ x: number; z: number; color: string; size: number; rot: number }> = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * spreadX;
      if (Math.abs(x) < 6.4) continue;
      arr.push({
        x,
        z: (Math.random() - 0.5) * spreadZ,
        color: palette[i % palette.length],
        size: season === 'spring' ? 0.36 + Math.random() * 0.22 : 0.44 + Math.random() * 0.28,
        rot: i * 0.6,
      });
    }
    return arr;
  }, [season, spreadX, spreadZ, count]);

  useMemo(() => {
    // populated in ref effect below
  }, []);

  React.useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    items.forEach((it, i) => {
      dummy.position.set(it.x, season === 'spring' ? 0.14 : 0.08, it.z);
      dummy.rotation.set(-Math.PI / 2, 0, it.rot);
      dummy.scale.set(
        season === 'spring' ? it.size : it.size * 1.4,
        season === 'spring' ? it.size : it.size * 0.9,
        1
      );
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      color.set(it.color);
      mesh.setColorAt(i, color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [items, season]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, items.length]} frustumCulled={false}>
      {season === 'spring' ? (
        <circleGeometry args={[1, 6]} />
      ) : (
        <planeGeometry args={[1, 1]} />
      )}
      <meshBasicMaterial />
    </instancedMesh>
  );
});

// Twinkling stars for clear Night sky
const NightStars: React.FC<{ posZ: number; spreadX: number }> = ({ posZ, spreadX }) => {
  const positions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * spreadX;
      arr[i * 3 + 1] = 10 + Math.random() * 28;
      arr[i * 3 + 2] = posZ + (Math.random() - 0.5) * 8;
    }
    return arr;
  }, [posZ, spreadX]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#fffce8" size={0.55} transparent opacity={0.85} depthWrite={false} />
    </points>
  );
};

export const EnvironmentFX: React.FC<{
  timeOfDay: TimeOfDay;
  season: Season;
  isHome?: boolean;
}> = React.memo(({ timeOfDay, season, isHome = false }) => {
  const theme = getEnvironmentTheme(timeOfDay, season);
  const spreadX = isHome ? 34 : 165;
  const spreadZ = isHome ? 28 : 88;
  const height = isHome ? 14 : 26;

  return (
    <>
      <ambientLight intensity={theme.ambientIntensity} color={theme.ambientColor} />
      <hemisphereLight args={[theme.hemiSky, theme.hemiGround, theme.hemiIntensity]} />
      <directionalLight
        position={theme.dirPos}
        intensity={theme.dirIntensity}
        color={theme.dirColor}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Sun or Moon Orb */}
      <mesh
        position={isHome ? [-5.5, 11.5, -28] : theme.orbPos}
        visible={season !== 'rainy'}
      >
        <sphereGeometry args={[isHome ? 2.4 : 4.2, 20, 20]} />
        <meshBasicMaterial color={theme.orbColor} />
      </mesh>
      <mesh
        position={isHome ? [-5.5, 11.5, -28.6] : [theme.orbPos[0], theme.orbPos[1], theme.orbPos[2] - 0.8]}
        visible={season !== 'rainy'}
      >
        <circleGeometry args={[isHome ? 4.8 : 8.5, 24]} />
        <meshBasicMaterial color={theme.orbColor} transparent opacity={0.18} />
      </mesh>

      {/* Stars on clear Night */}
      {theme.showStars && <NightStars posZ={isHome ? -30 : -58} spreadX={isHome ? 48 : 160} />}

      {/* Gorgeous Rainbow Arch during Rainy Season! */}
      {season === 'rainy' && (
        <RainbowArch
          pos={isHome ? [0, -2, -24] : [18, 2, -48]}
          scale={isHome ? 0.55 : 1.75}
        />
      )}

      {/* Leaner Raindrops or Falling Petals / Leaves / Sun Motes */}
      {season === 'rainy' ? (
        <RainParticles
          spreadX={spreadX}
          spreadZ={spreadZ}
          height={height}
          count={isHome ? 150 : 320}
        />
      ) : (
        <SeasonalDrift
          season={season}
          spreadX={spreadX}
          spreadZ={spreadZ}
          height={height}
          count={isHome ? 55 : 120}
        />
      )}

      {/* Ground Scatter: Flowers (Spring) or Fallen Leaves (Autumn) via single InstancedMesh */}
      {(season === 'spring' || season === 'autumn') && (
        <GroundScatter
          season={season}
          spreadX={spreadX * 0.92}
          spreadZ={spreadZ * 0.88}
          count={isHome ? 80 : 180}
        />
      )}
    </>
  );
});
