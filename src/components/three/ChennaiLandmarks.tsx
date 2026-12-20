import React, { useMemo } from 'react';
import * as THREE from 'three';
import { createSignTexture } from './textures';

// Grand Vandalur/Chennai Zoo arched sandstone gate with golden elephant sculpture on top
export const ChennaiZooGate: React.FC<{ isNight: boolean }> = React.memo(({ isNight }) => {
  const zooSign = useMemo(
    () => createSignTexture('CHENNAI ZOO', '#3b2c1a', '#ffd97d', '#c9933a'),
    []
  );

  return (
    <group position={[-55.2, 0, 0]}>
      {/* Twin tall sandstone gate towers */}
      {[-4.2, 4.2].map((pz, i) => (
        <group key={i} position={[0, 0, pz]}>
          <mesh position={[0, 2.8, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.1, 5.6, 2.1]} />
            <meshStandardMaterial color="#b09166" roughness={0.88} />
          </mesh>
          {/* Decorative cap & cornice */}
          <mesh position={[0, 5.8, 0]} castShadow>
            <boxGeometry args={[2.6, 0.5, 2.6]} />
            <meshStandardMaterial color="#8f7048" roughness={0.85} />
          </mesh>
          <mesh position={[0, 6.45, 0]} castShadow>
            <sphereGeometry args={[0.85, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshStandardMaterial color="#c7a574" roughness={0.8} />
          </mesh>
          {/* Warm amber pillar lantern */}
          <mesh position={[1.22, 4.1, 0]}>
            <sphereGeometry args={[0.26, 8, 8]} />
            <meshBasicMaterial color="#ffd166" />
          </mesh>
        </group>
      ))}

      {/* Main arched lintel beam */}
      <mesh position={[0, 5.4, 0]} castShadow>
        <boxGeometry args={[1.6, 2.0, 10.6]} />
        <meshStandardMaterial color="#a6875c" roughness={0.86} />
      </mesh>
      <mesh position={[0, 6.55, 0]} castShadow>
        <boxGeometry args={[2.0, 0.45, 11.4]} />
        <meshStandardMaterial color="#7d613e" roughness={0.85} />
      </mesh>

      {/* Curved golden sign facing Maze 1 */}
      <mesh position={[0.84, 5.45, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8.4, 1.5]} />
        <meshBasicMaterial map={zooSign} />
      </mesh>

      {/* Iron decorative arch bars flanking entrance */}
      {[-2.8, -2.2, 2.2, 2.8].map((bz, i) => (
        <mesh key={i} position={[0.2, 2.2, bz]}>
          <cylinderGeometry args={[0.07, 0.07, 4.4, 6]} />
          <meshStandardMaterial color="#1f2937" metalness={0.7} roughness={0.4} />
        </mesh>
      ))}

      {/* Iconic Golden Sculpted Elephant on Top of the Arch */}
      <group position={[0, 6.8, 0]} rotation={[0, Math.PI / 2, 0]} scale={1.15}>
        {/* Pedestal */}
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[3.2, 0.5, 1.6]} />
          <meshStandardMaterial color="#7a5e3c" roughness={0.82} />
        </mesh>
        {/* Elephant Body */}
        <mesh position={[0, 1.35, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.68, 1.15, 8, 12]} />
          <meshStandardMaterial color="#e6c48a" roughness={0.55} metalness={0.18} />
        </mesh>
        {/* Four Legs */}
        {[
          [-0.65, 0.34],
          [-0.65, -0.34],
          [0.65, 0.34],
          [0.65, -0.34],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.78, lz]}>
            <cylinderGeometry args={[0.19, 0.21, 0.88, 7]} />
            <meshStandardMaterial color="#d9b67a" roughness={0.58} />
          </mesh>
        ))}
        {/* Head & Ears */}
        <mesh position={[0.98, 1.55, 0]}>
          <sphereGeometry args={[0.52, 12, 10]} />
          <meshStandardMaterial color="#e8c88e" roughness={0.55} metalness={0.18} />
        </mesh>
        <mesh position={[0.72, 1.58, 0.52]} rotation={[0.15, 0.4, 0]}>
          <boxGeometry args={[0.12, 0.75, 0.55]} />
          <meshStandardMaterial color="#d9b67a" />
        </mesh>
        <mesh position={[0.72, 1.58, -0.52]} rotation={[-0.15, -0.4, 0]}>
          <boxGeometry args={[0.12, 0.75, 0.55]} />
          <meshStandardMaterial color="#d9b67a" />
        </mesh>
        {/* Trunk & Tusks */}
        <mesh position={[1.42, 1.25, 0]} rotation={[0, 0, -0.45]}>
          <cylinderGeometry args={[0.11, 0.17, 0.92, 7]} />
          <meshStandardMaterial color="#e6c48a" />
        </mesh>
        <mesh position={[1.38, 1.28, 0.2]} rotation={[0.25, 0, 0.9]}>
          <coneGeometry args={[0.06, 0.48, 6]} />
          <meshStandardMaterial color="#fff8eb" />
        </mesh>
        <mesh position={[1.38, 1.28, -0.2]} rotation={[-0.25, 0, 0.9]}>
          <coneGeometry args={[0.06, 0.48, 6]} />
          <meshStandardMaterial color="#fff8eb" />
        </mesh>
      </group>

      {isNight && (
        <>
          <pointLight position={[2.2, 5.2, 0]} color="#ffcf70" intensity={3.8} distance={20} />
          <pointLight position={[0, 8.6, 0]} color="#ffe599" intensity={2.2} distance={14} />
        </>
      )}
    </group>
  );
});

