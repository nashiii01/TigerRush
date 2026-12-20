import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { useGameStore } from '../../game/store';
import {
  FOREST_TREES,
  HIGHWAY_CENTER_X,
  HIGHWAY_WIDTH,
  MAZE_NODES,
  MAZE_SEGMENTS,
  ROCKS,
} from '../../game/worldData';
import type { PlacedTool, TrafficCar } from '../../game/types';
import { TigerModel } from './TigerModel';
import { EnvironmentFX, getEnvironmentTheme } from './EnvironmentFX';
import { ChennaiLandmarks } from './ChennaiLandmarks';
import { createForestGroundTexture, createRoadTexture, createSignTexture } from './textures';

const Tree: React.FC<{
  x: number;
  z: number;
  scale: number;
  type: 'banyan' | 'palm' | 'bush';
  idx: number;
  canopyColor: string;
}> = React.memo(({
  x,
  z,
  scale,
  type,
  idx,
  canopyColor,
}) => {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.z = Math.sin(t * 0.9 + idx * 1.3) * 0.024;
  });

  if (type === 'bush') {
    return (
      <group position={[x, 0, z]} scale={scale}>
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.9, 1]} />
          <meshStandardMaterial color={canopyColor} roughness={0.88} />
        </mesh>
      </group>
    );
  }
  if (type === 'palm') {
    return (
      <group ref={ref} position={[x, 0, z]} scale={scale}>
        <mesh position={[0, 2.7, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.28, 5.4, 7]} />
          <meshStandardMaterial color="#523b28" roughness={0.95} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((f) => {
          const ang = (f / 6) * Math.PI * 2;
          return (
            <mesh
              key={f}
              position={[Math.cos(ang) * 1.0, 5.3, Math.sin(ang) * 1.0]}
              rotation={[0.35 * Math.sin(ang), -ang, -0.35 * Math.cos(ang)]}
              castShadow
            >
              <coneGeometry args={[0.55, 2.4, 4]} />
              <meshStandardMaterial color={canopyColor} roughness={0.82} />
            </mesh>
          );
        })}
      </group>
    );
  }
  return (
    <group ref={ref} position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 1.9, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.48, 3.8, 8]} />
        <meshStandardMaterial color="#423022" roughness={0.94} />
      </mesh>
      <mesh position={[0, 4.1, 0]} castShadow>
        <dodecahedronGeometry args={[2.1, 1]} />
        <meshStandardMaterial color={canopyColor} roughness={0.88} />
      </mesh>
    </group>
  );
});

// Synchronized 3D Chennai Highway Vehicles (Auto Rickshaws, MTC Buses, Sedans, SUVs, Trucks!)
const LiveCar: React.FC<{ car: TrafficCar }> = React.memo(({ car }) => {
  if (car.kind === 'auto') {
    // Classic Chennai yellow-and-black Auto Rickshaw!
    return (
      <group position={[car.laneX, 0, car.z]} rotation={[0, car.dir > 0 ? 0 : Math.PI, 0]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[1.3, 0.72, 2.2]} />
          <meshStandardMaterial color="#facc15" roughness={0.45} />
        </mesh>
        <mesh position={[0, 1.08, -0.05]}>
          <boxGeometry args={[1.26, 0.42, 1.95]} />
          <meshStandardMaterial color="#1f2937" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.5, 1.15]}>
          <sphereGeometry args={[0.16, 8, 8]} />
          <meshBasicMaterial color="#fff9c4" />
        </mesh>
        <mesh position={[0, 0.08, 3.0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.8, 3.6]} />
          <meshBasicMaterial color="#fef08a" transparent opacity={0.18} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0.52, -1.14]}>
          <boxGeometry args={[0.6, 0.14, 0.06]} />
          <meshBasicMaterial color={car.braking ? '#ff2a2a' : '#dc2626'} />
        </mesh>
      </group>
    );
  }

  if (car.kind === 'bus') {
    // Iconic Red Chennai MTC City Bus!
    return (
      <group position={[car.laneX, 0, car.z]} rotation={[0, car.dir > 0 ? 0 : Math.PI, 0]}>
        <mesh position={[0, 1.28, 0]} castShadow>
          <boxGeometry args={[2.0, 2.05, 5.7]} />
          <meshStandardMaterial color="#dc2626" roughness={0.45} />
        </mesh>
        <mesh position={[0, 1.55, 0]}>
          <boxGeometry args={[2.04, 0.65, 5.2]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.35} />
        </mesh>
        <mesh position={[-0.65, 0.62, 2.88]}>
          <sphereGeometry args={[0.16, 8, 8]} />
          <meshBasicMaterial color="#fff9c4" />
        </mesh>
        <mesh position={[0.65, 0.62, 2.88]}>
          <sphereGeometry args={[0.16, 8, 8]} />
          <meshBasicMaterial color="#fff9c4" />
        </mesh>
        <mesh position={[0, 0.09, 5.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.6, 5.6]} />
          <meshBasicMaterial color="#fef08a" transparent opacity={0.18} depthWrite={false} />
        </mesh>
        <mesh position={[-0.7, 0.65, -2.88]}>
          <boxGeometry args={[0.35, 0.18, 0.06]} />
          <meshBasicMaterial color={car.braking ? '#ff2a2a' : '#b91c1c'} />
        </mesh>
        <mesh position={[0.7, 0.65, -2.88]}>
          <boxGeometry args={[0.35, 0.18, 0.06]} />
          <meshBasicMaterial color={car.braking ? '#ff2a2a' : '#b91c1c'} />
        </mesh>
      </group>
    );
  }

  return (
    <group position={[car.laneX, 0, car.z]} rotation={[0, car.dir > 0 ? 0 : Math.PI, 0]}>
      <mesh position={[0, car.kind === 'truck' ? 0.78 : 0.48, 0]} castShadow>
        <boxGeometry args={[1.65, car.kind === 'truck' ? 1.15 : 0.65, car.length]} />
        <meshStandardMaterial color={car.color} roughness={0.4} metalness={0.35} />
      </mesh>
      <mesh position={[0, car.kind === 'truck' ? 1.48 : 0.92, car.kind === 'truck' ? 0.95 : -0.1]}>
        <boxGeometry args={[1.45, 0.5, car.kind === 'truck' ? 1.5 : 1.75]} />
        <meshStandardMaterial color="#1f2937" roughness={0.25} metalness={0.6} />
      </mesh>
      {/* Headlights */}
      <mesh position={[-0.52, 0.48, car.length / 2 + 0.04]}>
        <sphereGeometry args={[0.14, 8, 8]} />
        <meshBasicMaterial color="#fff9c4" />
      </mesh>
      <mesh position={[0.52, 0.48, car.length / 2 + 0.04]}>
        <sphereGeometry args={[0.14, 8, 8]} />
        <meshBasicMaterial color="#fff9c4" />
      </mesh>
      <mesh position={[0, 0.09, car.length / 2 + 2.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.3, 5.2]} />
        <meshBasicMaterial color="#fef08a" transparent opacity={0.18} depthWrite={false} />
      </mesh>
      {/* Brake / Taillights flare brightly when stopping for Raja */}
      <mesh position={[-0.55, 0.52, -car.length / 2 - 0.04]}>
        <boxGeometry args={[0.3, 0.16, 0.08]} />
        <meshBasicMaterial color={car.braking ? '#ff2a2a' : '#dc2626'} />
      </mesh>
      <mesh position={[0.55, 0.52, -car.length / 2 - 0.04]}>
        <boxGeometry args={[0.3, 0.16, 0.08]} />
        <meshBasicMaterial color={car.braking ? '#ff2a2a' : '#dc2626'} />
      </mesh>
    </group>
  );
});

