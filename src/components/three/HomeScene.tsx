import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TigerModel } from './TigerModel';
import { EnvironmentFX, getEnvironmentTheme } from './EnvironmentFX';
import { createForestGroundTexture, createSignTexture } from './textures';
import { useGameStore } from '../../game/store';

const HomeCameraRig: React.FC = () => {
  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    camera.position.x = 2.6 + Math.sin(t * 0.22) * 0.45;
    camera.position.y = 2.75 + Math.cos(t * 0.18) * 0.15;
    camera.position.z = 9.4 + Math.sin(t * 0.15) * 0.3;
    camera.lookAt(0.4, 2.0, -4.5);
  });
  return null;
};

const HomeFireflies: React.FC = () => {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(70 * 3);
    for (let i = 0; i < 70; i++) {
      arr[i * 3] = -14 + Math.random() * 28;
      arr[i * 3 + 1] = 0.6 + Math.random() * 6;
      arr[i * 3 + 2] = -18 + Math.random() * 24;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = Math.sin(clock.getElapsedTime() * 0.8) * 0.35;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#c6f028" size={0.18} transparent opacity={0.8} depthWrite={false} />
    </points>
  );
};

const HomeContents: React.FC = () => {
  const tigerVariant = useGameStore((s) => s.settings.tigerVariant);
  const timeOfDay = useGameStore((s) => s.settings.timeOfDay);
  const season = useGameStore((s) => s.settings.season);
  const theme = getEnvironmentTheme(timeOfDay, season);

  const groundTex = useMemo(() => createForestGroundTexture(season), [season]);
  const zooSign = useMemo(() => createSignTexture('CHENNAI ZOO', '#2a2216', '#f7d887', '#aa7c31'), []);
  const foliageRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!foliageRef.current) return;
    foliageRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.7) * 0.015;
  });

  return (
    <>
      <color attach="background" args={[theme.skyColor]} />
      <fog attach="fog" args={[theme.fogColor, 12, 48]} />

      <EnvironmentFX timeOfDay={timeOfDay} season={season} isHome />
      <pointLight position={[3.8, 3.2, 4.5]} color="#ffbe6b" intensity={timeOfDay === 'night' ? 3.2 : 1.0} distance={14} />
      <pointLight position={[-2.2, 4.2, -10.5]} color="#f59e0b" intensity={timeOfDay === 'night' ? 3.0 : 0.8} distance={18} />
      <pointLight position={[2.2, 4.2, -10.5]} color="#f59e0b" intensity={timeOfDay === 'night' ? 3.0 : 0.8} distance={18} />

      {/* Forest Ground & Dirt Path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial map={groundTex} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.5, 0.03, -4]}>
        <planeGeometry args={[5.5, 24]} />
        <meshStandardMaterial color="#4e402c" roughness={0.96} />
      </mesh>

      {/* Chennai Zoo Arched Entrance Gate framed clearly on the right-center */}
      <group position={[2.2, 0, -11.5]}>
        {[-3.2, 3.2].map((px, i) => (
          <mesh key={i} position={[px, 2.5, 0]}>
            <boxGeometry args={[1.4, 5.0, 1.4]} />
            <meshStandardMaterial color="#6e634f" roughness={0.9} />
          </mesh>
        ))}
        <mesh position={[0, 5.3, 0]}>
          <boxGeometry args={[8.2, 1.5, 1.1]} />
          <meshStandardMaterial color="#594e3f" roughness={0.88} />
        </mesh>
        <mesh position={[0, 5.3, 0.58]}>
          <planeGeometry args={[7.2, 1.2]} />
          <meshBasicMaterial map={zooSign} />
        </mesh>
        {/* Iron Bars */}
        {[-2, -1.2, -0.4, 0.4, 1.2, 2].map((bx, i) => (
          <mesh key={i} position={[bx, 2.0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 4.0, 6]} />
            <meshStandardMaterial color="#1f2937" metalness={0.7} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* Watchtower silhouette behind the zoo */}
      <group position={[-7.5, 0, -18]}>
        <mesh position={[0, 3.8, 0]}>
          <cylinderGeometry args={[0.9, 1.6, 7.6, 4]} />
          <meshStandardMaterial color="#1d2830" roughness={0.9} />
        </mesh>
        <mesh position={[0, 8.2, 0]}>
          <boxGeometry args={[2.4, 1.5, 2.4]} />
          <meshStandardMaterial color="#182026" />
        </mesh>
        <mesh position={[0, 9.2, 0]}>
          <sphereGeometry args={[0.3, 8, 8]} />
          <meshBasicMaterial color="#c6f028" />
        </mesh>
      </group>

      {/* Foreground Majestic Tiger Raja (Bengal OR White) framed on the right */}
      <TigerModel position={[3.9, 0.08, 1.5]} yaw={2.35} scale={1.72} variant={tigerVariant} idleMode />

      {/* Framing Seasonal Jungle Foliage */}
      <group ref={foliageRef}>
        {[
          [-9, -6, 1.6],
          [-6.5, -1, 1.2],
          [8.5, -5, 1.5],
          [6.5, -10, 1.4],
          [-10.5, -13, 1.8],
          [9.5, -14, 1.7],
        ].map(([x, z, s], i) => (
          <group key={i} position={[x, 0, z]} scale={s}>
            <mesh position={[0, 2.4, 0]}>
              <cylinderGeometry args={[0.25, 0.42, 4.8, 7]} />
              <meshStandardMaterial color="#2a1f18" roughness={0.95} />
            </mesh>
            <mesh position={[0, 4.8, 0]}>
              <dodecahedronGeometry args={[2.2, 1]} />
              <meshStandardMaterial color={theme.canopyColors[i % theme.canopyColors.length]} roughness={0.9} />
            </mesh>
          </group>
        ))}
      </group>

      {timeOfDay === 'night' && <HomeFireflies />}
      <HomeCameraRig />
    </>
  );
};

export const HomeScene: React.FC = () => {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [2.6, 2.75, 9.4], fov: 44 }} dpr={[1, 1.5]} gl={{ powerPreference: 'high-performance' }}>
        <HomeContents />
      </Canvas>
    </div>
  );
};
