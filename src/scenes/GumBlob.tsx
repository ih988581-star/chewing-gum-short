import React from 'react';
import { FPS } from '../data/script';

interface GumBlobProps {
  frame: number;
  position?: [number, number, number];
  scale?: number;
  stretch?: number;
  shieldActive?: boolean;
  speedMultiplier?: number;
}

export const GumBlob: React.FC<GumBlobProps> = ({
  frame,
  position = [0, 0, 0],
  scale = 1,
  stretch = 0,
  shieldActive = false,
  speedMultiplier = 1,
}) => {
  const t = (frame / FPS) * speedMultiplier;

  const wobbleX = 1 + Math.sin(t * 7.5) * 0.16 + stretch * 0.32;
  const wobbleY = 1 + Math.cos(t * 7.5) * 0.16 - stretch * 0.18;
  const wobbleZ = 1 + Math.sin(t * 6.2 + 1.1) * 0.14 + stretch * 0.14;

  const rotX = t * 1.9 + Math.sin(t * 3.1) * 0.4;
  const rotY = t * 2.6;
  const rotZ = Math.cos(t * 2.4) * 0.5;
  const shieldPulse = 1 + Math.sin(t * 14) * 0.08;

  return (
    <group position={position} scale={scale}>
      <group rotation={[rotX, rotY, rotZ]} scale={[wobbleX, wobbleY, wobbleZ]}>
        <mesh>
          <sphereGeometry args={[0.72, 16, 16]} />
          <meshStandardMaterial
            color="#ff3d9a"
            emissive="#ff1477"
            emissiveIntensity={0.35}
            roughness={0.22}
          />
        </mesh>

        <mesh position={[0.42, 0.24, 0.16]}>
          <sphereGeometry args={[0.36, 12, 12]} />
          <meshStandardMaterial color="#ff5eb0" emissive="#ff1f88" emissiveIntensity={0.25} roughness={0.22} />
        </mesh>
        <mesh position={[-0.38, -0.22, 0.26]}>
          <sphereGeometry args={[0.34, 12, 12]} />
          <meshStandardMaterial color="#ff49a2" emissive="#e01070" emissiveIntensity={0.22} roughness={0.22} />
        </mesh>
        <mesh position={[0.1, -0.44, -0.24]}>
          <sphereGeometry args={[0.32, 12, 12]} />
          <meshStandardMaterial color="#ff6cb8" emissive="#ff2a8a" emissiveIntensity={0.22} roughness={0.22} />
        </mesh>

        <mesh position={[-0.25, 0.38, 0.56]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshBasicMaterial color="#ffe4f2" />
        </mesh>

        <group position={[0, 0.08, 0.68]}>
          <mesh position={[-0.18, 0.05, 0]}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.18, 0.05, 0]}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[-0.18 + Math.sin(t * 9) * 0.025, 0.05 + Math.cos(t * 7) * 0.025, 0.09]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#18122b" />
          </mesh>
          <mesh position={[0.18 + Math.sin(t * 9) * 0.025, 0.05 + Math.cos(t * 7) * 0.025, 0.09]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#18122b" />
          </mesh>
        </group>
      </group>

      {shieldActive && (
        <mesh scale={shieldPulse} rotation={[t * 3, t * 2, 0]}>
          <torusGeometry args={[1.18, 0.06, 8, 24]} />
          <meshBasicMaterial color="#ffe600" />
        </mesh>
      )}
    </group>
  );
};