// Animated Crowd of Bystanders: SHOUTING sound waves pulling Raja -> SCATTER outward in panic if Raja nears!
const CrowdGroup: React.FC<{
  x: number;
  z: number;
  label: string;
  cleared: boolean;
  scattered: boolean;
}> = ({ x, z, label, cleared, scattered }) => {
  const shoutRef = useRef<THREE.Mesh>(null);
  const peopleRef = useRef<THREE.Group>(null);
  const scatterProgress = useRef(0);

  const offsets = [
    [-1.1, -0.7, '#e11d48', -1.0, -0.8],
    [0.8, -0.9, '#2563eb', 0.9, -1.0],
    [1.1, 0.8, '#f59e0b', 1.1, 0.9],
    [-0.7, 1.0, '#10b981', -0.9, 1.1],
  ] as const;

  useFrame(({ clock }, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();

    if (shoutRef.current) {
      if (cleared || scattered) {
        shoutRef.current.visible = false;
      } else {
        shoutRef.current.visible = true;
        const p = (t * 0.95) % 1;
        const s = 1.6 + p * 6.2;
        shoutRef.current.scale.set(s, s, 1);
        (shoutRef.current.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.78;
      }
    }

    if (peopleRef.current) {
      if (scattered) {
        scatterProgress.current = Math.min(1, scatterProgress.current + dt * 1.9);
      }
      const sp = scatterProgress.current;
      peopleRef.current.children.forEach((child, i) => {
        const [ox, oz, , dx, dz] = offsets[i];
        child.position.x = ox + dx * sp * 4.4;
        child.position.z = oz + dz * sp * 4.4;
        child.position.y = scattered && sp < 0.95 ? Math.abs(Math.sin(t * 14 + i)) * 0.25 : 0;
      });
    }
  });

  return (
    <group position={[x, 0, z]}>
      {/* Expanding amber SHOUTING sound wave attracting Raja */}
      <mesh ref={shoutRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.13, 0]}>
        <ringGeometry args={[0.85, 1.0, 32]} />
        <meshBasicMaterial color="#fb923c" transparent opacity={0.75} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.11, 0]}>
        <ringGeometry args={[2.5, 3.05, 32]} />
        <meshBasicMaterial
          color={cleared ? '#4ade80' : scattered ? '#ef4444' : '#f59e0b'}
          transparent
          opacity={cleared ? 0.45 : 0.8}
          depthWrite={false}
        />
      </mesh>
      <group ref={peopleRef}>
        {offsets.map(([ox, oz, shirt], i) => (
          <group key={i} position={[ox, 0, oz]}>
            <mesh position={[0, 0.85, 0]} castShadow>
              <capsuleGeometry args={[0.25, 0.78, 6, 8]} />
              <meshStandardMaterial color={shirt} roughness={0.75} />
            </mesh>
            <mesh position={[0, 1.56, 0]} castShadow>
              <sphereGeometry args={[0.22, 10, 10]} />
              <meshStandardMaterial color="#d4a373" roughness={0.75} />
            </mesh>
          </group>
        ))}
      </group>
      <Html position={[0, 2.8, 0]} center distanceFactor={44} zIndexRange={[8, 0]}>
        <div
          className={`whitespace-nowrap px-2 py-0.5 rounded border text-[10px] font-display font-bold tracking-wider ${
            cleared
              ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
              : scattered
              ? 'bg-red-950/95 border-red-400 text-red-200 animate-pulse'
              : 'bg-amber-950/95 border-amber-400 text-amber-200'
          }`}
        >
          {cleared
            ? `✓ ${label} SAFE`
            : scattered
            ? '💨 RUN! SCATTERED!'
            : `📢 ${label} · SHOUTING!`}
        </div>
      </Html>
    </group>
  );
};

