import React from 'react';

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
  const t = (frame / 30) * speedMultiplier;

  // Constant lively squash-and-stretch + wobble so gum is never still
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
        {/* Main glossy pink chewing gum body */}
        <mesh castShadow>
          <sphereGeometry args={[0.72, 32, 32]} />
          <meshStandardMaterial
            color="#ff3d9a"
            emissive="#ff1477"
            emissiveIntensity={0.32}
            roughness={0.18}
            metalness={0.08}
          />
        </mesh>

        {/* Playful elastic bumps giving it a chewed-gum silhouette */}
        <mesh position={[0.42, 0.24, 0.16]}>
          <sphereGeometry args={[0.36, 20, 20]} />
          <meshStandardMaterial
            color="#ff5eb0"
            emissive="#ff1f88"
            emissiveIntensity={0.22}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[-0.38, -0.22, 0.26]}>
          <sphereGeometry args={[0.34, 20, 20]} />
          <meshStandardMaterial
            color="#ff49a2"
            emissive="#e01070"
            emissiveIntensity={0.2}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0.1, -0.44, -0.24]}>
          <sphereGeometry args={[0.32, 20, 20]} />
          <meshStandardMaterial
            color="#ff6cb8"
            emissive="#ff2a8a"
            emissiveIntensity={0.22}
            roughness={0.2}
          />
        </mesh>

        {/* Glossy cartoon specular highlight dot */}
        <mesh position={[-0.25, 0.38, 0.56]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshBasicMaterial color="#ffe4f2" transparent opacity={0.85} />
        </mesh>

        {/* Cute worried/silly eyes on the gum blob during close-ups */}
        <group position={[0, 0.08, 0.68]}>
          <mesh position={[-0.18, 0.05, 0]}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.18, 0.05, 0]}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh
            position={[
              -0.18 + Math.sin(t * 9) * 0.025,
              0.05 + Math.cos(t * 7) * 0.025,
              0.09,
            ]}
          >
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshBasicMaterial color="#18122b" />
          </mesh>
          <mesh
            position={[
              0.18 + Math.sin(t * 9) * 0.025,
              0.05 + Math.cos(t * 7) * 0.025,
              0.09,
            ]}
          >
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshBasicMaterial color="#18122b" />
          </mesh>
        </group>
      </group>

      {/* Bouncy rubber shield ring shown during acid fight */}
      {shieldActive && (
        <mesh scale={shieldPulse} rotation={[t * 3, t * 2, 0]}>
          <torusGeometry args={[1.18, 0.06, 16, 48]} />
          <meshStandardMaterial
            color="#ffe600"
            emissive="#ffae00"
            emissiveIntensity={1.2}
            transparent
            opacity={0.9}
          />
        </mesh>
      )}
    </group>
  );
};