// Iconic Tiered Dravidian Temple Gopuram (Kapaleeshwarar / Mylapore inspired)
export const TempleGopuram: React.FC<{ pos: [number, number, number]; isNight: boolean }> = React.memo(
  ({ pos, isNight }) => {
    const tiers = [
      { y: 2.0, w: 9.2, d: 6.4, h: 4.0, c: '#c89b6e' },
      { y: 5.5, w: 7.8, d: 5.3, h: 3.0, c: '#d87d56' },
      { y: 8.2, w: 6.6, d: 4.4, h: 2.5, c: '#6fa4a8' },
      { y: 10.6, w: 5.4, d: 3.6, h: 2.2, c: '#e0b35c' },
      { y: 12.7, w: 4.2, d: 2.9, h: 2.0, c: '#d66e6e' },
      { y: 14.5, w: 3.1, d: 2.2, h: 1.6, c: '#e8c477' },
    ];

    return (
      <group position={pos}>
        {/* Courtyard Base */}
        <mesh position={[0, 0.25, 0]} receiveShadow>
          <boxGeometry args={[12.5, 0.5, 9.5]} />
          <meshStandardMaterial color="#9c8a72" roughness={0.92} />
        </mesh>

        {/* Tiered Gopuram Tower */}
        {tiers.map((t, i) => (
          <group key={i} position={[0, t.y, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[t.w, t.h, t.d]} />
              <meshStandardMaterial
                color={t.c}
                emissive={isNight ? '#ff9f43' : '#000000'}
                emissiveIntensity={isNight ? 0.14 : 0}
                roughness={0.78}
              />
            </mesh>
            {/* Ornamental horizontal cornice molding */}
            <mesh position={[0, t.h / 2 + 0.1, 0]}>
              <boxGeometry args={[t.w + 0.45, 0.24, t.d + 0.45]} />
              <meshStandardMaterial color="#f5e1bd" roughness={0.72} />
            </mesh>
            {/* Glowing miniature shrine niches */}
            {isNight && (
              <mesh position={[0, 0, t.d / 2 + 0.04]}>
                <planeGeometry args={[t.w * 0.72, t.h * 0.45]} />
                <meshBasicMaterial color="#ffd885" transparent opacity={0.45} />
              </mesh>
            )}
          </group>
        ))}

        {/* Barrel-vaulted Sala Roof */}
        <mesh position={[0, 15.9, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[1.05, 1.05, 3.0, 10]} />
          <meshStandardMaterial color="#d49b3b" roughness={0.5} metalness={0.3} />
        </mesh>

        {/* Row of Golden Kalasam Finials */}
        {[-0.9, -0.45, 0, 0.45, 0.9].map((kx, i) => (
          <mesh key={i} position={[kx, 17.25, 0]}>
            <coneGeometry args={[0.18, 0.75, 6]} />
            <meshStandardMaterial color="#ffd166" emissive="#f59e0b" emissiveIntensity={isNight ? 0.7 : 0.15} metalness={0.7} roughness={0.25} />
          </mesh>
        ))}

        {isNight && <pointLight position={[0, 10, 6.5]} color="#ffcb6b" intensity={4.0} distance={26} />}
      </group>
    );
  }
);

// South Indian Flat-Roof Terraced Villa with balconies & glowing windows
const ChennaiVilla: React.FC<{
  x: number;
  z: number;
  w: number;
  d: number;
  floors: 1 | 2 | 3;
  color: string;
  trim: string;
  rotY?: number;
  isNight: boolean;
}> = React.memo(({ x, z, w, d, floors, color, trim, rotY = 0, isNight }) => {
  const h = floors * 2.5;
  return (
    <group position={[x, 0, z]} rotation={[0, rotY, 0]}>
      {/* Compound Wall Base */}
      <mesh position={[0, 0.35, 0]} receiveShadow>
        <boxGeometry args={[w + 1.4, 0.7, d + 1.4]} />
        <meshStandardMaterial color="#6e655a" roughness={0.92} />
      </mesh>
      {/* Main Building Block */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={color} roughness={0.85} />
      </mesh>
      {/* Parapet Roof Trim */}
      <mesh position={[0, h + 0.25, 0]}>
        <boxGeometry args={[w + 0.35, 0.5, d + 0.35]} />
        <meshStandardMaterial color={trim} roughness={0.82} />
      </mesh>
      {/* Warm Lit Windows */}
      {Array.from({ length: floors }).map((_, fl) => (
        <React.Fragment key={fl}>
          <mesh position={[-w * 0.24, 1.35 + fl * 2.4, d / 2 + 0.04]}>
            <planeGeometry args={[1.1, 0.85]} />
            <meshBasicMaterial color={isNight ? '#ffdb80' : '#4a6b82'} />
          </mesh>
          <mesh position={[w * 0.24, 1.35 + fl * 2.4, d / 2 + 0.04]}>
            <planeGeometry args={[1.1, 0.85]} />
            <meshBasicMaterial color={isNight ? '#ffdb80' : '#4a6b82'} />
          </mesh>
          <mesh position={[-w * 0.24, 1.35 + fl * 2.4, -d / 2 - 0.04]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[1.1, 0.85]} />
            <meshBasicMaterial color={isNight ? '#ffd26b' : '#4a6b82'} />
          </mesh>
        </React.Fragment>
      ))}
    </group>
  );
});

// Chennai Neighborhood Villas + Distant Apartment Skyline
export const ChennaiNeighborhood: React.FC<{ isNight: boolean }> = React.memo(({ isNight }) => {
  const villas = useMemo(
    () => [
      // West-side villas framing Chennai Zoo & Lake
      { x: -56, z: 22, w: 6.2, d: 5.2, floors: 2 as const, color: '#d8c8b0', trim: '#8c7258', rotY: 0.1 },
      { x: -54, z: -20, w: 5.8, d: 4.8, floors: 2 as const, color: '#cfc1ad', trim: '#7a634b', rotY: -0.2 },
      // South-west & South-east residential edge (matching reference!)
      { x: -24, z: 34, w: 6.4, d: 5.4, floors: 2 as const, color: '#d6c2ad', trim: '#7b5d47', rotY: 0 },
      { x: 14, z: 34, w: 6.6, d: 5.2, floors: 2 as const, color: '#c4ced4', trim: '#637682', rotY: 0 },
      { x: 29, z: 35, w: 7.0, d: 5.8, floors: 2 as const, color: '#e0cfc0', trim: '#9c785c', rotY: -0.05 },
      { x: 46, z: 32, w: 7.4, d: 5.6, floors: 2 as const, color: '#d9d0c1', trim: '#857762', rotY: 0 },
      // Mid-town villas behind Maze 2 & around Temple Gopuram
      { x: 14, z: -30, w: 5.8, d: 4.8, floors: 2 as const, color: '#d9c9b8', trim: '#8c6f58', rotY: 0 },
      { x: 42, z: -28, w: 6.2, d: 5.0, floors: 2 as const, color: '#c6cfd6', trim: '#5e707d', rotY: 0.08 },
      { x: 64, z: 32, w: 6.8, d: 5.2, floors: 2 as const, color: '#dccab4', trim: '#8d6e53', rotY: 0 },
      { x: 82, z: 31, w: 6.2, d: 5.0, floors: 2 as const, color: '#cfd3c7', trim: '#6b7561', rotY: 0 },
      // Distant skyline apartments
      { x: -34, z: -38, w: 7.5, d: 5.5, floors: 3 as const, color: '#4d5866', trim: '#323a45', rotY: 0 },
      { x: -16, z: -40, w: 8.0, d: 5.5, floors: 3 as const, color: '#5b5666', trim: '#3a3545', rotY: 0 },
      { x: 18, z: -42, w: 8.4, d: 6.0, floors: 3 as const, color: '#4f5a69', trim: '#313945', rotY: 0 },
      { x: 56, z: -40, w: 7.8, d: 5.6, floors: 3 as const, color: '#595863', trim: '#383742', rotY: 0 },
      { x: 82, z: -36, w: 8.2, d: 5.5, floors: 3 as const, color: '#4a5561', trim: '#2e3640', rotY: 0 },
    ],
    []
  );

  return (
    <group>
      {villas.map((v, i) => (
        <ChennaiVilla key={i} {...v} isNight={isNight} />
      ))}
    </group>
  );
});

// Scenic Chennai Lake with curved wooden footbridge (bottom-left of map matching reference!)
export const ChennaiLake: React.FC<{ isNight: boolean }> = React.memo(({ isNight }) => (
  <group position={[-44, 0, 31]}>
    {/* Water basin */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]} receiveShadow>
      <circleGeometry args={[10.5, 28]} />
      <meshStandardMaterial
        color={isNight ? '#1f5f82' : '#2f82a8'}
        emissive={isNight ? '#124666' : '#1b5f80'}
        emissiveIntensity={isNight ? 0.55 : 0.12}
        roughness={0.22}
        metalness={0.36}
      />
    </mesh>
    {/* Subtle moonlight ripple shimmer */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.5, 0.06, -1.0]}>
      <ringGeometry args={[2.2, 2.55, 24]} />
      <meshBasicMaterial color="#93c5fd" transparent opacity={isNight ? 0.16 : 0.22} depthWrite={false} />
    </mesh>
    {/* Stone embankment rim */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
      <ringGeometry args={[10.1, 11.1, 28]} />
      <meshStandardMaterial color="#827768" roughness={0.92} />
    </mesh>
    {/* Timber Footbridge on shoreline (deck + parallel handrails + posts in one rotated group) */}
    <group position={[5.2, 0, -6.5]} rotation={[0, 0.6, 0]}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[6.4, 0.28, 2.0]} />
        <meshStandardMaterial color="#7d5636" roughness={0.88} />
      </mesh>
      {[-0.88, 0.88].map((rz, i) => (
        <group key={i} position={[0, 0, rz]}>
          <mesh position={[0, 0.85, 0]}>
            <boxGeometry args={[6.4, 0.14, 0.12]} />
            <meshStandardMaterial color="#5e4026" />
          </mesh>
          {[-2.8, 0, 2.8].map((px, j) => (
            <mesh key={j} position={[px, 0.6, 0]}>
              <boxGeometry args={[0.14, 0.52, 0.14]} />
              <meshStandardMaterial color="#4f351e" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
    {/* Shore lamp */}
    <mesh position={[8.5, 1.4, -5.0]}>
      <cylinderGeometry args={[0.08, 0.1, 2.8, 6]} />
      <meshStandardMaterial color="#334155" />
    </mesh>
    <mesh position={[8.5, 2.9, -5.0]}>
      <sphereGeometry args={[0.24, 8, 8]} />
      <meshBasicMaterial color="#ffe082" />
    </mesh>
    {isNight && <pointLight position={[5.5, 3.2, -4]} color="#ffd580" intensity={2.6} distance={18} />}
  </group>
));

// All Chennai architectural landmarks combined in one memoized layer
export const ChennaiLandmarks: React.FC<{ isNight: boolean }> = React.memo(({ isNight }) => (
  <>
    <ChennaiZooGate isNight={isNight} />
    <TempleGopuram pos={[52, 0, -24]} isNight={isNight} />
    <ChennaiLake isNight={isNight} />
    <ChennaiNeighborhood isNight={isNight} />
  </>
));