// Shaded Stone Water Trough / Cool Rest Spot (-15% stress!)
const WaterTrough3D: React.FC<{ x: number; z: number; used: boolean }> = ({ x, z, used }) => {
  const rippleRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!rippleRef.current) return;
    const s = 1 + Math.sin(clock.getElapsedTime() * 3.0) * 0.06;
    rippleRef.current.scale.set(s, s, 1);
  });

  return (
    <group position={[x, 0, z]}>
      <mesh ref={rippleRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
        <ringGeometry args={[2.1, 2.6, 28]} />
        <meshBasicMaterial color={used ? '#64748b' : '#38bdf8'} transparent opacity={used ? 0.35 : 0.78} depthWrite={false} />
      </mesh>
      {/* Stone trough rim */}
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.76, 1.8]} />
        <meshStandardMaterial color="#64748b" roughness={0.85} />
      </mesh>
      {/* Shimmering cool water surface */}
      <mesh position={[0, 0.78, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.3, 1.3]} />
        <meshStandardMaterial
          color={used ? '#334155' : '#0ea5e9'}
          emissive={used ? '#000000' : '#0284c7'}
          emissiveIntensity={used ? 0 : 0.6}
          roughness={0.18}
          metalness={0.6}
        />
      </mesh>
      <Html position={[0, 2.05, 0]} center distanceFactor={42} zIndexRange={[8, 0]}>
        <div
          className={`whitespace-nowrap px-2 py-0.5 rounded border text-[9px] font-display font-bold tracking-wider ${
            used
              ? 'bg-slate-900/85 border-slate-500 text-slate-300'
              : 'bg-sky-950/95 border-sky-300 text-sky-200'
          }`}
        >
          {used ? '💧 WATER (USED)' : '💧 WATER · -15% STRESS'}
        </div>
      </Html>
    </group>
  );
};

// Deployed 3D Tool: Barricade / Mist / Bird Sound Lure
const PlacedTool3D: React.FC<{ tool: PlacedTool }> = ({ tool }) => {
  const waveRef = useRef<THREE.Mesh>(null);
  const mistRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const arr = new Float32Array(38 * 3);
    for (let i = 0; i < 38; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 3.8;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = 0.2 + Math.random() * 1.9;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (waveRef.current && tool.type === 'sound') {
      const p = (t * 0.9) % 1;
      const s = 1.6 + p * 8.5;
      waveRef.current.scale.set(s, s, 1);
      (waveRef.current.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.85;
    }
    if (mistRef.current && tool.type === 'mist') {
      mistRef.current.rotation.y = t * 0.45;
    }
  });

  if (tool.type === 'barricade') {
    return (
      <group position={[tool.x, 0, tool.z]}>
        {/* Yellow-black striped highway safety barricade */}
        <mesh position={[0, 1.0, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 1.1, 0.42]} />
          <meshStandardMaterial color="#facc15" roughness={0.55} />
        </mesh>
        {[-1.1, 0, 1.1].map((sx, i) => (
          <mesh key={i} position={[sx, 1.0, 0.22]} rotation={[0, 0, 0.45]}>
            <boxGeometry args={[0.35, 1.1, 0.05]} />
            <meshBasicMaterial color="#111827" />
          </mesh>
        ))}
        {/* Support legs */}
        {[-1.35, 1.35].map((lx, i) => (
          <mesh key={i} position={[lx, 0.45, 0]} castShadow>
            <boxGeometry args={[0.25, 0.9, 1.1]} />
            <meshStandardMaterial color="#374151" />
          </mesh>
        ))}
        {/* Hazard lights */}
        <mesh position={[-1.4, 1.72, 0]}>
          <sphereGeometry args={[0.16, 8, 8]} />
          <meshBasicMaterial color="#f97316" />
        </mesh>
        <mesh position={[1.4, 1.72, 0]}>
          <sphereGeometry args={[0.16, 8, 8]} />
          <meshBasicMaterial color="#f97316" />
        </mesh>
        {tool.isEarlyBonus && (
          <Html position={[0, 2.5, 0]} center distanceFactor={42} zIndexRange={[8, 0]}>
            <div className="whitespace-nowrap px-1.5 py-0.5 rounded bg-emerald-950/95 border border-limepulse text-limepulse text-[9px] font-display font-bold">
              ✓ EARLY BLOCK +40
            </div>
          </Html>
        )}
      </group>
    );
  }

  if (tool.type === 'mist') {
    const fade = Math.min(1, tool.remaining / 3.5);
    return (
      <group position={[tool.x, 0, tool.z]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
          <circleGeometry args={[4.4, 28]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.22 * fade} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0.75, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.22, 1.5, 8]} />
          <meshStandardMaterial color="#1e293b" metalness={0.6} />
        </mesh>
        <mesh position={[0, 1.6, 0]}>
          <sphereGeometry args={[0.24, 10, 10]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.6} />
        </mesh>
        <points ref={mistRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[particles, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#e0f2fe" size={0.8} transparent opacity={0.55 * fade} depthWrite={false} />
        </points>
      </group>
    );
  }

  // Sound Lure (purple bird audio beacon)
  return (
    <group position={[tool.x, 0, tool.z]}>
      <mesh ref={waveRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.14, 0]}>
        <ringGeometry args={[0.8, 1.0, 36]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.8} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.2, 2.4, 8]} />
        <meshStandardMaterial color="#3b2f4d" metalness={0.5} />
      </mesh>
      <mesh position={[0, 2.55, 0]}>
        <octahedronGeometry args={[0.52, 0]} />
        <meshStandardMaterial color="#c084fc" emissive="#a855f7" emissiveIntensity={1.8} />
      </mesh>
      <Html position={[0, 3.6, 0]} center distanceFactor={42} zIndexRange={[8, 0]}>
        <div className="whitespace-nowrap px-2 py-0.5 rounded bg-purple-950/90 border border-purple-300 text-purple-200 text-[9px] font-display font-bold">
          ♪ BIRD LURE · {Math.ceil(tool.remaining)}s
        </div>
      </Html>
    </group>
  );
};

