import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createTigerFurTexture } from './textures';
import type { TigerState, TigerVariant } from '../../game/types';

interface TigerModelProps {
  position?: [number, number, number];
  yaw?: number;
  walkPhase?: number;
  state?: TigerState;
  scale?: number;
  stress?: number;
  idleMode?: boolean;
  highlightRing?: boolean;
  variant?: TigerVariant;
}

export const TigerModel: React.FC<TigerModelProps> = ({
  position = [0, 0, 0],
  yaw = 0,
  walkPhase = 0,
  state = 'CALM',
  scale = 1,
  stress = 15,
  idleMode = false,
  highlightRing = false,
  variant = 'bengal',
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const tail1Ref = useRef<THREE.Group>(null);
  const tail2Ref = useRef<THREE.Group>(null);
  const flRef = useRef<THREE.Group>(null);
  const frRef = useRef<THREE.Group>(null);
  const blRef = useRef<THREE.Group>(null);
  const brRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const indicatorRef = useRef<THREE.Group>(null);

  const furTex = useMemo(() => createTigerFurTexture(variant), [variant]);
  const bellyColor = variant === 'white' ? '#f8fafc' : '#f5e7cf';
  const cheekColor = variant === 'white' ? '#ffffff' : '#f4ead8';
  const eyeColor = variant === 'white' ? '#38bdf8' : '#ffbf2e';
  const eyeEmissive = variant === 'white' ? '#0ea5e9' : '#ff9f1a';

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const isMoving = !idleMode && (state === 'MOVING' || state === 'TURNING' || state === 'APPROACHING_VAN' || state === 'CROSSING_ROAD' || state === 'STRESSED');
    const strideAmp = isMoving ? (state === 'STRESSED' ? 0.62 : 0.45) : 0.04;
    const p = idleMode ? t * 0.8 : walkPhase;

    if (flRef.current && frRef.current && blRef.current && brRef.current) {
      if (idleMode) {
        flRef.current.rotation.z = Math.sin(p) * 0.02;
        frRef.current.rotation.z = -Math.sin(p) * 0.02;
        blRef.current.rotation.z = 0;
        brRef.current.rotation.z = 0;
      } else {
        flRef.current.rotation.z = Math.sin(p) * strideAmp;
        brRef.current.rotation.z = Math.sin(p + 0.4) * strideAmp;
        frRef.current.rotation.z = Math.sin(p + Math.PI) * strideAmp;
        blRef.current.rotation.z = Math.sin(p + Math.PI + 0.4) * strideAmp;
      }
    }

    if (rootRef.current) {
      const breath = Math.sin(t * (stress > 65 ? 5.0 : 2.1)) * 0.03;
      const bounce = isMoving ? Math.abs(Math.sin(p)) * 0.08 : 0;
      rootRef.current.position.y = position[1] + bounce + breath * 0.35;
    }

    if (headRef.current) {
      if (idleMode) {
        headRef.current.rotation.y = Math.sin(t * 0.55) * 0.16;
        headRef.current.rotation.z = Math.sin(t * 0.9) * 0.03;
      } else if (state === 'DISTRACTED') {
        headRef.current.rotation.y = Math.sin(t * 7.5) * 0.35;
      } else if (state === 'OBSERVING') {
        headRef.current.rotation.y = Math.sin(t * 1.6) * 0.28;
      } else {
        headRef.current.rotation.y = Math.sin(t * 1.2) * 0.08;
      }
    }

    if (tail1Ref.current && tail2Ref.current) {
      const tailSpeed = stress > 65 ? 4.8 : 1.7;
      tail1Ref.current.rotation.y = Math.sin(t * tailSpeed) * 0.25;
      tail2Ref.current.rotation.y = Math.sin(t * tailSpeed - 0.8) * 0.38;
      tail2Ref.current.rotation.z = 0.28 + Math.sin(t * tailSpeed * 0.5) * 0.12;
    }

    if (ringRef.current) {
      const s = 1 + Math.sin(t * 3.8) * 0.07;
      ringRef.current.scale.set(s, s, 1);
    }

    if (indicatorRef.current) {
      indicatorRef.current.position.y = 2.65 + Math.sin(t * 3.2) * 0.12;
    }
  });

  const ringColor = stress >= 70 ? '#ef4444' : stress >= 45 ? '#facc15' : '#c6f028';

  return (
    <group position={[position[0], 0, position[2]]} scale={scale}>
      {/* Ground selection / stress glow ring */}
      {!idleMode && (
        <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
          <ringGeometry args={[1.45, highlightRing ? 2.15 : 1.8, 36]} />
          <meshBasicMaterial
            color={highlightRing ? '#c6f028' : ringColor}
            transparent
            opacity={highlightRing ? 0.92 : 0.65}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Soft overhead beacon indicator for visibility */}
      {!idleMode && (
        <group ref={indicatorRef} position={[0, 2.65, 0]}>
          <mesh rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.28, 0.45, 4]} />
            <meshBasicMaterial color={ringColor} />
          </mesh>
          <mesh position={[0, 0.42, 0]}>
            <sphereGeometry args={[0.16, 12, 12]} />
            <meshBasicMaterial color={stress >= 70 ? '#ff6666' : '#f4ff99'} />
          </mesh>
        </group>
      )}

      {/* Articulated Tiger Facing +X */}
      <group ref={rootRef} rotation={[0, -yaw, 0]}>
        {/* Main Torso */}
        <mesh position={[0, 1.02, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
          <capsuleGeometry args={[0.42, 1.15, 10, 18]} />
          <meshStandardMaterial map={furTex} roughness={0.78} metalness={0.04} />
        </mesh>

        {/* Muscular chest / shoulders */}
        <mesh position={[0.58, 1.05, 0]} scale={[1.05, 1.08, 0.96]} castShadow receiveShadow>
          <sphereGeometry args={[0.45, 16, 14]} />
          <meshStandardMaterial map={furTex} roughness={0.76} />
        </mesh>

        {/* Cream underbelly fluff */}
        <mesh position={[0.05, 0.72, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.4, 0.9, 0.75]}>
          <capsuleGeometry args={[0.28, 0.95, 6, 12]} />
          <meshStandardMaterial color={bellyColor} roughness={0.85} />
        </mesh>

        {/* Neck + Head Assembly */}
        <group ref={headRef} position={[0.98, 1.26, 0]}>
          {/* Neck */}
          <mesh position={[-0.08, -0.08, 0]} rotation={[0, 0, -0.42]} castShadow>
            <cylinderGeometry args={[0.27, 0.34, 0.46, 14]} />
            <meshStandardMaterial map={furTex} roughness={0.76} />
          </mesh>

          {/* Cranium */}
          <mesh position={[0.18, 0.12, 0]} scale={[1.08, 0.92, 0.98]} castShadow>
            <sphereGeometry args={[0.31, 18, 16]} />
            <meshStandardMaterial map={furTex} roughness={0.74} />
          </mesh>

          {/* White cheek ruffs */}
          <mesh position={[0.14, 0.04, 0.24]} scale={[0.85, 0.72, 0.52]}>
            <sphereGeometry args={[0.19, 12, 10]} />
            <meshStandardMaterial color={cheekColor} roughness={0.85} />
          </mesh>
          <mesh position={[0.14, 0.04, -0.24]} scale={[0.85, 0.72, 0.52]}>
            <sphereGeometry args={[0.19, 12, 10]} />
            <meshStandardMaterial color={cheekColor} roughness={0.85} />
          </mesh>

          {/* Muzzle / Snout */}
          <mesh position={[0.43, 0.03, 0]} scale={[1.15, 0.78, 0.88]} castShadow>
            <boxGeometry args={[0.28, 0.22, 0.28]} />
            <meshStandardMaterial color={cheekColor} roughness={0.8} />
          </mesh>
          {/* Nose */}
          <mesh position={[0.58, 0.07, 0]}>
            <boxGeometry args={[0.07, 0.07, 0.12]} />
            <meshStandardMaterial color="#2a1514" roughness={0.4} />
          </mesh>

          {/* Rounded Ears with black back + white spot */}
          {[-1, 1].map((side) => (
            <group key={side} position={[0.08, 0.36, side * 0.21]}>
              <mesh castShadow>
                <sphereGeometry args={[0.095, 10, 10]} />
                <meshStandardMaterial color="#18120e" roughness={0.7} />
              </mesh>
              <mesh position={[0.04, 0.01, 0]}>
                <sphereGeometry args={[0.055, 8, 8]} />
                <meshStandardMaterial color="#f6efe2" roughness={0.85} />
              </mesh>
            </group>
          ))}

          {/* Glowing Eyes (Amber for Bengal, Sapphire Blue for White Tiger) */}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[0.41, 0.19, side * 0.135]}>
              <sphereGeometry args={[0.046, 10, 10]} />
              <meshStandardMaterial color={eyeColor} emissive={eyeEmissive} emissiveIntensity={1.6} roughness={0.2} />
            </mesh>
          ))}
        </group>

        {/* Four Muscular Legs */}
        {/* Front Left */}
        <group ref={flRef} position={[0.58, 0.86, 0.26]}>
          <mesh position={[0, -0.36, 0]} castShadow>
            <capsuleGeometry args={[0.13, 0.56, 8, 12]} />
            <meshStandardMaterial map={furTex} roughness={0.78} />
          </mesh>
          <mesh position={[0.08, -0.74, 0]} castShadow>
            <boxGeometry args={[0.26, 0.14, 0.21]} />
            <meshStandardMaterial color="#f3e6cf" roughness={0.85} />
          </mesh>
        </group>
        {/* Front Right */}
        <group ref={frRef} position={[0.58, 0.86, -0.26]}>
          <mesh position={[0, -0.36, 0]} castShadow>
            <capsuleGeometry args={[0.13, 0.56, 8, 12]} />
            <meshStandardMaterial map={furTex} roughness={0.78} />
          </mesh>
          <mesh position={[0.08, -0.74, 0]} castShadow>
            <boxGeometry args={[0.26, 0.14, 0.21]} />
            <meshStandardMaterial color="#f3e6cf" roughness={0.85} />
          </mesh>
        </group>
        {/* Back Left */}
        <group ref={blRef} position={[-0.62, 0.86, 0.25]}>
          <mesh position={[-0.04, -0.34, 0]} castShadow>
            <capsuleGeometry args={[0.145, 0.54, 8, 12]} />
            <meshStandardMaterial map={furTex} roughness={0.78} />
          </mesh>
          <mesh position={[0.05, -0.74, 0]} castShadow>
            <boxGeometry args={[0.26, 0.14, 0.21]} />
            <meshStandardMaterial color="#f3e6cf" roughness={0.85} />
          </mesh>
        </group>
        {/* Back Right */}
        <group ref={brRef} position={[-0.62, 0.86, -0.25]}>
          <mesh position={[-0.04, -0.34, 0]} castShadow>
            <capsuleGeometry args={[0.145, 0.54, 8, 12]} />
            <meshStandardMaterial map={furTex} roughness={0.78} />
          </mesh>
          <mesh position={[0.05, -0.74, 0]} castShadow>
            <boxGeometry args={[0.26, 0.14, 0.21]} />
            <meshStandardMaterial color="#f3e6cf" roughness={0.85} />
          </mesh>
        </group>

        {/* Segmented Swaying Striped Tail */}
        <group ref={tail1Ref} position={[-0.92, 1.05, 0]} rotation={[0, 0, -0.5]}>
          <mesh position={[-0.28, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <capsuleGeometry args={[0.068, 0.48, 6, 10]} />
            <meshStandardMaterial map={furTex} roughness={0.78} />
          </mesh>
          <group ref={tail2Ref} position={[-0.58, 0, 0]}>
            <mesh position={[-0.26, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <capsuleGeometry args={[0.058, 0.44, 6, 10]} />
              <meshStandardMaterial color="#18120e" roughness={0.72} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};