// Wildlife Forest Clearing with procedural 3D Deer, Rabbits & Peacocks!
// Vanishes cleanly once the Connect-the-Dots puzzle is solved!
const WildlifeClearing3D: React.FC<{ vanished: boolean }> = ({ vanished }) => {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(t * 2.2) * 0.05;
  });

  return (
    <group position={[50.5, 0, 0]}>
      {/* Lush reserve meadow floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]} receiveShadow>
        <planeGeometry args={[17, 15]} />
        <meshStandardMaterial color={vanished ? '#2d4f32' : '#35693a'} roughness={0.92} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
        <ringGeometry args={[6.4, 7.1, 36]} />
        <meshBasicMaterial color={vanished ? '#4ade80' : '#facc15'} transparent opacity={0.62} depthWrite={false} />
      </mesh>

      {!vanished && (
        <group ref={groupRef}>
          {/* 3D Deer #1 */}
          <group position={[-1.6, 0, -2.0]} rotation={[0, 0.5, 0]}>
            <mesh position={[0, 0.95, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <capsuleGeometry args={[0.28, 0.85, 6, 10]} />
              <meshStandardMaterial color="#b07d4f" roughness={0.85} />
            </mesh>
            {[[-0.35, 0.18], [-0.35, -0.18], [0.35, 0.18], [0.35, -0.18]].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.45, lz]} castShadow>
                <cylinderGeometry args={[0.06, 0.05, 0.9, 6]} />
                <meshStandardMaterial color="#8c5f3a" />
              </mesh>
            ))}
            <mesh position={[0.62, 1.38, 0]} rotation={[0, 0, -0.3]}>
              <cylinderGeometry args={[0.12, 0.16, 0.65, 8]} />
              <meshStandardMaterial color="#b07d4f" />
            </mesh>
            <mesh position={[0.85, 1.68, 0]}>
              <boxGeometry args={[0.42, 0.24, 0.24]} />
              <meshStandardMaterial color="#c49060" />
            </mesh>
            {/* Antlers */}
            <mesh position={[0.76, 1.98, 0.16]} rotation={[0.4, 0, 0.2]}>
              <cylinderGeometry args={[0.025, 0.04, 0.5, 5]} />
              <meshStandardMaterial color="#e5d3b3" />
            </mesh>
            <mesh position={[0.76, 1.98, -0.16]} rotation={[-0.4, 0, 0.2]}>
              <cylinderGeometry args={[0.025, 0.04, 0.5, 5]} />
              <meshStandardMaterial color="#e5d3b3" />
            </mesh>
          </group>

          {/* 3D Deer #2 */}
          <group position={[2.2, 0, 2.2]} rotation={[0, -2.2, 0]} scale={0.85}>
            <mesh position={[0, 0.95, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <capsuleGeometry args={[0.28, 0.85, 6, 10]} />
              <meshStandardMaterial color="#c49060" roughness={0.85} />
            </mesh>
            {[[-0.35, 0.18], [-0.35, -0.18], [0.35, 0.18], [0.35, -0.18]].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.45, lz]} castShadow>
                <cylinderGeometry args={[0.06, 0.05, 0.9, 6]} />
                <meshStandardMaterial color="#8c5f3a" />
              </mesh>
            ))}
            <mesh position={[0.62, 1.38, 0]} rotation={[0, 0, -0.3]}>
              <cylinderGeometry args={[0.12, 0.16, 0.65, 8]} />
              <meshStandardMaterial color="#c49060" />
            </mesh>
            <mesh position={[0.85, 1.68, 0]}>
              <boxGeometry args={[0.42, 0.24, 0.24]} />
              <meshStandardMaterial color="#d4a373" />
            </mesh>
          </group>

          {/* Stylized Rabbit */}
          <group position={[-2.2, 0.25, 2.6]}>
            <mesh castShadow>
              <sphereGeometry args={[0.26, 10, 10]} />
              <meshStandardMaterial color="#f5e6d3" />
            </mesh>
            <mesh position={[0.16, 0.28, 0.08]}>
              <capsuleGeometry args={[0.05, 0.2, 4, 6]} />
              <meshStandardMaterial color="#f5e6d3" />
            </mesh>
            <mesh position={[0.16, 0.28, -0.08]}>
              <capsuleGeometry args={[0.05, 0.2, 4, 6]} />
              <meshStandardMaterial color="#f5e6d3" />
            </mesh>
          </group>

          {/* Stylized Peacock */}
          <group position={[2.8, 0.45, -2.5]}>
            <mesh castShadow>
              <capsuleGeometry args={[0.18, 0.42, 6, 8]} />
              <meshStandardMaterial color="#0284c7" />
            </mesh>
            <mesh position={[-0.45, 0.35, 0]} rotation={[0, Math.PI / 2, 0]}>
              <circleGeometry args={[0.68, 12]} />
              <meshBasicMaterial color="#10b981" side={THREE.DoubleSide} />
            </mesh>
          </group>
        </group>
      )}

      <Html position={[0, 3.3, 0]} center distanceFactor={44} zIndexRange={[8, 0]}>
        <div
          className={`whitespace-nowrap px-2.5 py-0.5 rounded-full border font-display font-bold text-[10px] tracking-wider ${
            vanished
              ? 'bg-emerald-950/95 border-emerald-400 text-emerald-200'
              : 'bg-amber-950/95 border-yellow-400 text-yellow-200'
          }`}
        >
          {vanished ? '✓ DEER RESERVE CLEARED' : '🦌 DEER RESERVE · PUZZLE'}
        </div>
      </Html>
    </group>
  );
};

// Camera controller supporting smooth follow OR wide Overview Mode [Z] to scout all 3 mazes!
const CameraRig: React.FC = () => {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const tigerX = useGameStore((s) => s.tiger.x);
  const tigerZ = useGameStore((s) => s.tiger.z);
  const overview = useGameStore((s) => s.overviewMode);
  const follow = useGameStore((s) => s.settings.cameraFollow);
  const tick = useGameStore((s) => s.tick);

  const smoothTarget = useRef(new THREE.Vector3(-24, 0, 0));

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    tick(dt);

    if (!controlsRef.current) return;

    if (overview) {
      const targetPos = new THREE.Vector3(28, 0, 0);
      const camPos = new THREE.Vector3(28, 120, 108);
      controlsRef.current.target.lerp(targetPos, dt * 3.0);
      camera.position.lerp(camPos, dt * 2.8);
      controlsRef.current.update();
    } else if (follow) {
      const desiredTarget = new THREE.Vector3(
        THREE.MathUtils.clamp(tigerX + 5, -42, 84),
        0,
        THREE.MathUtils.clamp(tigerZ, -12, 12)
      );
      const offset = new THREE.Vector3(0, 30, 32);
      smoothTarget.current.lerp(desiredTarget, dt * 2.4);
      controlsRef.current.target.lerp(smoothTarget.current, dt * 3.2);
      const desiredCam = smoothTarget.current.clone().add(offset);
      camera.position.lerp(desiredCam, dt * 2.2);
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={20}
      maxDistance={150}
      maxPolarAngle={Math.PI * 0.43}
      minPolarAngle={0.45}
      target={[-26, 0, 0]}
    />
  );
};

const SceneContents: React.FC = () => {
  const tiger = useGameStore((s) => s.tiger);
  const traffic = useGameStore((s) => s.traffic);
  const roadStatus = useGameStore((s) => s.roadStatus);
  const tools = useGameStore((s) => s.tools);
  const activeTool = useGameStore((s) => s.activeTool);
  const hoveredGround = useGameStore((s) => s.hoveredGround);
  const placeToolAt = useGameStore((s) => s.placeToolAt);
  const setHoveredGround = useGameStore((s) => s.setHoveredGround);
  const crowdsClearedIds = useGameStore((s) => s.crowdsClearedIds);
  const crowdsScatteredIds = useGameStore((s) => s.crowdsScatteredIds);
  const usedWaterIds = useGameStore((s) => s.usedWaterIds);
  const chasedPerson = useGameStore((s) => s.chasedPerson);
  const officerPos = useGameStore((s) => s.officerPos);
  const wildlifeVanished = useGameStore((s) => s.wildlifeVanished);
  const overviewMode = useGameStore((s) => s.overviewMode);
  const graphics = useGameStore((s) => s.settings.graphics);
  const tigerVariant = useGameStore((s) => s.settings.tigerVariant);
  const timeOfDay = useGameStore((s) => s.settings.timeOfDay);
  const season = useGameStore((s) => s.settings.season);

  const theme = getEnvironmentTheme(timeOfDay, season);
  const groundTex = useMemo(() => createForestGroundTexture(season), [season]);
  const roadTex = useMemo(() => createRoadTexture(), []);
  const vanSign = useMemo(() => createSignTexture('RESCUE VAN', '#0e2818', '#c6f028', '#4ade80'), []);

  const crosswalkColor =
    roadStatus.state === 'safe' ? '#4ade80' : roadStatus.state === 'caution' ? '#facc15' : '#ef4444';

  return (
    <>
      <color attach="background" args={[theme.skyColor]} />
      <fog attach="fog" args={[theme.fogColor, overviewMode ? 225 : 76, overviewMode ? 430 : 195]} />

      <EnvironmentFX timeOfDay={timeOfDay} season={season} />

      {/* Interactive Ground Plane (only triggers hover re-renders when placing a tool!) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        onPointerMove={(e) => {
          if (activeTool !== 'none') {
            setHoveredGround({ x: e.point.x, z: e.point.z });
          }
        }}
        onPointerOut={() => {
          if (hoveredGround !== null) setHoveredGround(null);
        }}
        onClick={(e) => {
          if (activeTool !== 'none') {
            e.stopPropagation();
            placeToolAt(e.point.x, e.point.z);
          }
        }}
      >
        <planeGeometry args={[215, 118]} />
        <meshStandardMaterial map={groundTex} roughness={0.96} />
      </mesh>

      {/* Connected Maze Pathways (West + East) */}
      {MAZE_SEGMENTS.map(([idA, idB], i) => {
        const a = MAZE_NODES[idA];
        const b = MAZE_NODES[idB];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const len = Math.hypot(dx, dz);
        const angle = -Math.atan2(dz, dx);
        const isDeadEndSeg = Boolean(a.deadEndGroup || b.deadEndGroup);
        return (
          <mesh
            key={i}
            position={[(a.x + b.x) / 2, 0.03, (a.z + b.z) / 2]}
            rotation={[-Math.PI / 2, 0, angle]}
            receiveShadow
          >
            <planeGeometry args={[len + 2.4, isDeadEndSeg ? 3.1 : 3.7]} />
            <meshStandardMaterial
              color={isDeadEndSeg ? '#755343' : '#73654a'}
              roughness={0.94}
            />
          </mesh>
        );
      })}

      {/* Node Markers: Dead End Tips (Red Walls!), Dead End Entrances (Barricade Hint!), Crowds */}
      {Object.values(MAZE_NODES).map((node) => (
        <React.Fragment key={node.id}>
          {node.isDeadEndTip && (
            <group position={[node.x, 0, node.z]}>
              {/* Solid Red Fence Wall indicating DEAD END */}
              <mesh position={[0, 1.0, 0]} castShadow>
                <boxGeometry args={[3.8, 1.6, 0.6]} />
                <meshStandardMaterial color="#991b1b" roughness={0.75} />
              </mesh>
              <Html position={[0, 2.35, 0]} center distanceFactor={44} zIndexRange={[8, 0]}>
                <div className="whitespace-nowrap px-1.5 py-0.5 rounded bg-red-950/90 border border-red-400 text-red-200 text-[9px] font-display font-bold">
                  ✕ DEAD END
                </div>
              </Html>
            </group>
          )}

          {node.isDeadEndEntrance && (activeTool === 'barricade' || overviewMode) && (
            <group position={[node.x, 0.14, node.z]}>
              <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[2.1, 2.65, 28]} />
                <meshBasicMaterial color="#facc15" transparent opacity={0.85} depthWrite={false} />
              </mesh>
              <Html position={[0, 1.8, 0]} center distanceFactor={44} zIndexRange={[8, 0]}>
                <div className="whitespace-nowrap px-1.5 py-0.5 rounded bg-amber-950/95 border border-yellow-400 text-yellow-300 text-[9px] font-display font-bold">
                  BLOCK HERE (+40)
                </div>
              </Html>
            </group>
          )}

          {node.hasCrowd && (
            <CrowdGroup
              x={node.x}
              z={node.z}
              label={node.crowdLabel ?? 'CROWD'}
              cleared={crowdsClearedIds.includes(node.id)}
              scattered={crowdsScatteredIds.includes(node.id)}
            />
          )}

          {node.hasWaterTrough && (
            <WaterTrough3D
              x={node.x}
              z={node.z}
              used={usedWaterIds.includes(node.id)}
            />
          )}
        </React.Fragment>
      ))}

      {/* CHENNAI LANDMARKS: Grand Zoo Gate w/ Elephant, Temple Gopuram, Lake w/ Footbridge, Villas & Skyline */}
      <ChennaiLandmarks isNight={timeOfDay !== 'day'} />

      {/* CENTRAL TWO-LANE MAIN HIGHWAY (Separating West Maze & East Maze!) */}
      <mesh position={[HIGHWAY_CENTER_X, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[HIGHWAY_WIDTH, 86]} />
        <meshStandardMaterial map={roadTex} roughness={0.86} />
      </mesh>
      {/* Zebra Crosswalk at z = 0 */}
      {[-3.6, -1.8, 0, 1.8, 3.6].map((zx, i) => (
        <mesh key={i} position={[zx, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.1, 4.2]} />
          <meshBasicMaterial color={tiger.state === 'WAITING_TO_CROSS' || tiger.state === 'CROSSING_ROAD' ? crosswalkColor : '#f1f5f9'} transparent opacity={0.88} />
        </mesh>
      ))}
      {/* Glowing Safe-Crossing Status Strip on West Curb */}
      <mesh position={[-6.0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.2, 5.2]} />
        <meshBasicMaterial color={crosswalkColor} transparent opacity={0.85} />
      </mesh>
      <Html position={[0, 4.2, 0]} center distanceFactor={48} zIndexRange={[8, 0]}>
        <div
          className={`whitespace-nowrap px-2.5 py-0.5 rounded-full border font-display font-bold text-[10px] tracking-wider ${
            roadStatus.state === 'safe'
              ? 'bg-emerald-950/92 border-emerald-400 text-emerald-200'
              : roadStatus.state === 'caution'
              ? 'bg-amber-950/92 border-yellow-400 text-yellow-200'
              : 'bg-red-950/92 border-red-400 text-red-200'
          }`}
        >
          {tiger.state === 'WAITING_TO_CROSS'
            ? 'CROSSWALK · WIN 🥩 TIC-TAC-TOE!'
            : `CROSSWALK · ${roadStatus.label}`}
        </div>
      </Html>

      {/* Green Planted Highway Median Strip (split around crosswalk) */}
      <mesh position={[0, 0.14, -23]} receiveShadow>
        <boxGeometry args={[0.55, 0.24, 38]} />
        <meshStandardMaterial color="#2f6636" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.14, 23]} receiveShadow>
        <boxGeometry args={[0.55, 0.24, 38]} />
        <meshStandardMaterial color="#2f6636" roughness={0.9} />
      </mesh>

      {/* Double-Sided Warm Golden Streetlights along the Chennai Highway */}
      {[-28, -14, 12, 26].map((lz, i) => (
        <React.Fragment key={i}>
          <group position={[-5.9, 0, lz]}>
            <mesh position={[0, 3.2, 0]}>
              <cylinderGeometry args={[0.1, 0.14, 6.4, 6]} />
              <meshStandardMaterial color="#334155" metalness={0.6} />
            </mesh>
            <mesh position={[0.5, 6.3, 0]}>
              <sphereGeometry args={[0.26, 8, 8]} />
              <meshBasicMaterial color="#ffe082" />
            </mesh>
          </group>
          <group position={[5.9, 0, lz]}>
            <mesh position={[0, 3.2, 0]}>
              <cylinderGeometry args={[0.1, 0.14, 6.4, 6]} />
              <meshStandardMaterial color="#334155" metalness={0.6} />
            </mesh>
            <mesh position={[-0.5, 6.3, 0]}>
              <sphereGeometry args={[0.26, 8, 8]} />
              <meshBasicMaterial color="#ffe082" />
            </mesh>
          </group>
        </React.Fragment>
      ))}

      {/* Live Randomized Traffic Cars */}
      {traffic.map((car) => (
        <LiveCar key={car.id} car={car} />
      ))}

      {/* WILDLIFE DEER RESERVE between Maze 2 & Maze 3! */}
      <WildlifeClearing3D vanished={wildlifeVanished} />

      {/* Stranded Panicked Bystander being chased by Raja after scatter */}
      {chasedPerson && (
        <group position={[chasedPerson.x, 0, chasedPerson.z]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.14, 0]}>
            <ringGeometry args={[1.4, 2.0, 28]} />
            <meshBasicMaterial color="#ef4444" transparent opacity={0.9} depthWrite={false} />
          </mesh>
          <mesh position={[0, 0.85, 0]} castShadow>
            <capsuleGeometry args={[0.28, 0.82, 6, 8]} />
            <meshStandardMaterial color="#e11d48" />
          </mesh>
          <mesh position={[0, 1.6, 0]} castShadow>
            <sphereGeometry args={[0.24, 10, 10]} />
            <meshStandardMaterial color="#d4a373" />
          </mesh>
          <Html position={[0, 2.7, 0]} center distanceFactor={38} zIndexRange={[8, 0]}>
            <div className="whitespace-nowrap px-2 py-0.5 rounded bg-red-950/95 border border-red-400 text-red-200 font-display font-bold text-[10px] animate-pulse">
              ⚠ DISTRACT RAJA NOW!
            </div>
          </Html>
        </group>
      )}

      {/* ARMED OFFICER STANDOFF DEMONSTRATION (when bystander is cornered) */}
      {officerPos && (
        <group position={[officerPos.x, 0, officerPos.z]}>
          <pointLight position={[0, 2.8, 0]} color="#ef4444" intensity={4} distance={14} />
          <mesh position={[0, 0.9, 0]} castShadow>
            <capsuleGeometry args={[0.3, 0.9, 6, 8]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, 1.72, 0]} castShadow>
            <sphereGeometry args={[0.26, 10, 10]} />
            <meshStandardMaterial color="#d4a373" />
          </mesh>
          {/* Helmet / Cap */}
          <mesh position={[0, 1.9, 0]}>
            <cylinderGeometry args={[0.28, 0.3, 0.14, 10]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          {/* Raised Tactical Spotlight Aiming Beam */}
          <mesh position={[-1.4, 1.25, -1.0]} rotation={[0, Math.PI / 4, Math.PI / 2]}>
            <cylinderGeometry args={[0.04, 0.04, 2.6, 6]} />
            <meshBasicMaterial color="#ef4444" />
          </mesh>
          <Html position={[0, 3.0, 0]} center distanceFactor={36} zIndexRange={[10, 0]}>
            <div className="whitespace-nowrap px-3 py-1 rounded-lg bg-red-950/98 border-2 border-red-400 text-red-100 font-display font-bold text-xs tracking-wider shadow-2xl animate-pulse">
              🚨 OFFICER INTERVENED · STANDOFF!
            </div>
          </Html>
        </group>
      )}

      {/* FINAL SANCTUARY RESCUE VAN at Far East End of Maze 3 (+94, 0) */}
      <group position={[95.5, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.4, 0.08, 0]}>
          <circleGeometry args={[5.4, 32]} />
          <meshBasicMaterial color="#4ade80" transparent opacity={0.24} depthWrite={false} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.4, 0.12, 0]}>
          <ringGeometry args={[4.6, 5.2, 36]} />
          <meshBasicMaterial color="#c6f028" transparent opacity={0.85} depthWrite={false} />
        </mesh>
        <mesh position={[1.2, 1.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.8, 2.9, 3.4]} />
          <meshStandardMaterial color="#dce8df" roughness={0.5} />
        </mesh>
        <mesh position={[1.2, 1.5, 1.72]}>
          <boxGeometry args={[6.6, 0.45, 0.06]} />
          <meshStandardMaterial color="#4ade80" emissive="#22c55e" emissiveIntensity={0.7} />
        </mesh>
        {/* Cab */}
        <mesh position={[5.6, 1.4, 0]} castShadow>
          <boxGeometry args={[2.2, 2.1, 3.1]} />
          <meshStandardMaterial color="#22c55e" roughness={0.45} />
        </mesh>
        {/* Open loading ramp facing West */}
        <mesh position={[-3.6, 0.36, 0]} rotation={[0, 0, 0.22]}>
          <boxGeometry args={[3.2, 0.16, 2.6]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
        <mesh position={[1.2, 3.85, 1.3]}>
          <planeGeometry args={[5.2, 1.1]} />
          <meshBasicMaterial map={vanSign} side={THREE.DoubleSide} />
        </mesh>
        <pointLight position={[-1.5, 4.8, 0]} color="#86efac" intensity={2.4} distance={18} />
        <Html position={[0.5, 5.5, 0]} center distanceFactor={44} zIndexRange={[8, 0]}>
          <div className="whitespace-nowrap px-2.5 py-1 rounded-full bg-emerald-950/95 border-2 border-limepulse text-limepulse font-display font-bold text-[10px] tracking-wider shadow-xl">
            ✓ RESCUE VAN · GOAL
          </div>
        </Html>
      </group>

      {/* Deployed Player Tools (Barricades, Mist, Sound Lures) */}
      {tools.map((tool) => (
        <PlacedTool3D key={tool.id} tool={tool} />
      ))}

      {/* Cursor Placement Ghost Reticle */}
      {activeTool !== 'none' && hoveredGround && (
        <group position={[hoveredGround.x, 0.16, hoveredGround.z]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2.4, 3.0, 28]} />
            <meshBasicMaterial
              color={
                activeTool === 'barricade'
                  ? '#facc15'
                  : activeTool === 'mist'
                  ? '#38bdf8'
                  : '#c084fc'
              }
              transparent
              opacity={0.9}
              depthWrite={false}
            />
          </mesh>
        </group>
      )}

      {/* Subtle Heading Arrow Line from Raja to Next Node */}
      {MAZE_NODES[tiger.targetNodeId] && tiger.state !== 'WAITING_TO_CROSS' && (
        <mesh
          position={[
            (tiger.x + MAZE_NODES[tiger.targetNodeId].x) / 2,
            0.14,
            (tiger.z + MAZE_NODES[tiger.targetNodeId].z) / 2,
          ]}
          rotation={[
            -Math.PI / 2,
            0,
            -Math.atan2(
              MAZE_NODES[tiger.targetNodeId].z - tiger.z,
              MAZE_NODES[tiger.targetNodeId].x - tiger.x
            ),
          ]}
        >
          <planeGeometry
            args={[
              Math.hypot(
                MAZE_NODES[tiger.targetNodeId].x - tiger.x,
                MAZE_NODES[tiger.targetNodeId].z - tiger.z
              ),
              0.24,
            ]}
          />
          <meshBasicMaterial color="#c6f028" transparent opacity={0.55} depthWrite={false} />
        </mesh>
      )}

      {/* Raja the Bengal Tiger */}
      <TigerModel
        position={[tiger.x, 0, tiger.z]}
        yaw={tiger.yaw}
        walkPhase={tiger.walkPhase}
        state={
          tiger.state === 'WAITING_TO_CROSS' ||
          tiger.state === 'WAITING_AT_FOREST' ||
          tiger.state === 'BLOCKED_TURN' ||
          tiger.state === 'DRINKING' ||
          tiger.state === 'OFFICER_STANDOFF'
            ? 'OBSERVING'
            : tiger.state === 'CROSSING_ROAD' ||
              tiger.state === 'APPROACHING_VAN' ||
              tiger.state === 'CHASING_PERSON'
            ? 'MOVING'
            : tiger.state
        }
        stress={tiger.stress}
        scale={1.3}
        variant={tigerVariant}
      />
      <Html position={[tiger.x, 4.3, tiger.z]} center distanceFactor={38} zIndexRange={[8, 0]}>
        <div
          className={`whitespace-nowrap px-2 py-0.5 rounded-full border font-display font-bold text-[10px] tracking-wider ${
            tiger.state === 'WAITING_TO_CROSS'
              ? 'bg-emerald-950/95 border-limepulse text-limepulse animate-pulse'
              : tiger.stress >= 70
              ? 'bg-red-950/95 border-red-400 text-red-200'
              : 'bg-black/80 border-amber-400 text-amber-200'
          }`}
        >
          RAJA ·{' '}
          {tiger.state === 'WAITING_TO_CROSS'
            ? 'READY TO CROSS'
            : tiger.state === 'WAITING_AT_FOREST'
            ? 'HUNGRY · SEES DEER!'
            : tiger.state === 'CHASING_PERSON'
            ? '⚠ CHASING PERSON!'
            : tiger.state === 'OFFICER_STANDOFF'
            ? '🚨 STANDOFF!'
            : tiger.state === 'DRINKING'
            ? 'DRINKING WATER'
            : tiger.state === 'CROSSING_ROAD'
            ? 'CROSSING!'
            : tiger.state === 'BLOCKED_TURN'
            ? 'TURNING BACK'
            : tiger.state}
        </div>
      </Html>

      {/* Scenic Seasonal Trees & Rocks */}
      {FOREST_TREES.map((t, i) => (
        <Tree key={i} {...t} idx={i} canopyColor={theme.canopyColors[i % theme.canopyColors.length]} />
      ))}
      {ROCKS.map((r, i) => (
        <mesh key={i} position={[r.x, 0.35 * r.scale, r.z]} scale={[1.3, 0.75, 1.0]} castShadow>
          <dodecahedronGeometry args={[r.scale, 0]} />
          <meshStandardMaterial color="#4b4a45" roughness={0.94} />
        </mesh>
      ))}

      <CameraRig />
    </>
  );
};

export const GameWorld: React.FC = () => {
  const graphics = useGameStore((s) => s.settings.graphics);
  return (
    <div className="w-full h-full">
      <Canvas
        shadows={graphics !== 'low'}
        dpr={graphics === 'high' ? [1, 1.5] : [1, 1.1]}
        camera={{ position: [-36, 30, 32], fov: 44, near: 0.5, far: 360 }}
        gl={{ antialias: graphics !== 'low', powerPreference: 'high-performance' }}
      >
        <SceneContents />
      </Canvas>
    </div>
  );
};
